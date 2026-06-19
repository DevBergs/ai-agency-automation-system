# Style: Bold Wellness

**Apraksts:** Drosmīgs, fizisks, intensīvs. Wellness/supplement zīmols kas nejūtas "maigs" — tas jūtas kā spēks. Liels display fonts, spilgts akcents, minimāli elementi ar maksimālu ietekmi. Produkts IR stāsts.
**Industry Fit:** Supplements · Functional Drinks · Sports Nutrition · Wellness Brands · Health Tech · Nootropics
**Specialist Base:** CONVERSION (ar PREMIUM intensitāti)
**Motion Tone:** dramatic_editorial + scroll_storytelling — scroll-scale zoom, blur-fade-up, preloader

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: SOM Power

**Source inspiration:** drink.som
**Tech stack:** Next.js + Tailwind CSS
**Tone:** bold · clinical · premium · physical

**Visual Identity:**
- Melns/tumši fons + krēmbalts teksts — smagums un tīrība vienlaicīgi
- Spilgts oranžsarkans akcents — enerģija, intensitāte, CTA
- Druk Heavy display fonts — masīvs, kompresēts, fizisks
- ABCDiatype mono body — clinical, precīzs, zinātniski
- Produkta foto = hero elements, liels, centrā vai pilnekrāns
- Minimāls nav — logotips + 1-2 saites + CTA poga

**Hero Visual Style:** Scroll Parallax Hero (h-[160vh])
- Pilnekrāns produkta foto ar parallax tekstu
- H1: Druk Heavy, 80–120px, white, centrā
- Teksts scrollo lēnāk par fonu (parallax 0.4x ātrums)
- Preloaders pirms hero redzēšanas

**Colors:**
- Background: #0E0F11
- Surface: #1A1B1E
- Text: #FFFFFF
- Accent: #FF3A1F (orange-red — spēks, enerģija)
- Accent Light: #FFE6DC (soft cream — kontrasts uz melna)
- Muted: rgba(255,255,255,0.5)
- Border: rgba(255,255,255,0.12)

```css
:root {
  --color-bg:           #0E0F11;
  --color-surface:      #1A1B1E;
  --color-text:         #FFFFFF;
  --color-accent:       #FF3A1F;
  --color-accent-light: #FFE6DC;
  --color-muted:        rgba(255,255,255,0.5);
  --color-border:       rgba(255,255,255,0.12);

  --font-display: 'Druk', 'DrukWide', 'Impact', sans-serif; /* condensed heavy */
  --font-body:    'ABCDiatype', 'ABCDiatypeMono', 'JetBrains Mono', monospace;

  --easing-power:    cubic-bezier(0.19, 1, 0.22, 1);
  --duration-base:   500ms;
  --duration-slow:   900ms;
}
```

**Typography:**
- Display/H1: Druk Heavy vai DrukWide-Heavy, 80–140px, tracking -0.02em
- H2–H3: Druk vai DrukWide, 40–64px
- Body: ABCDiatype-Regular vai ABCDiatypeMono, 15–16px, line-height 1.6
- Labels/Tags: uppercase, tracking 0.15em, 11–12px, muted opacity

**Animations:**
- Preloader: digit slot machine (0-9) + clip-path progress bar + sequential logo elements → skatīt preloader_patterns.md
- Hero scroll parallax: teksts scrollo 0.4x ātrumā par viewport
- Sticky scroll section: `scale(0.08)→1` produkta kaste expand uz scroll (h-[220vh] sticky)
- Blur-fade-up: `opacity:0; filter:blur(4px); transform:translateY(30px)` → `opacity:1; blur(0); translateY(0)`
- Word stagger: `.anim-word` katrs vārds `overflow:hidden` konteinerā, slide-up 0.6s

