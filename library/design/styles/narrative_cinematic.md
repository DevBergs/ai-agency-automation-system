# Style: Narrative Cinematic

**Apraksts:** Stāsts kā vizuāls ceļojums. Lapa ir chapter-based naratīvs — ne sekcijas, bet nodaļas ar skaidru dramaturģiju: problēma → pagrieziens → sistēma → rezultāts. Kinemātisks tumšais tonis ar sarkanu akcentu un zelta metrikas elementiem.
**Industry Fit:** Agencies · AI/Tech Storytelling · Ambitious SaaS · Personal Brands · Consulting · Course/Education Platforms
**Specialist Base:** EDITORIAL (dark variant override — skatīt tokens)
**Motion Tone:** dramatic_editorial — chapter stagger, pain list slide-in, pipeline reveal

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI. Layout → skatīt `layouts/chapter_narrative.md`

---

## Variant 1: Dark Chapter Scroll

**Source inspiration:** aios-narrative.html demo (2026-03-13) · 2026 Trend #7 Visual Narrative Storytelling
**Tone:** cinematic · intense · deliberate

**Visual Identity:**
- Melns/tumši pelēks fons — katrai nodaļai nedaudz atšķirīga fona pakāpe (`#08090A` → `#111214` → `#1C1E22`)
- Chapter labels: sarkana uzsvērtā josla (`color: var(--red)`) ar `::before` horizontal line
- Liels "background number" elements (`font-size: 10rem; opacity: .05`) — papīra gabarīts
- Horizontāla pipeline vizualizācija (F2 Alternating adapts šim stilam)
- Nav chapter tracking: nav josla rāda aktīvo nodaļu (JS scroll listener)

**Hero Visual Style:** H4 Editorial — pilnekrāns, teksts apakšā, parallax grid fons
- Fons: `#08090A` ar `background-image: linear-gradient(grid-lines)` (25px grid)
- Radial glow: `radial-gradient(ellipse 70% 65% at 72% 28%, rgba(197,55,42,.06) 0%, transparent 70%)`
- H1: `clamp(3.8rem,9vw,9rem)`, `line-height:.98`, DM Serif Display
- `<em>` italic — gold krāsā `#C09B5A`
- Scroll hint: vertikāla līnija animācija + "Ritini" teksts

**Colors:**
```
--black  (page bg):    #08090A
--deep   (section bg): #111214
--mid    (alt section): #1C1E22
--cream  (text):       #E8E2D9
--muted  (body text):  rgba(232,226,217,.45)
--dim    (borders):    rgba(232,226,217,.12)
--red    (accent):     #C5372A
--gold   (secondary):  #C09B5A
```

**Typography:**
- Display/Headings: `DM Serif Display` (Google Fonts), regular + italic
- Body: `DM Sans`, 300/400/500
- Chapter labels: Inter/DM Sans, 10px, weight 500, tracking 0.28em, uppercase
- Subheadings: DM Serif Display, `clamp(2rem,3.8vw,3.2rem)`

**Specialist CSS override:**
```css
--color-bg:       #08090A;
--color-surface:  #111214;
--color-text:     #E8E2D9;
--color-accent:   #C5372A;
--color-accent-2: #C09B5A;
--color-muted:    rgba(232,226,217,.45);
--color-border:   rgba(232,226,217,.12);
--font-heading:   'DM Serif Display', Georgia, serif;
--font-body:      'DM Sans', system-ui, sans-serif;
--radius-sm:      2px;
--radius-md:      3px;
--radius-lg:      4px;  /* gandrīz nav radius — strikts stils */
--easing:         cubic-bezier(0.25, 0.46, 0.45, 0.94);
--duration:       700ms;
```

