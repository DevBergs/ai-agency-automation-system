#!/usr/bin/env node
/**
 * figma_variations.js — 3 unikālas CSS variācijas no Figma tokenjem
 *
 * Lietošana:
 *   node library/tech/figma_variations.js figma-tokens.json [virziens]
 *
 * Virzieni: premium | conversion | editorial | organic | corporate | tech
 * Ja virziens nav norādīts — tiek inteliģenti noteikts pēc krāsām
 *
 * Izvade:
 *   figma-variation-A.css  — konservatīvāka, uzticama
 *   figma-variation-B.css  — balansēta, optimāla
 *   figma-variation-C.css  — moderna, eksperimentāla
 *   figma-variations-report.md — pārskats direktoram
 */

const fs   = require('fs');
const path = require('path');

const tokensFile = process.argv[2];
const direction  = (process.argv[3] || 'auto').toLowerCase();

if (!tokensFile || !fs.existsSync(tokensFile)) {
  console.error('❌  Nav figma-tokens.json faila.');
  console.error('    Vispirms palaid: node figma_extract.js [figma-url]');
  process.exit(1);
}

const tokens = JSON.parse(fs.readFileSync(tokensFile, 'utf-8'));
const colors     = tokens.colors || {};
const textStyles = tokens.textStyles || {};
const variables  = tokens.variables || {};
const spacing    = tokens.spacing || {};

// ── Utilītes ────────────────────────────────────────────────────────────────

// Hex uz HSL
function hexToHsl(hex) {
  let r = parseInt(hex.slice(1,3),16)/255;
  let g = parseInt(hex.slice(3,5),16)/255;
  let b = parseInt(hex.slice(5,7),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s, l = (max+min)/2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d/(2-max-min) : d/(max+min);
    switch(max) {
      case r: h = ((g-b)/d + (g<b?6:0))/6; break;
      case g: h = ((b-r)/d + 2)/6; break;
      case b: h = ((r-g)/d + 4)/6; break;
    }
  }
  return { h: Math.round(h*360), s: Math.round(s*100), l: Math.round(l*100) };
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h/30) % 12;
  const a = s * Math.min(l, 1-l);
  const f = n => l - a*Math.max(-1, Math.min(k(n)-3, Math.min(9-k(n), 1)));
  const hex = v => Math.round(f(v)*255).toString(16).padStart(2,'0');
  return `#${hex(0)}${hex(8)}${hex(4)}`;
}

// Atrast dominējošo/akcentu krāsu no tokenu kopas
function findColors() {
  const allHex = Object.values(colors).filter(v => v && v.startsWith('#') && v.length >= 7);
  if (!allHex.length) return { primary: '#0f172a', accent: '#3b82f6', surface: '#f8fafc' };

  // Kārtot pēc saturācijas — augsta saturācija = akcents
  const withHsl = allHex.map(hex => ({ hex, ...hexToHsl(hex) }));
  withHsl.sort((a,b) => b.s - a.s);

  const accent  = withHsl[0]?.hex || '#3b82f6';
  // Tumšākā krāsa = primary
  const sorted  = [...withHsl].sort((a,b) => a.l - b.l);
  const primary = sorted[0]?.hex || '#0f172a';
  // Gaišākā = surface
  const surface = sorted[sorted.length-1]?.hex || '#ffffff';

  return { primary, accent, surface, all: withHsl };
}

// Noteikt virzienu automātiski pēc krāsām
function detectDirection(c) {
  if (direction !== 'auto') return direction;
  const hsl = hexToHsl(c.accent);
  if (hsl.l < 20) return 'premium';
  if (hsl.s < 20) return 'corporate';
  if (hsl.h > 80 && hsl.h < 160) return 'organic';
  if (hsl.h > 200 && hsl.h < 260) return 'tech';
  if (hsl.s > 70) return 'conversion';
  return 'editorial';
}

// Galvenā fonta ģimene
function findFont() {
  const fonts = Object.values(textStyles).map(s => s.fontFamily).filter(Boolean);
  return fonts[0] || 'Inter';
}

