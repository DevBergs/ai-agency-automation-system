# Style: System Dashboard

**Apraksts:** AI sistēmas vai tech platformas vizuālā valoda. Lapa jūtas kā darbojoša sistēma — ne mārketings, bet instruments. Status indikatori, terminālim līdzīgi elementi, precīza tipogrāfija, funkcionāla animācija. "Redzam sistēmu darbībā" — nevis stāstām par to.
**Industry Fit:** AI Products · Developer Tools · B2B SaaS (tech-heavy) · Data Platforms · API Services · Workflow Automation · System Monitoring
**Specialist Base:** TECH_DARK (light surface variant — balta bg versija)
**Motion Tone:** subtle_functional — stagger grid, status blinking, pipeline step reveals

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI. Layout → skatīt `layouts/saas_standard.md` vai `layouts/bento_grid.md`

---

## Variant 1: Agentic System Light

**Source inspiration:** aios-system.html demo (2026-03-13) · 2026 Trend #2 Agentic AI + #11 Performance-first
**Tone:** precise · functional · trust-building
**Awwwards kategorijas:** Technology/Software/SaaS · Dashboard · Data visualization · Minimal · Single page

**Visual Identity:**
- Balts/gaiši pelēks fons (`#F8F8F8`) — ne tumšs. Kontrasts caur 1px borderi un krāsu akcentiem
- Monospace fonts kā UI elements — ne tikai kods, bet labels, status, nav logo
- Status indikatori: zaļš pulsējošs dots `animation: blink 2.4s`
- Terminal bloks: tumša kartīte ar nav/statusu un tekstu kā komandrindu
- Pipeline step states: `done` (zaļš) / `active` (zils, pulsē) / `pending` (pelēks)
- Sticky/fixed nav ar 52px height, 1px bottom border — "system bar" sajūta

**Hero Visual Style:** H5 Code Split — 2-kolonnu: kreisajā mārketinga teksts, labajā terminal/live demo
- Fons: `#0A0A0A` (tumšs hero uz gaišas lapas — "reverse" sekcija kā akcentu zona)
- H1: `clamp(2.4rem,5.5vw,5rem)`, weight 600, tracking `-.03em`, `<span class="hl">` blue (`#0066FF`)
- Labajā: terminālbloks ar `font-family: monospace`, tumšs bg `#0D0D0D`
- Hero tag: monospace chip ar status dot — "SYSTEM ONLINE"

**Colors:**
```
--bg     (page):    #F8F8F8
--s1     (surface): #FFFFFF
--s2     (alt):     #F0F0F0
--ink    (text):    #0A0A0A
--mid    (body):    #555555
--dim    (muted):   #AAAAAA
--border:           #E0E0E0
--blue   (primary): #0066FF
--green  (success): #00AA55
--amber  (warning): #F59E0B
--red    (error):   #EF4444
```

**Typography:**
- Primary: `Inter`, 300/400/500/600
- Accent/UI: `JetBrains Mono` (Google Fonts) — nav logo, status, labels, terminal, version strings
- Scale: nav = 13px mono; body = 14-15px sans; hero = `clamp(2.4rem,5.5vw,5rem)` sans
- Tracking: body 0; mono labels: `.08-.16em`; uppercase mono: `.1-.2em`

**Specialist CSS override:**
```css
--color-bg:       #F8F8F8;
--color-surface:  #FFFFFF;
--color-text:     #0A0A0A;
--color-accent:   #0066FF;
--color-success:  #00AA55;
--color-muted:    #555555;
--color-border:   #E0E0E0;
--font-heading:   'Inter', system-ui, sans-serif;
--font-body:      'Inter', system-ui, sans-serif;
--font-mono:      'JetBrains Mono', monospace;
--radius-sm:      0px;
--radius-md:      0px;
--radius-lg:      0px;  /* nav radius — sharp edges */
--easing:         ease;
--duration:       350ms;
```

