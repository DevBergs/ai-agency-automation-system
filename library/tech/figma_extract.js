#!/usr/bin/env node
/**
 * figma_extract.js — Dizaina tokenu iegūšana no Figma API
 *
 * Lietošana:
 *   node library/tech/figma_extract.js "https://www.figma.com/design/FILE_KEY/..."
 *   node library/tech/figma_extract.js FILE_KEY --out=./my-project
 *   node library/tech/figma_extract.js FILE_KEY --export-svg=./public/assets
 *
 * Vides mainīgais:
 *   export FIGMA_API_TOKEN=figd_xxxxxxxxxxxx
 *
 * Izvade:
 *   figma-tokens.json       — krāsas, fonti, spacing, komponenti, efekti
 *   figma-layout-map.json   — Figma frames → section_patterns (H/F/T/C/Q)
 *   public/assets/*.svg     — eksportētie SVG (ja --export-svg)
 */

const fs   = require('fs');
const path = require('path');

const TOKEN = process.env.FIGMA_API_TOKEN;
const BASE  = 'https://api.figma.com/v1';

if (!TOKEN) {
  console.error('❌  FIGMA_API_TOKEN nav iestatīts.');
  console.error('    Figma → Account Settings → Personal access tokens → Create');
  console.error('    Palaid: export FIGMA_API_TOKEN=figd_...');
  process.exit(1);
}

// ── CLI argumenti ──────────────────────────────────────────────────────────
const args      = process.argv.slice(2);
const rawArg    = args.find(a => !a.startsWith('--'));
const outDir    = (args.find(a => a.startsWith('--out='))?.split('=')[1]) || '.';
const svgDir    = args.find(a => a.startsWith('--export-svg='))?.split('=')[1] || null;
const doSvg     = svgDir || args.includes('--export-svg');

if (!rawArg) {
  console.error('❌  Nav faila URL vai key.');
  console.error('    node figma_extract.js "https://www.figma.com/design/ABC123/..."');
  process.exit(1);
}

function parseKey(input) {
  const m = input.match(/\/(file|design|proto)\/([a-zA-Z0-9]+)/);
  return m ? m[2] : input.trim();
}

const fileKey     = parseKey(rawArg);
const tokensFile  = path.join(outDir, 'figma-tokens.json');
const layoutFile  = path.join(outDir, 'figma-layout-map.json');
const svgOutDir   = svgDir || path.join(outDir, 'assets');

// ── API palīgi ─────────────────────────────────────────────────────────────
async function api(endpoint) {
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: { 'X-Figma-Token': TOKEN }
  });
  if (!res.ok) throw new Error(`Figma API ${res.status}: ${await res.text()}`);
  return res.json();
}

// ── Krāsu konversija ───────────────────────────────────────────────────────
function toHex({ r, g, b, a = 1 }) {
  const h = v => Math.round(v * 255).toString(16).padStart(2, '0');
  const hex = `#${h(r)}${h(g)}${h(b)}`;
  return a < 0.99 ? hex + h(a) : hex;
}

// ── 1. KRĀSAS + TEKSTS + SPACING (rekursīvi no dokumenta) ─────────────────
function extractColors(node, acc = {}) {
  (node.fills || []).forEach(fill => {
    if (fill.type === 'SOLID' && fill.color) {
      const key = slugify(node.name);
      if (key && !acc[key]) acc[key] = toHex(fill.color);
    }
  });
  (node.children || []).forEach(c => extractColors(c, acc));
  return acc;
}

function extractTextStyles(node, acc = {}) {
  if (node.type === 'TEXT' && node.style) {
    const s   = node.style;
    const key = slugify(node.name);
    if (key && !acc[key]) {
      acc[key] = {
        fontFamily:    s.fontFamily || 'Inter',
        fontWeight:    s.fontWeight || 400,
        fontSize:      s.fontSize ? `${s.fontSize}px` : '16px',
        lineHeight:    s.lineHeightPx ? `${Math.round(s.lineHeightPx)}px` : '1.5',
        letterSpacing: s.letterSpacing ? `${s.letterSpacing}px` : '0',
        textTransform: s.textCase === 'UPPER' ? 'uppercase' : 'none',
      };
    }
  }
  (node.children || []).forEach(c => extractTextStyles(c, acc));
  return acc;
}

function extractSpacing(node, acc = {}) {
  if (node.name?.toLowerCase().startsWith('spacing')) {
    const val = node.name.split('/').pop();
    if (!isNaN(val)) acc[`s${val}`] = `${val}px`;
  }
  (node.children || []).forEach(c => extractSpacing(c, acc));
  return acc;
}

