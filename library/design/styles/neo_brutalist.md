# Style: Neo-Brutalist

**Apraksts:** Bold, raw, anti-smooth estētika. Melnas robežas, solid drop shadows, massive tipogrāfija. Izceļas pūlī.
**Industry Fit:** Radošās aģentūras · Gen-Z produkti · Portfolio · Tech startapi · Niche e-commerce · Zīmoli kas negrib izskatīties kā visi citi
**Specialist Base:** NEO_BRUTALIST
**Motion Tone:** snappy spring — 150ms, solid hover press effect

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: Classic Brutal Yellow

**Source inspiration:** Gumroad.com · Figma brutalist kits
**Tone:** bold · energetic · attention-grabbing · authentic

**Visual Identity:**
- Tīrs balts fons ar melnu 2px robežu uz VISIEM elementiem
- Solid drop shadows: `box-shadow: 4px 4px 0 #000`
- Accent: spilgti dzeltens (#FFD000) — highlight, hover fills, sekciju bg
- Heavy type (800w) — H1 dominē lapā

**Hero Visual Style:** H1 — Centered Statement vai H2 — Split
- Masīvs H1 (80–120px) ar tight line-height
- Badge chip: rotēts ±3deg, mono fonts, melna robeža
- CTA: accent bg + melna robeža + solid shadow → press efekts uz hover

**Colors:**
- Background: #FFFFFF
- Surface: #F5F5F5
- Accent: #FFD000
- Text: #000000
- Muted: #444444
- Border: #000000
- Shadow: 4px 4px 0 #000000

**Typography:**
- Heading: Space Grotesk, 800, -0.02em tracking
- Body: DM Sans, 400
- Labels/Mono: DM Mono, 400

**Animations:**
- Button hover: `transform: translate(4px, 4px)` + shadow removal (press efekts)
- Card hover: `transform: translate(2px, 2px)` + shadow shrink
- Scroll reveal: instant visibility vai 100ms snap (nav fade)
- Nav: solid border-bottom parādās momentāni uz scroll

**UI Characteristics:**
- Buttons: solid fill + 2px black border + 4px solid shadow
- Cards: 2px black border + 4px solid shadow, flat bg
- Ikons: filled vai bold outline — nav thin line icons
- Form inputs: 2px black border, 4px solid shadow on focus

**Notes:**

---

## Variant 2: Dark Brutal

**Source inspiration:** Dark mode brutalism · Pool.pm inspirācija
**Tone:** edgy · nighttime · high-contrast · premium-brutal

**Visual Identity:**
- Melns fons (#0A0A0A) — ne #000000, jo pārāk harsh
- Baltas robežas (2px) uz elementiem
- Accent: electric pink (#FF2D78) vai lime (#B8FF00) vai electric blue (#0055FF)
- Solid white shadows: `box-shadow: 3px 3px 0 #FFFFFF`

**Hero Visual Style:** H1 — Centered vai H4 — Editorial Type
- Milzīgs H1 ar baltu/accent tekstu
- Fons var būt solid melns vai ar smalku noise texture (5% opacity)
- Rotēts dekoratīvs elements (sticker/badge stils)

**Colors:**
- Background: #0A0A0A
- Surface: #161616
- Accent: #FF2D78 (vai #B8FF00 vai #0055FF — atkarīgs no brand)
- Text: #FFFFFF
- Muted: #888888
- Border: #FFFFFF
- Shadow: 3px 3px 0 #FFFFFF

**Typography:**
- Heading: Space Grotesk, 800, -0.02em
- Body: DM Sans, 400, #CCCCCC
- Labels: DM Mono, 400, uppercase

**Animations:**
- Button hover: translate uz shadow virzienu + shadow izzūd
- Glow pulse accent elementiem (subtle, 3s loop, 10% opacity)
- Scroll reveal: 80ms instant parādīšanās — nav smooth

**UI Characteristics:**
- Buttons: solid accent bg + 2px white border + 3px white shadow
- Cards: 2px white border + 3px white shadow
- Dark surface kartes: #161616 bg — ne black

---

## Variant 2: Brutalist Fresh

**Source inspiration:** 2026 web design tendences — "honest, direct, unapologetic"
**Tone:** spēcīga tipogrāfija · stingrs raksturs · raupjš, bet rafinēts · neon-orange CTA

**Atšķirības no Variant 1:** Ivory fons (nevis melns) · neon-oranžs (nevis dzeltens) · premium helvetica + Instrument Sans · clip-path transitions · asimetrisks offset grid

**Colors:**
- Background: #FDFAF4 — ivory/cream
- Surface: #FAFAFA
- Text: #000000
- Accent (CTA): #FF6E00
- Muted: #A3A3A3

```css
:root {
  --color-bg:      #FDFAF4;
  --color-surface: #FAFAFA;
  --color-text:    #000000;
  --color-accent:  #FF6E00;
  --color-muted:   #A3A3A3;
  --color-border:  #000000;

  /* Helvetica Now Display → Helvetica Neue / Arial Black */
  --font-display: 'Helvetica Neue', 'Arial Black', Arial, sans-serif;
  /* Instrument Sans → Google Fonts (bezmaksas) */
  --font-body:    'Instrument Sans', 'Inter', sans-serif;

  --easing-snap:   cubic-bezier(0.68, -0.55, 0.27, 1.55);
  --duration-base: 150ms;
}
```

**Clip-path section transitions:**
```css
.section--clip-reveal {
  clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
  transition: clip-path 500ms cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
.section--clip-reveal.in-view {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
.split-offset {
  display: grid;
  grid-template-columns: 3fr 2fr;
  border: 2px solid #000;
}
.split-offset__primary   { border-right: 2px solid #000; padding: 4rem; }
.split-offset__secondary { padding: 4rem; background: #FF6E00; }
```

**UI Characteristics:**
- CTA: `background: #FF6E00; color: #000; border: 2px solid #000; border-radius: 0`
- Hover: `transform: translate(-3px, -3px); box-shadow: 3px 3px 0 #000`
- Cards: asimetrisks padding, 2px solid border, nav drop shadow

**Notes:** Instrument Sans = bezmaksas Google Font. Helvetica Now Display = komercials → `Helvetica Neue` fallback. Clip-path transitions testēt mobilajā. Darbojas ja klients ir drosmiīgs — pārdot kā "differentiation strategy".

**Notes:**
