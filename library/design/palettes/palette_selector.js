#!/usr/bin/env node
/**
 * palette_selector.js — Paletes izvēle pēc dizaina virziena
 *
 * Lietošana:
 *   node library/design/palettes/palette_selector.js [virziens] [opcijas]
 *
 * Virzieni:
 *   PREMIUM | EDITORIAL | CONVERSION | ORGANIC | LUXURY
 *   CORPORATE | PLAYFUL | TECH_DARK | SWISS_GRID
 *
 * Opcijas:
 *   --top=3        Cik labākās paletes parādīt (noklusējums: 3)
 *   --mood=dark    Filtrēt pēc mood atslēgvārda
 *   --css          Ģenerēt CSS :root izvadi
 *   --out=file.css Saglabāt CSS failā
 *
 * Piemēri:
 *   node palette_selector.js TECH_DARK
 *   node palette_selector.js ORGANIC --top=5
 *   node palette_selector.js LUXURY --css --out=./public/style-palette.css
 *   node palette_selector.js PLAYFUL --mood=sunset
 */

const fs   = require('fs');
const path = require('path');

const DB   = JSON.parse(fs.readFileSync(path.join(__dirname, 'palettes.json'), 'utf-8'));
const args = process.argv.slice(2);

const direction = (args.find(a => !a.startsWith('--')) || '').toUpperCase();
const topN      = parseInt(args.find(a => a.startsWith('--top='))?.split('=')[1] || '3');
const moodFilter = args.find(a => a.startsWith('--mood='))?.split('=')[1]?.toLowerCase();
const doCss     = args.includes('--css') || args.some(a => a.startsWith('--out='));
const outFile   = args.find(a => a.startsWith('--out='))?.split('=')[1];

// ── Paletes nolasīšana ─────────────────────────────────────────────────────

function getAllPalettes() {
  const all = [];
  for (const [section, data] of Object.entries(DB.sections)) {
    data.palettes.forEach(p => all.push({ ...p, section, sectionLabel: data.label, sectionMood: data.mood }));
  }
  return all;
}

function getPalettesForDirection(dir) {
  const map      = DB.direction_map[dir];
  if (!map) return getAllPalettes();

  const all = getAllPalettes();
  // Prioritāte: sekcijas kas atbilst direction_map — kārtot pēc likes
  const primary   = all.filter(p => map.includes(p.section)).sort((a,b) => b.likes - a.likes);
  const secondary = all.filter(p => !map.includes(p.section)).sort((a,b) => b.likes - a.likes);
  return [...primary, ...secondary];
}

// ── Krāsu lomu noteikšana ─────────────────────────────────────────────────
// Palete: [surface, secondary, primary, deep] — colorhunt kārtība

function assignRoles(colors) {
  return {
    surface:   colors[0],  // Gaiša fona krāsa
    secondary: colors[1],  // Sekundārā, papildinošā
    primary:   colors[2],  // Galvenā UI krāsa
    deep:      colors[3],  // Tumšākā, kontrasta
  };
}

// Hex uz relatīvo spilgtumu (0–1)
function luminance(hex) {
  const r = parseInt(hex.slice(1,3),16)/255;
  const g = parseInt(hex.slice(3,5),16)/255;
  const b = parseInt(hex.slice(5,7),16)/255;
  return 0.2126*r + 0.7152*g + 0.0722*b;
}

// ── CSS ģenerēšana ────────────────────────────────────────────────────────

function genCss(palette, direction) {
  const r = assignRoles(palette.colors);
  const lum = luminance(r.surface);
  const isDark = lum < 0.3;

  return `/* Palette: ${palette.id} · ${palette.mood} · ${palette.sectionLabel} · ${palette.likes} likes */
/* Direction: ${direction} */
:root {
  /* ── Palete ── */
  --color-surface:   ${r.surface};
  --color-secondary: ${r.secondary};
  --color-primary:   ${r.primary};
  --color-deep:      ${r.deep};

  /* ── Semantiskās ── */
  --color-bg:        ${r.surface};
  --color-text:      ${isDark ? r.surface : r.deep};
  --color-accent:    ${r.primary};
  --color-muted:     ${r.secondary};
  --color-border:    ${r.secondary}33;

  /* ── Fons ── */
  --color-surface-2: ${r.secondary}22;
  --color-surface-3: ${r.primary}11;

  /* ── Buttons ── */
  --btn-bg:          ${r.primary};
  --btn-text:        ${luminance(r.primary) > 0.4 ? r.deep : '#ffffff'};
  --btn-bg-hover:    ${r.deep};

  /* ── Karte ── */
  --card-bg:         ${r.surface};
  --card-border:     ${r.secondary}44;
  --card-shadow:     0 4px 20px ${r.deep}18;
}`;
}