**Terminal block pattern (verbatim):**
```html
<div class="terminal">
  <div class="term-bar">
    <div class="term-dot" style="background:#FF5F57"></div>
    <div class="term-dot" style="background:#FEBC2E"></div>
    <div class="term-dot" style="background:#28C840"></div>
    <span class="term-title">project · pipeline · live</span>
  </div>
  <div class="term-body">
    <div class="term-line"><span class="term-prompt">$</span><span>aios run --project slug</span></div>
    <div class="term-line"><span class="term-ok">✓ F1</span><span> Konversijas stratēģija</span></div>
    <div class="term-line"><span class="term-warn">⟳ F5</span><span> Design Intelligence</span></div>
    <div class="term-line"><span class="term-cursor"></span></div>
  </div>
</div>
```
```css
.terminal { background: #0D0D0D; border: 1px solid rgba(255,255,255,.08); font-family: var(--font-mono); font-size: 12px; }
.term-bar  { background: #1A1A1A; padding: 10px 16px; display:flex; align-items:center; gap:8px; border-bottom: 1px solid rgba(255,255,255,.06); }
.term-dot  { width: 10px; height: 10px; border-radius: 50%; }
.term-body { padding: 20px; line-height: 2; color: rgba(248,248,248,.55); }
.term-prompt { color: #00AA55; margin-right: 8px; }
.term-ok     { color: #00AA55; margin-right: 4px; }
.term-warn   { color: #F59E0B; margin-right: 4px; }
.term-cursor { display:inline-block; width:8px; height:14px; background:#00AA55; animation: blink .9s step-end infinite; }
.term-title  { font-size: 10px; color: rgba(255,255,255,.3); margin-left: 8px; }
```

**Status dot (pulsējošs green):**
```css
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: #00AA55; animation: blink 2.4s ease-in-out infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
```

**Pipeline step states:**
```css
.pipe-step         { border: 1px solid #E0E0E0; border-right: none; padding: 20px 18px; }
.pipe-step:last-child { border-right: 1px solid #E0E0E0; }
.pipe-step.done    { background: #F0FFF7; border-color: rgba(0,170,85,.2); }
.pipe-step.active  { background: #EFF6FF; border-color: rgba(0,102,255,.2); }
.pipe-step.pending { opacity: .5; }
/* Arrow connector: ::after border-based chevron — ne teksta → */
.pipe-step::after {
  content:''; position:absolute; right:-6px; top:50%; transform:translateY(-50%);
  width:11px; height:11px;
  border-top:1px solid var(--step-border-color);
  border-right:1px solid var(--step-border-color);
  rotate:45deg; background: inherit;
}
```

**Nav "system bar" pattern:**
```html
<nav style="height:52px; background:var(--s1); border-bottom:1px solid var(--border); padding:0 48px; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:100;">
  <div style="display:flex;align-items:center;gap:32px">
    <span style="font-family:var(--font-mono); font-size:13px; font-weight:700">AI<span style="color:#0066FF">OS</span></span>
    <span style="font-family:var(--font-mono); font-size:10px; color:#00AA55; display:flex; align-items:center; gap:6px">
      <span class="status-dot"></span>SYSTEM ONLINE
    </span>
    <span style="font-family:var(--font-mono); font-size:9px; color:#AAAAAA">v4.0.0 · 11 agents</span>
  </div>
  <a href="#cta" style="font-family:var(--font-mono); font-size:11px; font-weight:600; background:#0A0A0A; color:#F8F8F8; padding:8px 20px; text-decoration:none">init project →</a>
</nav>
```

**Agent/feature card grid pattern:**
```css
/* Vienmēr 1px gap grid — ne margins, ne border-radius */
.agent-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; background: #E0E0E0; border: 1px solid #E0E0E0; }
.agent-card { background: #FFFFFF; padding: 24px; }
.agent-card:hover { background: #F8F8F8; }
```

**Animations:**
- Grid stagger: `opacity:0; translateY(8px)` → in, `55-70ms` delay per card
- Status dot: `blink 2.4s ease-in-out infinite`
- Terminal cursor: `blink .9s step-end infinite`
- Pipeline active step subtle pulse (optional): `box-shadow: 0 0 0 2px rgba(0,102,255,.2)`
- Nav: sticky (ne fixed) — "system bar" sajūta