// Ģenerē CSS :root bloku
function genRoot(overrides) {
  const c    = findColors();
  const dir  = detectDirection(c);
  const font = findFont();

  // Bāzes tokeni no Figma
  const base = {
    '--color-primary':    c.primary,
    '--color-accent':     c.accent,
    '--color-surface':    c.surface,
    '--color-text':       c.primary,
    '--color-muted':      hslToHex(...Object.values(hexToHsl(c.primary)).map((v,i) => i===2 ? Math.min(v+40,70) : v)),
    '--color-border':     hslToHex(...Object.values(hexToHsl(c.surface)).map((v,i) => i===2 ? Math.max(v-8,0) : v)),
    '--font-primary':     `'${font}', Inter, sans-serif`,
    '--font-mono':        "'JetBrains Mono', 'Courier New', monospace",
    '--weight-regular':   '400',
    '--weight-medium':    '500',
    '--weight-bold':      '700',
    '--weight-black':     '800',
    '--radius-sm':        '4px',
    '--radius-md':        '8px',
    '--radius-lg':        '16px',
    '--radius-pill':      '100px',
    '--shadow-sm':        '0 1px 3px rgba(0,0,0,.08)',
    '--shadow-md':        '0 4px 16px rgba(0,0,0,.12)',
    '--shadow-lg':        '0 12px 40px rgba(0,0,0,.16)',
    '--ease-out':         'cubic-bezier(0.22, 1, 0.36, 1)',
    '--ease-spring':      'cubic-bezier(0.34, 1.56, 0.64, 1)',
    '--duration-fast':    '180ms',
    '--duration-base':    '300ms',
    '--duration-slow':    '600ms',
    '--spacing-xs':       '4px',
    '--spacing-sm':       '8px',
    '--spacing-md':       '16px',
    '--spacing-lg':       '32px',
    '--spacing-xl':       '64px',
    '--spacing-2xl':      '120px',
  };

  // Pielietot Figma spacing ja ir
  Object.entries(spacing).forEach(([k,v]) => { base[`--${k}`] = v; });

  // Pielietot override
  const merged = { ...base, ...overrides };
  const lines  = [':root {', ...Object.entries(merged).map(([k,v]) => `  ${k}: ${v};`), '}'];
  return { css: lines.join('\n'), direction: dir, colors: c };
}

// ── 3 variācijas ────────────────────────────────────────────────────────────

function variationA(c, dir) {
  // A — Konservatīva, uzticama, klasisks grid
  const hsl = hexToHsl(c.accent);
  return {
    '--color-accent':      hslToHex(hsl.h, Math.min(hsl.s, 55), hsl.l),
    '--radius-sm':         '2px',
    '--radius-md':         '4px',
    '--radius-lg':         '8px',
    '--radius-pill':       '4px',
    '--shadow-md':         '0 2px 8px rgba(0,0,0,.10)',
    '--shadow-lg':         '0 8px 24px rgba(0,0,0,.12)',
    '--duration-base':     '250ms',
    '--ease-out':          'cubic-bezier(0.4, 0, 0.2, 1)',
  };
}

function variationB(c, dir) {
  // B — Balansēta, optimāla, Figma tieši
  return {}; // Tīri Figma tokeni bez izmaiņām
}

function variationC(c, dir) {
  // C — Moderna, eksperimentāla
  const hsl  = hexToHsl(c.accent);
  const hsl2 = hexToHsl(c.primary);
  return {
    '--color-accent':      hslToHex(hsl.h, Math.min(hsl.s + 15, 100), hsl.l),
    '--color-primary':     hslToHex(hsl2.h, hsl2.s, Math.max(hsl2.l - 5, 5)),
    '--radius-sm':         '8px',
    '--radius-md':         '16px',
    '--radius-lg':         '24px',
    '--radius-pill':       '100px',
    '--shadow-md':         `0 8px 32px rgba(0,0,0,.18)`,
    '--shadow-lg':         `0 20px 60px rgba(0,0,0,.22)`,
    '--ease-out':          'cubic-bezier(0.22, 1, 0.36, 1)',
    '--ease-spring':       'cubic-bezier(0.34, 1.56, 0.64, 1)',
    '--duration-base':     '350ms',
  };
}