**UI Characteristics:**
- Buttons: filled accent (#FF3A1F), bold uppercase text, no border-radius vai 2px max
- Product section: sticky scroll + scale zoom — produkts "atveras" kamēr lieto scrollo
- Faktų/benefits sekcija: liels skaits + apraksts, 2-kolonnu grid
- Nav: minimal — logo kreisajā + 1-2 links + CTA labajā, no hamburger
- Zero decorative elements — tikai teksts + produkts + whitespace

**Notes:** Druk fontu ģimene ir komerciāla (Commercial Type) — projektos izmantot Bebas Neue (free) vai Impact kā fallback. ABCDiatype = komerciāla, fallback: JetBrains Mono vai Space Mono. Scroll-scale sticky section — skatīt scroll_storytelling.md layout.

---

## Variant 3: SOM Light (Performance White)

**Source inspiration:** drinksom.eu (EU versija)
**Tech stack:** Next.js + Vercel + GSAP + WebGL + Lenis (smooth scroll)
**Tone:** bold · physical · clean · promotional — tāds pats spēks kā Variant 1, bet gaišā vidē

**Visual Identity:**
- Balts fons (#FFFFFF) + melns teksts — tīrs, moderns, premium
- Oranžsarkans akcents — enerģija paliek, bet tīrākā kontekstā
- Druk Heavy display fonts — masīvs (tāpat kā Variant 1)
- ABCDiatype body — tīrs, precīzs
- Tekstūra: Grain overlay (subtle noise) uz balta fona — novērš sterilu sajūtu
- Produkta foto = hero elements, centrā vai fullbleed

**Atšķirība no Variant 1:** Variant 1 = tumšs/dramatisks. Variant 3 = gaišs/moderns — pircēja uzticamībai + premium āra reklāmās.
**Atšķirība no Variant 2 (Clinical White):** Variant 2 = zinātnisks/akadēmisks. Variant 3 = bold/fizisks — nav sertifikātu tabulas, bet ir dramatic motion.

**Colors:**
- Background: #FFFFFF
- Surface: #F4F4F2
- Text: #0A0A0A
- Accent: #FF3A1F (tāds pats kā Variant 1 — zīmola konsekvence)
- Accent Light: #FFE6DC
- Muted: rgba(10,10,10,0.45)
- Border: rgba(10,10,10,0.10)

```css
:root {
  --color-bg:           #FFFFFF;
  --color-surface:      #F4F4F2;
  --color-text:         #0A0A0A;
  --color-accent:       #FF3A1F;
  --color-accent-light: #FFE6DC;
  --color-muted:        rgba(10,10,10,0.45);
  --color-border:       rgba(10,10,10,0.10);

  --font-display: 'Druk', 'DrukWide', 'Impact', sans-serif;
  --font-body:    'ABCDiatype', 'JetBrains Mono', monospace;

  --easing-power:  cubic-bezier(0.19, 1, 0.22, 1);
  --duration-base: 500ms;
  --duration-slow: 900ms;
}
```

**Typography:** Identiska Variant 1 — Druk Heavy H1 80–140px, ABCDiatype body 15–16px.

**Animations (papildu pie Variant 1 bāzes):**
- KT7: Alphabet Cycle teksta reveals — heading burtu efekts
- Mouse 3D Tilt: produkta foto seko pelei (rotateX/Y, max 10°)
- Gallery Scroll-Jack Zoom: foto galerija → centra foto zoom uz fullscreen → nākamā sekcija
- Scroll Progress Bar: plāna #FF3A1F josla lapas augšā
- Lenis smooth scroll (bibliotēka) — "floaty" scroll sajūta (ja pieejams)
- Grain overlay: `position:fixed; background-image:url(noise.png); opacity:0.04; pointer-events:none;`

**UI Characteristics:**
- Tāpat kā Variant 1: minimal nav, bold buttons, produkts hero
- Atšķirība: kartes un sekciju apmales `rgba(10,10,10,0.08)` vietā melnas
- Photo gallery sekcija ar grid zoom efektu (skatīt dramatic_editorial.md Gallery Zoom)
- Status/progress bar lapas augšā (skatīt micro_interactions.md #12)

**Notes:** Grain overlay → var ģenerēt ar SVG `<feTurbulence>` (bez ārēja faila). Lenis smooth scroll = pieejams kā npm pakotne — vanilla JS alternatīva: CSS `scroll-behavior: smooth` + `overscroll-behavior: none`.

---

## Variant 2: Clinical White

**Source inspiration:** AG1 (drinkag1.com) · Momentous · Thesis
**Tone:** scientific · clean · credibility · medical

**Visual Identity:**
- Balts fons — laboratory, clinical, tīrs
- Melns primārais teksts, zaļš vai zils akcents (nature-derived vai focus)
- Tīrs sans-serif (Helvetica Now, Inter, Neue Haas Grotesk)
- Sertifikātu/lab-tested badge elementi
- Smalki grids/tabulas ar ingredient breakdown

**Colors:**
- Background: #FFFFFF
- Surface: #F8F8F6
- Text: #0A0A0A
- Accent: #2D6A4F (forest green) vai #1A56DB (clinical blue)
- Muted: #6B7280
- Border: #E5E7EB

**Typography:**
- Heading: Neue Haas Grotesk vai Helvetica Now, 700, tight tracking
- Body: Inter vai DM Sans, 400, 16px, generous line-height 1.7
- Stats/Numbers: tabular-nums, large scale (60–80px), bold

**Animations:**
- Count-up animācija uz metriskajām vērtībām (scroll trigger)
- Subtle fade-in sections (opacity:0→1, translateY(16px)→0, 400ms)
- Nav parallax, nav dramatic effects — uzticamība > teatralitāte

**UI Characteristics:**
- Ingredient/formula table: tīrs, horizontal lines, monospace numbers
- Trust badges: FDA, third-party tested, certifications grid
- CTA: filled (accent color), rounded-sm, subscription upsell

**Notes:** Šis variants ir CONVERSION fokusēts — metrics, credibility, clear purchase path. Pretstatā Variant 1 (brand/storytelling).
