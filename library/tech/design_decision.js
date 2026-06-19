#!/usr/bin/env node
/**
 * design_decision.js — Programmatisks chief_agent
 *
 * Izpilda chief_agent 6 soļu loģiku pēc blueprint.json.
 * Izvada design_decision.json + terminālī krāsainu kopsavilkumu.
 *
 * Lietošana:
 *   node design_decision.js [slug]
 *   node design_decision.js [slug] --dry                   (terminālī vien)
 *   node design_decision.js [slug] --blueprint=/ceļš.json  (custom ceļš)
 *
 * Izvades fails: ~/Documents/Web/[slug]/design_decision.json
 * Vēstures fails: library/tech/.design-history.json
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const os   = require('os');

// ── ANSI krāsas ────────────────────────────────────────────────────────────────
const C = {
  reset:   '\x1b[0m',
  bold:    '\x1b[1m',
  dim:     '\x1b[2m',
  cyan:    '\x1b[36m',
  yellow:  '\x1b[33m',
  green:   '\x1b[32m',
  red:     '\x1b[31m',
  magenta: '\x1b[35m',
  blue:    '\x1b[34m',
};
const b  = s => C.bold    + s + C.reset;
const d  = s => C.dim     + s + C.reset;
const cy = s => C.cyan    + s + C.reset;
const gr = s => C.green   + s + C.reset;
const yl = s => C.yellow  + s + C.reset;
const mg = s => C.magenta + s + C.reset;

// ── Ceļi ───────────────────────────────────────────────────────────────────────
const AIOS_DIR     = path.join(os.homedir(), 'Documents/Web/AI_OS_2.0');
const WEB_DIR      = path.join(os.homedir(), 'Documents/Web');
const HISTORY_FILE = path.join(AIOS_DIR, 'library/tech/.design-history.json');

// ── Arguments ─────────────────────────────────────────────────────────────────
const args   = process.argv.slice(2);
const slug   = args.find(a => !a.startsWith('--'));
const isDry  = args.includes('--dry');
const bpArg  = args.find(a => a.startsWith('--blueprint='))?.split('=')[1];

if (!slug) {
  console.log(`\n${b('design_decision.js')} — Programmatisks chief_agent\n`);
  console.log(`${cy('Lietošana:')}`);
  console.log(`  node design_decision.js [slug]`);
  console.log(`  node design_decision.js [slug] --dry`);
  console.log(`  node design_decision.js [slug] --blueprint=/ceļš/uz/blueprint.json\n`);
  console.log(`${cy('Piemērs:')}`);
  console.log(`  node design_decision.js mana-kafejnica`);
  console.log(`  node design_decision.js tech-startup --dry\n`);
  process.exit(0);
}

// ── Blueprint ─────────────────────────────────────────────────────────────────
const bpPath = bpArg || path.join(WEB_DIR, slug, 'blueprint.json');

if (!fs.existsSync(bpPath)) {
  console.error(`\n${C.red}✗ blueprint.json nav atrasts: ${bpPath}${C.reset}\n`);
  process.exit(1);
}

const bp = JSON.parse(fs.readFileSync(bpPath, 'utf-8'));

// ── Paletes datu bāze ─────────────────────────────────────────────────────────
const PALETTES_PATH = path.join(AIOS_DIR, 'library/design/palettes/palettes.json');
const PALETTES = JSON.parse(fs.readFileSync(PALETTES_PATH, 'utf-8'));

// ── Design Maps (stabilie ID) ──────────────────────────────────────────────────
const MAPS_DIR    = path.join(AIOS_DIR, 'library/design/design_maps');
const STYLES_MAP  = JSON.parse(fs.readFileSync(path.join(MAPS_DIR, 'styles.json'), 'utf-8'));
const LAYOUTS_MAP = JSON.parse(fs.readFileSync(path.join(MAPS_DIR, 'layouts.json'), 'utf-8'));
const MOTION_MAP  = JSON.parse(fs.readFileSync(path.join(MAPS_DIR, 'motion_catalog.json'), 'utf-8'));
const COMPAT_MAP  = JSON.parse(fs.readFileSync(path.join(MAPS_DIR, 'compatibility_map.json'), 'utf-8'));

// Lookup helpers — file nosaukums → JSON objekts
function lookupStyle(file)  { return STYLES_MAP.find(s => s.file === file)  || null; }
function lookupLayout(file) { return LAYOUTS_MAP.find(l => l.file === file) || null; }
function lookupMotion(file) { return MOTION_MAP.find(m => m.file === file)  || null; }

// ── Helpers ───────────────────────────────────────────────────────────────────

// Parses "50-200_eur", ">5000", "enterprise" → skaitlis
function parsePricePoint(pp) {
  if (!pp) return 0;
  const s = String(pp).toLowerCase().replace(/[€\s,]/g, '');
  if (s.match(/>5000|5000\+|enterprise/)) return 6000;
  if (s.match(/3000[-–]5000|4000/)) return 4000;
  if (s.match(/1000[-–]3000|2000/)) return 2000;
  if (s.match(/500[-–]1000|750/))   return 750;
  if (s.match(/300[-–]500/))        return 400;
  if (s.match(/200[-–]500|50[-–]200/)) return 200;
  if (s.match(/<300|free|0[-–]/))   return 100;
  const n = parseFloat(s.match(/\d+/)?.[0] || '0');
  return n;
}

// Vai kāds no needles atrodas haystack masīvā (case-insensitive)
function hasAny(haystack, needles) {
  const h = [].concat(haystack).map(x => String(x || '').toLowerCase());
  return needles.some(n => h.some(x => x.includes(n.toLowerCase())));
}

// Deterministisks "jaukums" no slug string
function slugSeed(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Izvēlies no masīva ar entropy — izvairās no used[]
function avoidRepeat(options, used, seed, offset = 0) {
  for (let i = 0; i < options.length; i++) {
    const c = options[(seed + offset + i) % options.length];
    if (!used.includes(c)) return c;
  }
  return options[(seed + offset) % options.length];
}

// ── Blueprint lauku iegūšana ───────────────────────────────────────────────────
const meta        = bp.PROJECT_META || {};
const info        = bp.PROJECT_INFO  || {};
const projectSlug = meta.slug || slug;
const projectType = String(bp.PROJECT_TYPE || info.type || '').toLowerCase();
const target      = bp.TARGET_PROFILE || {};
const offer       = bp.OFFER_STRUCTURE || {};
const design      = bp.DESIGN_DIRECTION || {};
const tech        = bp.TECH_REQUIREMENTS || {};

const pricePoint    = parsePricePoint(offer.price_point);
const ageRange      = String(target.age_range || '').replace(/[^0-9\-]/g, '');
const minAge        = parseInt(ageRange.split('-')[0] || '35');
const segments      = [].concat(target.segment || []).map(s => String(s).toLowerCase());
const tags          = [].concat(bp.tags || info.tags || []).map(t => String(t).toLowerCase());
const styleHint     = String(design.style || '').toLowerCase();
const inspirations  = String([].concat(design.inspiration_refs || []).join(' ')).toLowerCase();
const brandColor    = design.brand_color;
const platform      = String(tech.platform || '').toLowerCase();
const qMotion       = String(bp.Q_MOTION || design.motion || '').toLowerCase();
const tone          = String(bp.tone || design.tone || styleHint || '').toLowerCase();
// PROJECT_INFO.industry un description kā papildu signāls
const infoIndustry  = String(info.industry || info.category || '').toLowerCase();
const infoDesc      = String(info.description || '').toLowerCase();

// Derived flags — apvieno visus signālus vienā masīvā
const allFields     = [projectType, ...segments, ...tags, styleHint, tone, infoIndustry, infoDesc];
const convPriority  = hasAny(allFields, ['ecommerce', 'lead_gen', 'conversion']) ||
                      String(bp.conversion_priority || '').toLowerCase() === 'high';

const isLuxury      = hasAny(allFields, ['luxury', 'jewelry', 'fashion_premium', 'haute', 'premium_fashion']);
const isDeveloper   = hasAny(segments, ['developer', 'developers', 'engineers', 'tech']) ||
                      hasAny(allFields, ['developer_tool', 'api', 'cli', 'b2b_saas', 'data_platform']);
const isTechHeavy   = isDeveloper || hasAny(allFields, ['saas', 'infrastructure', 'ai_tool', 'fintech']);
const isDataPlatform= hasAny(allFields, ['ai_tool', 'api', 'b2b_saas', 'data_platform', 'infrastructure']);
const isOrganic     = hasAny(allFields, ['food', 'restaurant', 'wellness', 'fitness', 'farm', 'sustainability',
                               'organic', 'coffee', 'kafejnica', 'yoga', 'health', 'bakery', 'herb']);
const isLaw         = hasAny(allFields, ['law', 'finance', 'consulting', 'insurance', 'b2b_enterprise',
                               'legal', 'accounting', 'grāmatvediba', 'juridisk']);
const isCreative    = hasAny(allFields, ['agency', 'creative', 'portfolio', 'art', 'culture',
                               'nightlife', 'design', 'studio', 'fashion', 'photography']);
const isCultural    = hasAny(allFields, ['museum', 'architecture', 'institution', 'print', 'cultural', 'gallery']);
const isPlayful     = minAge <= 30 && hasAny(allFields, ['app', 'consumer', 'edtech', 'fintech_consumer', 'game', 'social']);
const isSport       = hasAny(allFields, ['sport', 'sports', 'gym', 'velo', 'bike', 'running', 'velosipēds', 'cycling']);
const isLocal       = hasAny(allFields, ['local', 'pakalpojumi', 'service', 'remonta', 'serviss', 'repairs', 'frizieris', 'skaistums']);
const isEcommerce   = projectType.includes('ecommerce') || bp.ecommerce?._active === true;
const productVisual = bp.product_visual === true;
const wowFactor     = String(bp.wow_factor || '').toLowerCase() === 'high';
const hasBlog       = bp.has_blog === true;
const hasDashboard  = isDataPlatform || hasAny(allFields, ['system', 'dashboard', 'technical']);

const seed = slugSeed(projectSlug);

// ── Vēsture (entropy) ─────────────────────────────────────────────────────────
let history = { projects: [] };
if (fs.existsSync(HISTORY_FILE)) {
  try { history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf-8')); } catch (_) {}
}
const lastTwo     = history.projects.slice(-2);
const usedStyles  = lastTwo.map(p => p.style);
const usedLayouts = lastTwo.map(p => p.layout);
const usedHeroes  = lastTwo.map(p => p.hero_pattern);

// ── SOLIS 0 — SITE ARCHITECTURE ───────────────────────────────────────────────
let siteType  = 'single_page_landing';
let sitePages = ['home'];

if (Array.isArray(bp.pages) && bp.pages.length > 1) {
  siteType  = 'multi_page_site';
  sitePages = bp.pages;
} else if (String(bp.complexity || '').toUpperCase() === 'HIGH') {
  siteType  = 'multi_page_site';
  sitePages = ['home', 'about', 'services', 'contact'];
} else if (hasAny([projectType], ['saas', 'ecommerce', 'corporate', 'portfolio']) && bp.content_volume === 'HIGH') {
  siteType  = 'multi_page_site';
  sitePages = ['home', 'product', 'pricing', 'about', 'contact'];
} else if (hasAny([projectType], ['saas']) && hasBlog) {
  siteType  = 'hybrid_site';
  sitePages = ['home', 'blog', 'pricing'];
}

// ── SOLIS 1 — STILS ───────────────────────────────────────────────────────────
let styleName    = 'minimal_saas.md';
let styleVariant = 'V1';
let specialist   = 'PREMIUM';

// Augsta prioritāte: style hint un inspiration overrides
if (styleHint.match(/narrative|story|cinematic/)) {
  styleName = 'narrative_cinematic.md'; specialist = 'EDITORIAL';
} else if (styleHint.match(/organic|earth|biomorphic/)) {
  styleName = 'organic_brand.md'; styleVariant = 'V3'; specialist = 'ORGANIC';
} else if (styleHint.match(/system|dashboard|technical/) || inspirations.match(/notion|linear|vercel|stripe/)) {
  styleName = 'system_dashboard.md'; specialist = 'TECH_DARK';
} else if (inspirations.match(/aesop|kinfolk|oatly/)) {
  styleName = 'organic_brand.md'; styleVariant = 'V3'; specialist = 'ORGANIC';
// Standarta loģika (prioritāšu secībā)
} else if (pricePoint > 5000 && (isLuxury || isCreative)) {
  styleName = 'luxury_editorial.md'; specialist = 'LUXURY';
} else if (pricePoint > 3000 && tone.match(/premium|elegant|sophisticated|luxury/)) {
  styleName = 'minimal_saas.md'; styleVariant = 'V2'; specialist = 'PREMIUM';
} else if (isDeveloper && isDataPlatform) {
  styleName = 'system_dashboard.md'; specialist = 'TECH_DARK';
} else if (isDeveloper || isTechHeavy) {
  styleName = 'dark_tech.md'; specialist = 'TECH_DARK';
} else if (isOrganic && tone.match(/modern|startup|humanist|fresh/)) {
  styleName = 'organic_brand.md'; styleVariant = 'V3'; specialist = 'ORGANIC';
} else if (isOrganic) {
  styleName = 'organic_brand.md'; specialist = 'ORGANIC';
} else if (convPriority || isEcommerce) {
  styleName = 'conversion_direct.md'; specialist = 'CONVERSION';
} else if (isCreative && styleHint.match(/narrative|story|cinematic/)) {
  styleName = 'narrative_cinematic.md'; specialist = 'EDITORIAL';
} else if (isCreative) {
  styleName = 'luxury_editorial.md'; styleVariant = 'V2'; specialist = 'EDITORIAL';
} else if (tone.match(/bold|edgy|anti-design|brutal/) || (minAge <= 25 && !isLaw)) {
  styleName = 'neo_brutalist.md'; specialist = 'EDITORIAL';
} else if (isLaw) {
  styleName = 'system_dashboard.md'; specialist = 'CORPORATE';
} else if (isCultural) {
  styleName = 'luxury_editorial.md'; specialist = 'SWISS_GRID';
} else if (isPlayful) {
  styleName = 'minimal_saas.md'; specialist = 'PLAYFUL';
} else if (isSport && pricePoint > 1000) {
  styleName = 'premium_sport.md'; specialist = 'CONVERSION';
} else if (isSport) {
  styleName = 'sport_local.md'; specialist = 'CONVERSION';
} else if (isLocal) {
  styleName = 'organic_brand.md'; specialist = 'ORGANIC';
}

// Entropy: ja pēdējos 2 projektos šis stils — mēģini alternatīvu
if (usedStyles.includes(styleName) && !styleHint && !inspirations) {
  const alts = {
    'minimal_saas.md':        ['luxury_editorial.md', 'organic_brand.md', 'system_dashboard.md'],
    'luxury_editorial.md':    ['minimal_saas.md', 'narrative_cinematic.md'],
    'organic_brand.md':       ['luxury_editorial.md', 'minimal_saas.md'],
    'dark_tech.md':           ['system_dashboard.md', 'neo_brutalist.md'],
    'system_dashboard.md':    ['dark_tech.md', 'minimal_saas.md'],
    'conversion_direct.md':   ['minimal_saas.md', 'organic_brand.md'],
    'narrative_cinematic.md': ['luxury_editorial.md', 'dark_magazine.md'],
    'neo_brutalist.md':       ['dark_tech.md', 'luxury_editorial.md'],
  };
  const alt = (alts[styleName] || []).find(s => !usedStyles.includes(s));
  if (alt) styleName = alt;
}

// ── SOLIS 2 — LAYOUT ──────────────────────────────────────────────────────────
let layoutName = 'saas_standard.md';

if (styleName === 'narrative_cinematic.md') {
  layoutName = 'chapter_narrative.md';
} else if (convPriority || isEcommerce) {
  layoutName = 'conversion_landing.md';
} else if (productVisual) {
  layoutName = 'product_showcase.md';
} else if (isLuxury || (isCreative && !isSport)) {
  layoutName = 'editorial_story.md';
} else if (hasDashboard) {
  layoutName = seed % 2 === 0 ? 'saas_standard.md' : 'bento_grid.md';
} else if (isOrganic && !convPriority) {
  layoutName = seed % 2 === 0 ? 'editorial_story.md' : 'photographic_storyteller.md';
} else if (isLocal || isSport) {
  layoutName = 'local_business_hub.md';
}

// Entropy: avoid repeating layout (izņemot kritiskos)
const criticalLayouts = ['chapter_narrative.md', 'conversion_landing.md'];
if (usedLayouts.includes(layoutName) && !criticalLayouts.includes(layoutName)) {
  const alts = {
    'saas_standard.md':           ['bento_grid.md', 'product_showcase.md', 'offset_grid.md'],
    'editorial_story.md':         ['photographic_storyteller.md', 'chapter_narrative.md'],
    'local_business_hub.md':      ['saas_standard.md', 'conversion_landing.md'],
    'bento_grid.md':              ['saas_standard.md', 'meta_grid_v2.md'],
    'product_showcase.md':        ['saas_standard.md', 'bento_grid.md'],
    'photographic_storyteller.md':['editorial_story.md', 'scroll_storytelling.md'],
  };
  const alt = (alts[layoutName] || []).find(l => !usedLayouts.includes(l));
  if (alt) layoutName = alt;
}

// ── SOLIS 2.5 — HERO ──────────────────────────────────────────────────────────
// Hero layout
let heroLayout;
if      (styleName === 'narrative_cinematic.md') heroLayout = 'editorial_fullscreen';
else if (styleName === 'luxury_editorial.md')    heroLayout = 'full_visual';
else if (isOrganic)                              heroLayout = 'overlay_text';
else if (isTechHeavy || isDeveloper)             heroLayout = 'split_left_text';
else if (convPriority)                           heroLayout = 'split_right_text';
else if (isPlayful)                              heroLayout = 'centered_stack';
else if (isLuxury)                               heroLayout = 'editorial_fullscreen';
else {
  const opts = ['minimal_center', 'split_left_text', 'editorial_fullscreen', 'full_visual', 'grid_collage'];
  heroLayout = avoidRepeat(opts, lastTwo.map(p => p.hero_layout || ''), seed);
}

// Hero media
let heroMedia;
if      (bp.has_video)                                              heroMedia = 'video';
else if (isOrganic || isLuxury || isCultural)                       heroMedia = 'image';
else if (isTechHeavy && wowFactor)                                  heroMedia = '3d_model';
else if (isCreative)                                                heroMedia = 'collage';
else if (isPlayful)                                                 heroMedia = 'animated_illustration';
else                                                                heroMedia = 'image';

// Hero pattern H1-H6
const H_OPTIONS = {
  'narrative_cinematic.md': ['H6', 'H3'],
  'luxury_editorial.md':    ['H6', 'H1', 'H3'],
  'organic_brand.md':       ['H4', 'H1', 'H3'],
  'dark_tech.md':           ['H5', 'H2', 'H4'],
  'system_dashboard.md':    ['H5', 'H2'],
  'conversion_direct.md':   ['H2', 'H1'],
  'neo_brutalist.md':       ['H3', 'H6', 'H4'],
  'minimal_saas.md':        ['H1', 'H3', 'H4'],
  'sport_local.md':         ['H2', 'H3', 'H4'],
  'premium_sport.md':       ['H3', 'H6', 'H1'],
  'dark_magazine.md':       ['H6', 'H3', 'H1'],
};
const hOpts     = H_OPTIONS[styleName] || ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'];
const heroPattern = avoidRepeat(hOpts, usedHeroes, seed);

// ── SOLIS 3 — SECTION SLOTS ───────────────────────────────────────────────────
// Sekciju skaits
let sectionCount;
if (['conversion_landing.md', 'split_hero.md'].includes(layoutName)) {
  sectionCount = 4 + (seed % 2);
} else if (['chapter_narrative.md', 'editorial_story.md', 'photographic_storyteller.md'].includes(layoutName)) {
  sectionCount = 7 + (seed % 4);
} else {
  sectionCount = 6 + (seed % 3);
}

// Pattern pool
const POOL = {
  feature:     ['F1', 'F2', 'F3', 'F4', 'F5', 'F6'],
  testimonial: ['T1', 'T2', 'T3', 'T4', 'T5'],
  cta:         ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'],
  support:     ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
  proof:       ['L1', 'L2', 'ST1', 'ST2', 'CS1', 'CS2'],
  process:     ['SR1', 'SR2', 'SR3', 'SR4'],
};

// Stila bias — biežāk izmantotie pattern kodi šim stilam
const STYLE_BIAS = {
  'luxury_editorial.md':    { feature: ['F2','F3'], testimonial: ['T3','T2'], cta: ['C1','C5'], support: ['Q3','Q4'] },
  'narrative_cinematic.md': { feature: ['F1','F6'], testimonial: ['T2','T3'], cta: ['C5','C1'], support: ['Q4','Q3'] },
  'organic_brand.md':       { feature: ['F1','F4'], testimonial: ['T1','T4'], cta: ['C3','C4'], support: ['Q1','Q2'] },
  'dark_tech.md':           { feature: ['F5','F6'], testimonial: ['T4','T1'], cta: ['C3','C5'], support: ['Q2','Q4'] },
  'system_dashboard.md':    { feature: ['F5','F6'], testimonial: ['T4','T1'], cta: ['C3','C5'], support: ['Q2','Q4'] },
  'conversion_direct.md':   { feature: ['F2','F5'], testimonial: ['T1','T4'], cta: ['C1','C2'], support: ['Q1','Q2'] },
  'neo_brutalist.md':       { feature: ['F3','F6'], testimonial: ['T2','T5'], cta: ['C6','C3'], support: ['Q5','Q3'] },
  'minimal_saas.md':        { feature: ['F1','F4'], testimonial: ['T1','T4'], cta: ['C4','C5'], support: ['Q1','Q4'] },
  'sport_local.md':         { feature: ['F2','F3'], testimonial: ['T1','T5'], cta: ['C2','C1'], support: ['Q2','Q1'] },
  'premium_sport.md':       { feature: ['F3','F6'], testimonial: ['T2','T4'], cta: ['C5','C3'], support: ['Q3','Q4'] },
};
const bias = STYLE_BIAS[styleName] || STYLE_BIAS['minimal_saas.md'];

function pickBiased(type, offset = 0) {
  const opts = bias[type] || POOL[type] || ['F1'];
  return opts[(seed + offset) % opts.length];
}

// Slot secība pēc layout
let slotTypes;
if (layoutName === 'conversion_landing.md') {
  slotTypes = ['hero', 'feature', 'proof', 'conversion'];
  if (sectionCount >= 5) slotTypes.splice(2, 0, 'narrative');
} else if (layoutName === 'chapter_narrative.md') {
  slotTypes = ['hero', 'narrative', 'narrative', 'proof', 'feature', 'narrative', 'conversion'];
  if (sectionCount >= 8) slotTypes.splice(5, 0, 'support');
  if (sectionCount >= 9) slotTypes.push('social_proof_bar');
} else if (['editorial_story.md', 'photographic_storyteller.md'].includes(layoutName)) {
  slotTypes = ['hero', 'narrative', 'proof', 'feature', 'narrative', 'conversion', 'support'];
  if (sectionCount >= 8) slotTypes.splice(4, 0, 'process');
} else if (layoutName === 'local_business_hub.md') {
  slotTypes = ['hero', 'feature', 'proof', 'process', 'conversion', 'support'];
  if (sectionCount >= 7) slotTypes.splice(3, 0, 'narrative');
} else if (layoutName === 'bento_grid.md') {
  slotTypes = ['hero', 'feature', 'proof', 'feature', 'conversion'];
  if (sectionCount >= 7) slotTypes.splice(3, 0, 'narrative');
} else {
  // saas_standard, product_showcase, defaults
  slotTypes = ['hero', 'narrative', 'proof', 'feature', 'process', 'conversion'];
  if (sectionCount >= 7) slotTypes.splice(4, 0, 'support');
  if (sectionCount >= 8) slotTypes.splice(2, 0, 'social_proof_bar');
}

// Slotu aizpildīšana
const slots    = [];
const sections = {};
const usedFC   = []; // izmantotie feature kodi

slots.push({ id: 'S1', type: 'hero' });
sections['S1'] = heroPattern;

slotTypes.slice(1).forEach((type, idx) => {
  const slotId = `S${idx + 2}`;
  slots.push({ id: slotId, type });

  let code;
  switch (type) {
    case 'narrative':
    case 'feature': {
      // Izvairās no atkārtošanās vienā lapā
      let candidate = pickBiased('feature', usedFC.length);
      if (usedFC.includes(candidate)) {
        candidate = POOL.feature.find(f => !usedFC.includes(f)) || candidate;
      }
      usedFC.push(candidate);
      code = candidate;
      break;
    }
    case 'proof':
      if (isCreative || bp.has_portfolio)    code = 'CS1';
      else if (pricePoint > 2000)            code = pickBiased('testimonial', idx);
      else if ((seed + idx) % 2 === 0)       code = 'ST1';
      else                                   code = pickBiased('testimonial', idx);
      break;
    case 'social_proof_bar':
      code = (seed + idx) % 2 === 0 ? 'L1' : 'L2';
      break;
    case 'testimonial':
      code = pickBiased('testimonial', idx);
      break;
    case 'process':
    case 'how_it_works':
      code = POOL.process[(seed + idx) % POOL.process.length];
      break;
    case 'conversion': {
      const isLast = idx === slotTypes.slice(1).length - 1;
      if (isLast)              code = seed % 2 === 0 ? 'C5' : 'C1';
      else if ((seed + idx) % 2 === 0) code = 'C3';
      else                     code = 'C4';
      break;
    }
    case 'support':
      if (isLuxury)                          code = 'Q3';
      else if (sectionCount <= 5)            code = 'Q4';
      else                                   code = pickBiased('support', idx);
      break;
    default:
      code = pickBiased('feature', idx);
  }
  sections[slotId] = code;
});

// Scroll reveal: ≥5 sekcijām — vismaz viens SR
if (slots.length >= 5) {
  const hasSR = Object.values(sections).some(c => c.startsWith('SR'));
  if (!hasSR) {
    const processSlot = slots.find(s => s.type === 'process');
    if (processSlot) {
      sections[processSlot.id] = 'SR1';
    } else {
      const featSlot = slots.find((s, i) => i > 1 && (s.type === 'narrative' || s.type === 'feature'));
      if (featSlot) sections[featSlot.id] = 'SR2';
    }
  }
}

// ── SOLIS 4 — MOTION ──────────────────────────────────────────────────────────
let motionPrimary = 'subtle_functional.md';
let motionAddons  = ['micro_interactions'];
let motionAmbient = '—';
let animeJs       = false;
let preloader     = false;

if (['luxury_editorial.md', 'narrative_cinematic.md', 'dark_magazine.md'].includes(styleName)) {
  motionPrimary  = 'dramatic_editorial.md';
  preloader      = !convPriority;
  motionAmbient  = 'image_stack_reveal + scroll_progress_story';
} else if (styleName === 'organic_brand.md' && tone.match(/modern|biomorphic|humanist|fresh/)) {
  motionPrimary  = 'organic_fluidity.md';
  motionAmbient  = 'floating_elements_system + background_gradient_motion';
} else if (styleName === 'organic_brand.md') {
  motionPrimary  = 'dramatic_editorial.md';
  motionAmbient  = 'background_gradient_motion';
} else if (['dark_tech.md', 'system_dashboard.md'].includes(styleName)) {
  motionPrimary  = 'kinetic_typography.md';
  motionAmbient  = 'floating_elements_system + scroll_progress_story';
} else if (styleName === 'neo_brutalist.md') {
  motionPrimary  = 'micro_interactions.md';
  motionAddons   = [];
  motionAmbient  = 'background_gradient_motion (static)';
} else if (convPriority) {
  motionPrimary  = 'subtle_functional.md';
  motionAmbient  = '—';
} else if (wowFactor && !convPriority) {
  motionPrimary  = 'webgl_3d.md';
  motionAmbient  = 'scroll_progress_story';
}

if (qMotion === 'parallax') {
  animeJs       = true;
  motionPrimary = 'anime_js.md';
  if (!motionAddons.includes('subtle_functional.md')) motionAddons.push('subtle_functional.md');
} else if (qMotion === 'cinematic') {
  animeJs = true;
}

// Motion efektu saraksts
let motionEffects = [];
if (motionPrimary === 'dramatic_editorial.md') {
  motionEffects = [
    'char-stagger headline reveal (pageload)',
    'clip-path image reveal (scroll)',
    'parallax depth scroll',
    'magnetic CTA button hover',
    ...(preloader ? ['brand logo preloader'] : []),
  ];
} else if (motionPrimary === 'kinetic_typography.md') {
  motionEffects = [
    'text-mask reveal (pageload)',
    'number counter (scroll trigger)',
    'SVG path draw (scroll)',
    'button glitch hover',
  ];
} else if (motionPrimary === 'organic_fluidity.md') {
  motionEffects = [
    'blob/organic shape transition (pageload)',
    'fluid cursor morph',
    'wave scroll reveal',
    'soft scale hover',
  ];
} else if (motionPrimary === 'micro_interactions.md') {
  motionEffects = [
    'spring button press',
    'stagger cards reveal',
    'accordion smooth expand',
    'form field focus glow',
  ];
} else if (motionPrimary === 'anime_js.md') {
  motionEffects = [
    'parallax depth layers (Anime.js ScrollObserver)',
    'stagger grid reveal',
    'spring CTA hover',
    'smooth scroll timeline',
  ];
} else {
  motionEffects = [
    'fade-up scroll reveal',
    'stagger children (scroll)',
    'CTA pulse hover',
    'nav shrink on scroll',
  ];
}

// ── SOLIS 5 — COMPONENT VARIANTS ─────────────────────────────────────────────
const CV = {
  'luxury_editorial.md':    { button: 'BT-L', cards: 'CA-L', forms: 'FO-M', navigation: 'NV-T', features: 'FT-S', gallery: 'GL-O' },
  'narrative_cinematic.md': { button: 'BT-L', cards: 'CA-L', forms: 'FO-M', navigation: 'NV-F', features: 'FT-S', gallery: 'GL-O' },
  'organic_brand.md':       { button: 'BT-O', cards: 'CA-O', forms: 'FO-S', navigation: 'NV-M', features: 'FT-O', gallery: 'GL-G' },
  'dark_tech.md':           { button: 'BT-T', cards: 'CA-B', forms: 'FO-T', navigation: 'NV-D', features: 'FT-T', gallery: '—'    },
  'system_dashboard.md':    { button: 'BT-T', cards: 'CA-B', forms: 'FO-T', navigation: 'NV-D', features: 'FT-T', gallery: '—'    },
  'conversion_direct.md':   { button: 'BT-C', cards: 'CA-F', forms: 'FO-C', navigation: 'NV-S', features: 'FT-C', gallery: '—'    },
  'neo_brutalist.md':       { button: 'BT-B', cards: 'CA-B', forms: 'FO-B', navigation: 'NV-B', features: 'FT-B', gallery: 'GL-M' },
  'minimal_saas.md':        { button: 'BT-F', cards: 'CA-F', forms: 'FO-S', navigation: 'NV-S', features: 'FT-C', gallery: '—'    },
  'sport_local.md':         { button: 'BT-C', cards: 'CA-F', forms: 'FO-S', navigation: 'NV-S', features: 'FT-C', gallery: 'GL-G' },
  'premium_sport.md':       { button: 'BT-T', cards: 'CA-L', forms: 'FO-M', navigation: 'NV-D', features: 'FT-S', gallery: 'GL-O' },
};
const components = { ...(CV[styleName] || CV['minimal_saas.md']) };
components.pricing = (isEcommerce || pricePoint > 0) ? 'PR-S' : '—';

// ── PALETES IZVĒLE ────────────────────────────────────────────────────────────
function getAllPalettes() {
  const all = [];
  for (const [section, data] of Object.entries(PALETTES.sections)) {
    data.palettes.forEach(p => all.push({ ...p, section, sectionLabel: data.label }));
  }
  return all;
}

function selectPalette() {
  const dirMap    = PALETTES.direction_map[specialist] || [];
  const all       = getAllPalettes();
  const primary   = all.filter(p => dirMap.includes(p.section)).sort((a, b) => b.likes - a.likes);
  const secondary = all.filter(p => !dirMap.includes(p.section)).sort((a, b) => b.likes - a.likes);
  const candidates = [...primary, ...secondary];
  // Top 3, izvēlies ar seed variāciju
  const top3 = candidates.slice(0, 3);
  return top3[seed % Math.max(top3.length, 1)] || top3[0];
}

const palette     = selectPalette();
const paletteRoles = {
  surface:   palette.colors[0],
  secondary: palette.colors[1],
  primary:   palette.colors[2],
  deep:      palette.colors[3],
};
const accentColor = brandColor || paletteRoles.primary;
const bgColor     = paletteRoles.surface;

// ── ID lookup (pēc izvēles) ────────────────────────────────────────────────────
const styleEntry  = lookupStyle(styleName);
const layoutEntry = lookupLayout(layoutName);
const motionEntry = lookupMotion(motionPrimary);
const compatEntry = styleEntry ? COMPAT_MAP[styleEntry.id] : null;

// ── OUTPUT ────────────────────────────────────────────────────────────────────
const output = {
  meta: {
    generated:  new Date().toISOString(),
    slug:       projectSlug,
    blueprint:  bpPath,
    engine:     'design_decision.js v2.0',
  },
  SITE_ARCHITECTURE: { type: siteType, pages: sitePages },
  STYLE: {
    id:         styleEntry?.id  || null,
    file:       styleName,
    variant:    styleVariant,
    specialist,
    density:    styleEntry?.density      || null,
    content_bias: styleEntry?.content_bias || null,
    tone:       tone || 'professional',
    colors:     { bg: bgColor, accent: accentColor },
    palette:    { id: palette.id, colors: palette.colors, mood: palette.mood },
    brand_override: brandColor || null,
  },
  LAYOUT: {
    id:            layoutEntry?.id || null,
    file:          layoutName,
    section_count: sectionCount,
    density:       layoutEntry?.density      || null,
    content_bias:  layoutEntry?.content_bias || null,
    type: ['chapter_narrative.md', 'editorial_story.md', 'photographic_storyteller.md'].includes(layoutName)
      ? 'storytelling'
      : ['conversion_landing.md'].includes(layoutName)
      ? 'minimal'
      : 'standard',
  },
  HERO: {
    pattern:           heroPattern,
    layout:            heroLayout,
    media:             heroMedia,
    compat_primary:    compatEntry?.hero?.primary    || null,
    compat_alternates: compatEntry?.hero?.alternates || null,
  },
  SLOTS:    slots,
  SECTIONS: sections,
  MOTION: {
    id:        motionEntry?.id        || null,
    intensity: motionEntry?.intensity || null,
    primary:   motionPrimary,
    addons:    [...motionAddons, ...(animeJs ? ['anime_js'] : []), ...(preloader ? ['preloader'] : [])],
    ambient:   motionAmbient,
    anime_js:  animeJs,
    preloader,
    effects:   motionEffects,
    compat_alternates: compatEntry?.motion?.alternates || null,
  },
  COMPONENT_VARIANTS: components,
  COMPATIBILITY: compatEntry
    ? { hover_primary: compatEntry.hover?.primary, hover_alternates: compatEntry.hover?.alternates }
    : null,
};

// ── TERMINĀLĀ IZVADE ──────────────────────────────────────────────────────────
const SEP = '─'.repeat(58);

console.log(`\n${b('━━ DESIGN_DECISION')} · ${cy(projectSlug)} ${'━'.repeat(Math.max(0, 38 - projectSlug.length))}`);

console.log(`\n${b('SITE_ARCHITECTURE')}  ${yl(siteType)}`);
if (siteType !== 'single_page_landing') {
  console.log(`  ${d('lapas:')} ${sitePages.join(' · ')}`);
}

const styleIdLabel  = styleEntry  ? ` ${cy('[' + styleEntry.id + ']')}`  : '';
const layoutIdLabel = layoutEntry ? ` ${cy('[' + layoutEntry.id + ']')}` : '';
const motionIdLabel = motionEntry ? ` ${cy('[' + motionEntry.id + ' ' + motionEntry.intensity + ']')}` : '';

console.log(`\n${b('STYLE')}   ${gr(styleName)}${styleIdLabel} ${d(styleVariant)}`);
console.log(`  ${d('specialist:')} ${mg(specialist)}  ${d('density:')} ${styleEntry?.density || '—'}  ${d('content:')} ${styleEntry?.content_bias || '—'}  ${d('tone:')} ${tone || 'professional'}`);
console.log(`  ${d('palette:')}    ${palette.id} · ${d(palette.mood)}`);
process.stdout.write('  ');
palette.colors.forEach(c => {
  const r = parseInt(c.slice(1,3), 16), g = parseInt(c.slice(3,5), 16), bl = parseInt(c.slice(5,7), 16);
  process.stdout.write(`\x1b[48;2;${r};${g};${bl}m   \x1b[0m `);
});
console.log('');
if (brandColor) console.log(`  ${yl('⚡ brand_color override →')} ${brandColor}`);

console.log(`\n${b('LAYOUT')}  ${gr(layoutName)}${layoutIdLabel}`);
console.log(`  ${d('sekcijas:')} ${sectionCount} (${output.LAYOUT.type})  ${d('density:')} ${layoutEntry?.density || '—'}`);

console.log(`\n${b('HERO')}    ${yl(heroPattern)} · ${d(heroLayout)} · ${d(heroMedia)}`);

console.log(`\n${b('SECTIONS')} (${slots.length} sloti):`);
slots.forEach(slot => {
  const code = sections[slot.id];
  const label = slot.type.padEnd(18);
  console.log(`  ${d(slot.id.padEnd(4))} ${label} ${yl(code)}`);
});

console.log(`\n${b('MOTION')}  ${gr(motionPrimary)}${motionIdLabel}`);
const addonStr = [...motionAddons, ...(animeJs ? ['Anime.js'] : []), ...(preloader ? ['preloader'] : [])].join(' · ');
console.log(`  ${d('addons:')} ${addonStr || '—'}`);
console.log(`  ${d('ambient:')} ${motionAmbient}`);
motionEffects.forEach(e => console.log(`  ${d('·')} ${e}`));

console.log(`\n${b('COMPONENTS')}`);
Object.entries(components).forEach(([k, v]) => {
  console.log(`  ${k.padEnd(14)} ${yl(v)}`);
});

console.log(`\n${SEP}`);

// ── SAGLABĀŠANA ───────────────────────────────────────────────────────────────
if (!isDry) {
  const outDir  = path.join(WEB_DIR, slug);
  const outFile = path.join(outDir, 'design_decision.json');

  if (!fs.existsSync(outDir)) {
    console.error(`${C.red}✗ Projekta mape nav atrasta: ${outDir}${C.reset}`);
    console.error(`  Izveido mapi vai norādi --blueprint=/ceļš/uz/blueprint.json\n`);
    process.exit(1);
  }

  fs.writeFileSync(outFile, JSON.stringify(output, null, 2));
  console.log(`${gr('✓ Saglabāts:')} ${outFile}`);

  // Vēstures atjaunināšana
  history.projects.push({
    slug:         projectSlug,
    date:         new Date().toISOString(),
    style:        styleName,
    style_id:     styleEntry?.id  || null,
    layout:       layoutName,
    layout_id:    layoutEntry?.id || null,
    hero_pattern: heroPattern,
    hero_layout:  heroLayout,
    specialist,
    density:      styleEntry?.density || null,
    palette:      palette.id,
  });
  if (history.projects.length > 10) history.projects = history.projects.slice(-10);
  fs.mkdirSync(path.dirname(HISTORY_FILE), { recursive: true });
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
  console.log(`${d('Vēsture:')} ${HISTORY_FILE}`);
} else {
  console.log(`${yl('--dry:')} fails nav saglabāts`);
}

console.log('');