// Pievieno virziena specifiskos override
function directionOverrides(dir) {
  const map = {
    premium:    { '--font-primary': "'Playfair Display', 'Georgia', serif", '--weight-black': '900', '--radius-md': '2px' },
    conversion: { '--duration-base': '200ms', '--radius-pill': '100px' },
    editorial:  { '--font-primary': "'DM Serif Display', 'Georgia', serif", '--radius-md': '0px', '--radius-lg': '4px' },
    organic:    { '--radius-md': '20px', '--radius-lg': '32px', '--radius-pill': '100px', '--ease-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    corporate:  { '--radius-sm': '2px', '--radius-md': '4px', '--duration-base': '200ms' },
    tech:       { '--font-primary': "'JetBrains Mono', monospace", '--radius-md': '6px', '--shadow-lg': '0 0 40px rgba(59,130,246,.2)' },
  };
  return map[dir] || {};
}

// ── Galvenā izpilde ──────────────────────────────────────────────────────────

const c   = findColors();
const dir = detectDirection(c);

const rootA = genRoot({ ...variationA(c, dir), ...directionOverrides(dir) });
const rootB = genRoot({ ...variationB(c, dir), ...directionOverrides(dir) });
const rootC = genRoot({ ...variationC(c, dir), ...directionOverrides(dir) });

const baseDir = path.dirname(tokensFile);

fs.writeFileSync(path.join(baseDir, 'figma-variation-A.css'), rootA.css);
fs.writeFileSync(path.join(baseDir, 'figma-variation-B.css'), rootB.css);
fs.writeFileSync(path.join(baseDir, 'figma-variation-C.css'), rootC.css);

// Pārskats direktoram
const report = `# Figma Variācijas — ${tokens._meta?.fileName || 'Projekts'}

**Fails:** ${tokens._meta?.fileKey || '-'}
**Virziens:** ${dir}
**Ģenerēts:** ${new Date().toLocaleString('lv-LV')}

---

## Iegūtie tokeni

- 🎨 Krāsas: ${Object.keys(colors).length}
- 🔤 Tekstu stili: ${Object.keys(textStyles).length}
- 📐 Spacing: ${Object.keys(spacing).length}
- 🔧 Variables: ${Object.keys(variables).length}

**Primārā krāsa:** \`${c.primary}\`
**Akcenta krāsa:** \`${c.accent}\`
**Fona krāsa:** \`${c.surface}\`
**Fonts:** ${findFont()}

---

## Variācija A — Konservatīva (\`figma-variation-A.css\`)

Piemērota: uzņēmumiem, kas vēlas uzticamu, klasisku izskatu.
Stūri: asāki · Ēnas: vieglākas · Animācijas: ātrākas, lineāras.
**Izmantot ja:** auditorija ir konservatīva, B2B, finanšu/juridiskā nozare.

## Variācija B — Balansēta (\`figma-variation-B.css\`) ← Ieteicamā

Tieši Figma dizainera iecere — nekas nav mainīts.
**Izmantot ja:** nav īpašu iemeslu novirzīties no dizainera ieceres.

## Variācija C — Moderna (\`figma-variation-C.css\`)

Intensīvākas krāsas, lielāki stūri, dzīvākas animācijas.
**Izmantot ja:** jauniešu auditorija, tech, startup, radošā nozare.

---

## Nākamais solis

Izvēlies variāciju: **A**, **B** vai **C**

Sistēma iekopēs izvēlēto CSS → \`public/style.css\` :root blokā
un turpinās HTML ģenerēšanu ar šiem tokenjem.
`;

const reportFile = path.join(baseDir, 'figma-variations-report.md');
fs.writeFileSync(reportFile, report);

console.log(`\n✅ 3 variācijas ģenerētas (virziens: ${dir})`);
console.log('─'.repeat(50));
console.log(`  A — Konservatīva  → figma-variation-A.css`);
console.log(`  B — Balansēta     → figma-variation-B.css  ← ieteicamā`);
console.log(`  C — Moderna       → figma-variation-C.css`);
console.log(`\n📋 Pārskats → ${reportFile}`);
console.log('\nKrāsas:');
console.log(`  Primary: ${c.primary}`);
console.log(`  Accent:  ${c.accent}`);
console.log(`  Surface: ${c.surface}`);
console.log(`\nIzvēlies variāciju un norādi F5 izpildē.\n`);