**Chapter label pattern (verbatim):**
```html
<div class="ch-label">Nodaļas nosaukums</div>
```
```css
.ch-label {
  font-size: 10px; font-weight: 500;
  letter-spacing: .28em; text-transform: uppercase;
  color: #C5372A;
  display: flex; align-items: center; gap: 14px;
}
.ch-label::before {
  content: ''; display: block; width: 28px; height: 1px;
  background: #C5372A;
}
```

**Background number pattern:**
```css
.ch-bg-num {
  font-family: 'DM Serif Display', serif;
  font-size: 10rem; line-height: .8;
  color: rgba(232,226,217,.05);
  user-select: none; pointer-events: none;
}
```

**Pain list pattern (problem chapter):**
```html
<li class="pain-item">
  <div class="pain-icon">✕</div>  <!-- 30px circle, red tinted -->
  <div>
    <div class="pain-title">Problem title</div>
    <div class="pain-sub">Explanation text</div>
  </div>
</li>
```
- Reveal: `opacity:0; translateX(18px)` → in, stagger 90ms

**Pipeline visualization (horizontal, process chapter):**
```html
<div class="pipeline">
  <div class="pipe-ph">
    <div class="pipe-fn">F1</div>  <!-- gold color -->
    <div class="pipe-name">Phase name</div>
    <div class="pipe-detail">Short desc</div>
  </div>
  <!-- connector: pipe-ph::after { content:'→'; } -->
</div>
```
```css
.pipeline { display: flex; gap: 0; overflow-x: auto; }
.pipe-ph { flex: 1; min-width: 130px; padding: 26px 22px; border: 1px solid rgba(232,226,217,.12); border-right: none; }
.pipe-ph:last-child { border-right: 1px solid rgba(232,226,217,.12); }
.pipe-ph::after { content: '→'; position: absolute; right: -13px; top: 50%; color: rgba(232,226,217,.12); }
```
- Reveal: stagger 55ms per phase (left to right)

**Metrics 2×2 grid:**
```css
.metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(232,226,217,.12); border: 1px solid rgba(232,226,217,.12); }
.metric  { background: #08090A; padding: 32px; }
/* Metric value: DM Serif Display, 3.2rem */
/* Reveal: scale(.95) → scale(1), opacity 0→1, stagger 70ms */
```

**Nav chapter tracking:**
```js
// Nav rāda aktīvo nodaļu nosaukumu
const sects = [{ id: 'sect-prologue', name: 'Prologs' }, ...];
window.addEventListener('scroll', () => {
  for (let i = sects.length-1; i >= 0; i--) {
    const el = document.getElementById(sects[i].id);
    if (el && el.getBoundingClientRect().top <= 80) {
      document.getElementById('chDisp').textContent = sects[i].name;
      break;
    }
  }
});
```

**Animations:**
- Page entry: nav `opacity:0` → `opacity:1` (no transform, nav elements subtly fade)
- Chapter sections: `translateY(32px)` → none, 700ms ease, threshold 0.1
- Pain items: stagger slide-in from right (`translateX(18px)`)
- Pipeline phases: stagger slide-up from bottom
- Metrics: stagger scale-in

**UI Characteristics:**
- Buttons: sharp (2-3px radius), filled red (`#C5372A`) primary; outline ghost secondary
- Nav: transparent → semi-transparent + backdrop-blur on scroll; chapter name center
- Section borders: `1px solid rgba(232,226,217,.12)` — zema kontrasta atdalītāji
- No decorative images needed — tipografia + krāsu kontrasts

**Izmantot ar:** `chapter_narrative` layout (obligāts — cits layout iznīcina naratīva efektu)
**Kad izvēlēties:** Projektam ir stāsts ko stāstīt. Auditorija: biznesa, tehnoloģiju, izglītības. Klients grib izceļoties no tipiska "features grid + CTA" lapas.
**Notes:** DM Serif Display → Google Fonts. Nav foto nepieciešams — tipogrāfija IR vizuāls. Sarkans akcents = aizliegts pārrakstīt ar brand_color ja brand krāsa ir silta/oranža — būs vizuāls konflikts.