// ── Vizualizācija terminālī ───────────────────────────────────────────────

const ANSI_RESET  = '\x1b[0m';
const ANSI_BOLD   = '\x1b[1m';
const ANSI_MUTED  = '\x1b[2m';
const ANSI_CYAN   = '\x1b[36m';
const ANSI_YELLOW = '\x1b[33m';
const ANSI_GREEN  = '\x1b[32m';

function colorBlock(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `\x1b[48;2;${r};${g};${b}m   ${ANSI_RESET}`;
}

function printPalette(p, idx) {
  const roles  = ['surface','2nd','primary','deep'];
  const blocks = p.colors.map(c => colorBlock(c)).join('');
  const hexes  = p.colors.join('  ');
  console.log(`\n  ${ANSI_BOLD}[${idx}] ${p.id}${ANSI_RESET}  ${blocks}  ${ANSI_MUTED}${p.sectionLabel} · ${p.likes} ♥ · ${p.mood}${ANSI_RESET}`);
  console.log(`       ${ANSI_MUTED}${hexes}${ANSI_RESET}`);
  console.log(`       ${ANSI_MUTED}${roles.map((r,i) => `${r}: ${p.colors[i]}`).join('  ·  ')}${ANSI_RESET}`);
}

// ── Galvenā izpilde ───────────────────────────────────────────────────────

if (!direction || !DB.direction_map[direction]) {
  console.log(`\n${ANSI_BOLD}palette_selector.js${ANSI_RESET} — Izvēlies dizaina virzienu\n`);
  console.log(`${ANSI_CYAN}Pieejamie virzieni:${ANSI_RESET}`);
  Object.entries(DB.direction_map).forEach(([dir, sections]) => {
    console.log(`  ${ANSI_BOLD}${dir.padEnd(12)}${ANSI_RESET} ${ANSI_MUTED}← ${sections.join(', ')} sekcijas${ANSI_RESET}`);
  });
  console.log(`\n${ANSI_CYAN}Piemērs:${ANSI_RESET} node palette_selector.js TECH_DARK --top=3 --css\n`);
  process.exit(0);
}

let palettes = getPalettesForDirection(direction);

if (moodFilter) {
  palettes = palettes.filter(p =>
    p.mood.toLowerCase().includes(moodFilter) ||
    p.sectionMood?.toLowerCase().includes(moodFilter)
  );
}

const selected = palettes.slice(0, topN);
const dirSections = DB.direction_map[direction];

console.log(`\n${ANSI_BOLD}🎨 Paletes virzienim: ${direction}${ANSI_RESET}`);
console.log(`${ANSI_MUTED}Sekcijas: ${dirSections.join(', ')} · Top ${topN} pēc likes${ANSI_RESET}`);
if (moodFilter) console.log(`${ANSI_MUTED}Mood filtrs: "${moodFilter}"${ANSI_RESET}`);
console.log('─'.repeat(56));

selected.forEach((p, i) => printPalette(p, i + 1));

console.log('\n─'.repeat(56));
console.log(`${ANSI_MUTED}Izvēlies [1–${selected.length}] un norādi F5 izpildē.${ANSI_RESET}`);

if (doCss) {
  console.log(`\n${ANSI_CYAN}CSS (top palette: ${selected[0].id}):${ANSI_RESET}\n`);
  const css = genCss(selected[0], direction);
  console.log(css);

  if (outFile) {
    fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
    fs.writeFileSync(outFile, css);
    console.log(`\n${ANSI_GREEN}✓ Saglabāts: ${outFile}${ANSI_RESET}`);
  }
}

// Saglabā izvēlēto paleti JSON formātā ērtai turpmākai lietošanai
const resultFile = path.join(__dirname, '.last-selection.json');
fs.writeFileSync(resultFile, JSON.stringify({
  direction,
  selected: selected.map(p => ({ id: p.id, colors: p.colors, mood: p.mood, section: p.section, likes: p.likes }))
}, null, 2));