// ── 2. KOMPONENTI → SECTION_PATTERN MAPINGS ───────────────────────────────
const PATTERN_MAP = {
  // Hero variants
  hero:         'H', banner:      'H', header:    'H', jumbotron: 'H',
  cover:        'H', splash:      'H', intro:     'H', above_fold:'H',
  // Features
  features:     'F', services:    'F', benefits:  'F', solutions: 'F',
  highlights:   'F', cards:       'F', grid:      'F', how_it:    'F',
  // Testimonials
  testimonials: 'T', reviews:     'T', social:    'T', proof:     'T',
  trust:        'T', clients:     'T', partners:  'T', logos:     'T',
  // CTA
  cta:          'C', action:      'C', contact:   'C', signup:    'C',
  newsletter:   'C', conversion:  'C', pricing:   'C', plans:     'C',
  // FAQ
  faq:          'Q', questions:   'Q', accordion:  'Q', help:     'Q',
  // Navigation components → nav stils
  nav:          'NAV', navbar:    'NAV', navigation:'NAV', header_nav:'NAV',
  // Buttons → CTA button tips
  button:       'BTN', btn:       'BTN', cta_button:'BTN',
  // Cards → feature card tips
  card:         'CARD', tile:     'CARD', item:    'CARD',
  // Footer
  footer:       'FOOTER',
};

function mapComponentsToPatterns(components) {
  const result = { sections: {}, components: {}, unmapped: [] };

  components.forEach(({ name, id, type }) => {
    const normalized = name.toLowerCase()
      .replace(/[^a-z0-9\s_/]/g, '')
      .replace(/[\s/]+/g, '_');

    let matched = null;
    for (const [keyword, code] of Object.entries(PATTERN_MAP)) {
      if (normalized.includes(keyword)) { matched = code; break; }
    }

    if (matched) {
      if (['H','F','T','C','Q'].includes(matched)) {
        if (!result.sections[matched]) result.sections[matched] = [];
        result.sections[matched].push({ name, id });
      } else {
        if (!result.components[matched]) result.components[matched] = [];
        result.components[matched].push({ name, id });
      }
    } else {
      result.unmapped.push({ name, id });
    }
  });

  return result;
}

function extractComponents(node, acc = []) {
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    acc.push({ name: node.name, id: node.id, type: node.type,
               width: node.absoluteBoundingBox?.width,
               height: node.absoluteBoundingBox?.height });
  }
  (node.children || []).forEach(c => extractComponents(c, acc));
  return acc;
}

// ── 3. FIGMA FRAMES → LAYOUT SECĪBA ───────────────────────────────────────
function extractFrameSequence(doc) {
  // Ņem pirmo lapu (Page)
  const page = doc.children?.[0];
  if (!page) return { sequence: [], pages: [] };

  const pages = doc.children.map(p => p.name);
  const topFrames = (page.children || []).filter(n =>
    n.type === 'FRAME' || n.type === 'COMPONENT' || n.type === 'GROUP'
  );

  const sequence = [];
  const details  = [];

  topFrames.forEach((frame, idx) => {
    const norm = frame.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim();
    let sectionCode = null;

    for (const [keyword, code] of Object.entries(PATTERN_MAP)) {
      if (norm.includes(keyword) && ['H','F','T','C','Q','FOOTER','NAV'].includes(code)) {
        sectionCode = code;
        break;
      }
    }

    // Numurs varianta — cik reiz šis kods jau parādījies
    const countSoFar = sequence.filter(s => s.code === sectionCode).length + 1;
    const variant    = sectionCode ? `${sectionCode}${countSoFar}` : null;

    details.push({
      index:     idx + 1,
      name:      frame.name,
      code:      sectionCode,
      variant,
      width:     frame.absoluteBoundingBox?.width,
      height:    frame.absoluteBoundingBox?.height,
      nodeId:    frame.id,
    });

    if (sectionCode) sequence.push({ code: sectionCode, variant, name: frame.name });
  });

  // Layout pattern kods: H2+F3+T1+C2+Q1
  const patternCode = sequence.map(s => s.variant).join('+');

  return { sequence, details, patternCode, pages };
}