**UI Characteristics:**
- Buttons: sharp (0px radius), `font-family: monospace`, uppercase/lowercase tracking
- CTA section: dark `#0A0A0A` bg ar terminal-style email input (no border-radius)
- Cards: 0px radius, 1px border, hover changes bg — ne shadow
- Dividers: 1px solid `#E0E0E0` — ne hr, ne ne
- Color coding: green=success, blue=info/primary, amber=running/warning, red=error

---

## Variant 2: Grid Atelier

**Source inspiration:** 2026 web design tendences — "design for design agencies", premium tektonika
**Tone:** sistemātisks · meta · "design tool" estētika · premium · "UI as artifact"

**Atšķirības no Variant 1:** Nē monospace — Inter + Satoshi Mono (tikai meta labels) · oranži-zils akcentu pāris (nav zaļš/zils) · UI "inspect highlight" hover efekts · nav pipeline/status — ir grid ar marķētām sekcijām · paredzēts dizaina aģentūrām, nevis AI produktiem

**Visual Identity:**
- Gaišs, strukturēts grid fons (subtils 1px grid vai ruled pattern)
- Oranžs + zils akcentu pāris — ierēdnisks un enerģisks vienlaicīgi
- Sekciju marķēšana: `Header`, `Meta`, `Work`, `Journal` — kā indesign layout
- Hover states: "design inspect" efekts — 1px zils outline, kā highlight rīks

**Colors:**
- Background: #FFFFFF
- Surface: #F7F9FA
- Text: #191919
- Accent orange: #FF7B00
- Accent blue: #0047FF
- Muted: #8A8A8A

```css
:root {
  --color-bg:       #FFFFFF;
  --color-surface:  #F7F9FA;
  --color-text:     #191919;
  --color-accent-1: #FF7B00;  /* orange */
  --color-accent-2: #0047FF;  /* blue */
  --color-muted:    #8A8A8A;
  --color-border:   #E8E8E8;

  --font-body:    'Inter', sans-serif;                      /* Google Fonts */
  --font-mono:    'Satoshi Mono', 'JetBrains Mono', monospace; /* meta labels */

  --easing-base:  cubic-bezier(0.4, 0, 0.2, 1);
  --duration-base: 200ms;
}
```

**Grid marķēšana (sekciju nosaukumi):**
```css
.section-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-muted);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
  margin-bottom: 2rem;
}
```

**UI Blink Highlight (hover "inspect" efekts):**
```css
@keyframes blinkHighlight {
  0%, 100% { outline-color: transparent; box-shadow: none; }
  25%, 75%  { outline-color: #0047FF; box-shadow: 0 0 0 3px rgba(0,71,255,0.12); }
}
.card--atelier:hover {
  animation: blinkHighlight 600ms ease-out forwards;
  outline: 1px solid #0047FF;
}
```

**Grid layout:**
```css
.atelier-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1px;
  background: #E8E8E8;
  border: 1px solid #E8E8E8;
}
.atelier-cell { background: #FFFFFF; padding: 2rem; }
.atelier-cell:hover { background: #F7F9FA; }
.atelier-cell--wide  { grid-column: span 8; }
.atelier-cell--narrow { grid-column: span 4; }
```

**Notes:** Inter + JetBrains Mono abi Google Fonts. Satoshi Mono komercials (Fontshare) → JetBrains Mono fallback. `blinkHighlight` animācija — nav looping, tikai uz hover. Stils darbojas DI aģentūrām kas vēlas "meta" sajūtu — lapa izskatās kā pati sava dokumentācija.

**Izmantot ar:** `saas_standard` · `bento_grid`
**Kad izvēlēties:** Klients ir tech/AI produkts, developer tools, B2B sistēma. Auditorija saprot kodu. Produkts IR sistēma (ne par sistēmu — tā ir sistēma). Tone: precision > emotion.
**Salīdzinājums ar dark_tech.md:** dark_tech = tumšs hero, izstrādātāja CLI tonis. system_dashboard = balts, "live system" tonis, status indikatori, pipeline. Fundamentāli atšķirīga vizuālā valoda.
**Notes:** JetBrains Mono un Inter → abi Google Fonts. 0px radius ir NEATŅEMAMS šī stila elements — ja klients grib "rounded", izmanto minimal_saas vai playful. Nav foto nepieciešams.