// ── 4. SVG EKSPORTĒŠANA ───────────────────────────────────────────────────
async function exportSvgAssets(components, outputDir) {
  // Filtrē mazos komponentus (ikoniņas: <100×100) un logotipus
  const iconCandidates = components.filter(c => {
    const name = c.name.toLowerCase();
    const isSmall = c.width && c.height && c.width <= 200 && c.height <= 200;
    const isIcon  = name.includes('icon') || name.includes('logo') ||
                    name.includes('symbol') || name.includes('mark') ||
                    name.includes('illustration');
    return isSmall || isIcon;
  }).slice(0, 20); // Max 20 SVG eksportē

  if (!iconCandidates.length) {
    console.log('  ⚠️  Nav SVG kandidātu (ikoniņas/logotipi nav atrasti)');
    return [];
  }

  const nodeIds = iconCandidates.map(c => c.id).join(',');
  console.log(`  ⏳ Eksportē ${iconCandidates.length} SVG...`);

  const imgData = await api(`/images/${fileKey}?ids=${nodeIds}&format=svg&scale=1`);
  const images  = imgData.images || {};

  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  const exported = [];

  for (const candidate of iconCandidates) {
    const url = images[candidate.id];
    if (!url) continue;

    try {
      const svgRes  = await fetch(url);
      const svgText = await svgRes.text();
      const fname   = slugify(candidate.name) + '.svg';
      const fpath   = path.join(outputDir, fname);
      fs.writeFileSync(fpath, svgText);
      exported.push({ name: candidate.name, file: fname, path: fpath });
      process.stdout.write(`  ✓ ${fname}\n`);
    } catch (e) {
      console.warn(`  ⚠️  Neizdevās eksportēt: ${candidate.name}`);
    }
  }

  return exported;
}

// ── Utilītes ───────────────────────────────────────────────────────────────
function slugify(str) {
  return (str || '').toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .trim()
    .slice(0, 40);
}

async function fetchNamedStyles() {
  const data = await api(`/files/${fileKey}/styles`);
  const result = { colorStyles: {}, textStyles: {}, effectStyles: {} };
  (data.meta?.styles || []).forEach(s => {
    const key = slugify(s.name);
    if (s.style_type === 'FILL')   result.colorStyles[key]  = s.name;
    if (s.style_type === 'TEXT')   result.textStyles[key]   = s.name;
    if (s.style_type === 'EFFECT') result.effectStyles[key] = s.name;
  });
  return result;
}

async function fetchVariables() {
  try {
    const data = await api(`/files/${fileKey}/variables/local`);
    const vars  = {};
    Object.values(data.meta?.variables || {}).forEach(v => {
      const modeId = Object.keys(v.valuesByMode)[0];
      const val    = v.valuesByMode[modeId];
      const key    = slugify(v.name);
      if (v.resolvedType === 'COLOR' && val?.r !== undefined) vars[key] = toHex(val);
      if (v.resolvedType === 'FLOAT' && typeof val === 'number') vars[key] = `${val}px`;
    });
    return vars;
  } catch { return {}; }
}

function buildCss(colors, textStyles, spacing) {
  const lines = [':root {'];
  Object.entries(colors).slice(0, 24).forEach(([k,v]) => lines.push(`  --color-${k}: ${v};`));
  Object.entries(textStyles).slice(0, 8).forEach(([k,v]) => {
    lines.push(`  --font-${k}-family: ${v.fontFamily};`);
    lines.push(`  --font-${k}-size: ${v.fontSize};`);
    lines.push(`  --font-${k}-weight: ${v.fontWeight};`);
  });
  Object.entries(spacing).forEach(([k,v]) => lines.push(`  --${k}: ${v};`));
  lines.push('}');
  return lines.join('\n');
}

// ── GALVENĀ IZPILDE ────────────────────────────────────────────────────────
(async () => {
  console.log(`\n🔍 Figma: ${fileKey}`);
  console.log('─'.repeat(56));

  console.log('⏳ Ielādē failu...');
  const file = await api(`/files/${fileKey}`);
  const doc  = file.document;

  console.log('⏳ Named styles...');
  const namedStyles = await fetchNamedStyles();

  console.log('⏳ Design variables...');
  const variables = await fetchVariables();

  console.log('⏳ Analizē dokumentu...');
  const rawColors  = { ...extractColors(doc), ...variables };
  const textStyles = extractTextStyles(doc);
  const spacing    = extractSpacing(doc);
  const allComponents = extractComponents(doc);

  // 2. Komponentu → pattern mapings
  console.log('⏳ Mapē komponentus → section_patterns...');
  const patternMap = mapComponentsToPatterns(allComponents);

  // 3. Frame secība → layout
  console.log('⏳ Nolasa frame secību → layout...');
  const layoutMap  = extractFrameSequence(doc);

  // CSS
  const css = buildCss(rawColors, textStyles, spacing);

  // Saglabā figma-tokens.json
  const tokens = {
    _meta: {
      fileName:    file.name,
      fileKey,
      lastModified: file.lastModified,
      extractedAt: new Date().toISOString(),
    },
    colors:       rawColors,
    variables,
    textStyles,
    spacing,
    namedStyles,
    components:   allComponents.slice(0, 40).map(c => ({ name: c.name, id: c.id })),
    patternMap,
    css,
  };

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(tokensFile, JSON.stringify(tokens, null, 2));

  // Saglabā figma-layout-map.json
  const layoutOut = {
    _meta:       { fileName: file.name, fileKey },
    pages:       layoutMap.pages,
    sequence:    layoutMap.sequence,
    details:     layoutMap.details,
    patternCode: layoutMap.patternCode,
    suggestion: {
      layout:    layoutMap.patternCode || 'H1+F2+T1+C1',
      source:    layoutMap.patternCode ? 'figma_frames' : 'default',
      note:      layoutMap.patternCode
        ? `Figma frames nosaka šo sekciju secību — chief_agent var izmantot kā sākotnējo layout`
        : `Figma frames netika atpazīti — izmantot library/design/layouts/ kā parasti`,
    },
    patternMapSummary: {
      H: patternMap.sections.H?.length || 0,
      F: patternMap.sections.F?.length || 0,
      T: patternMap.sections.T?.length || 0,
      C: patternMap.sections.C?.length || 0,
      Q: patternMap.sections.Q?.length || 0,
      NAV:  patternMap.components.NAV?.length || 0,
      BTN:  patternMap.components.BTN?.length || 0,
      CARD: patternMap.components.CARD?.length || 0,
    },
  };
  fs.writeFileSync(layoutFile, JSON.stringify(layoutOut, null, 2));

  // 4. SVG eksportēšana
  let svgExported = [];
  if (doSvg) {
    console.log(`\n📦 SVG eksportēšana → ${svgOutDir}`);
    svgExported = await exportSvgAssets(allComponents, svgOutDir);
  }

  // ── Kopsavilkums ──────────────────────────────────────────────────────────
  console.log(`\n✅  ${file.name}`);
  console.log('─'.repeat(56));
  console.log(`🎨  Krāsas:        ${Object.keys(rawColors).length}`);
  console.log(`🔤  Tekstu stili:  ${Object.keys(textStyles).length}`);
  console.log(`📦  Komponenti:    ${allComponents.length} → ${Object.keys(patternMap.sections).length} tipi atpazīti`);
  console.log(`📐  Spacing:       ${Object.keys(spacing).length}`);
  console.log(`🔧  Variables:     ${Object.keys(variables).length}`);
  console.log(`🗂  Frames/layout: ${layoutMap.sequence.length} sekcijas`);
  if (svgExported.length) console.log(`🖼  SVG eksportēti: ${svgExported.length}`);

  if (layoutMap.patternCode) {
    console.log(`\n📐 Figma layout pattern: ${layoutMap.patternCode}`);
    layoutMap.sequence.forEach(s => console.log(`   ${s.variant} ← "${s.name}"`));
  }

  if (Object.keys(rawColors).length) {
    console.log('\n🎨 Krāsas:');
    Object.entries(rawColors).slice(0, 6).forEach(([k,v]) => console.log(`   --color-${k}: ${v}`));
  }

  if (patternMap.sections.H?.length || patternMap.sections.F?.length) {
    console.log('\n📦 Atpazītie komponenti:');
    Object.entries(patternMap.sections).forEach(([code, items]) => {
      console.log(`   ${code}: ${items.map(i => i.name).join(', ')}`);
    });
  }

  if (svgExported.length) {
    console.log('\n🖼  Eksportētie SVG:');
    svgExported.forEach(s => console.log(`   ${s.file}`));
  }

  console.log(`\n💾 Saglabāts:`);
  console.log(`   ${tokensFile}`);
  console.log(`   ${layoutFile}`);
  if (svgExported.length) console.log(`   ${svgOutDir}/*.svg`);

  console.log('\n─'.repeat(56));
  console.log('Nākamais: node library/tech/figma_variations.js ' + tokensFile + '\n');
})().catch(err => {
  console.error('\n❌ Kļūda:', err.message);
  process.exit(1);
});
