# Style: Organic Brand

**Apraksts:** Silts, humāns, amatniecisks. Dizains kas jūtas roku darināts, ne rūpniecisks. Stāsts pār funkcijām. Savienojums pār konversiju.
**Industry Fit:** Food · Restaurant · Wellness · Sustainability · Local Business · Artisan · Farm-to-Table
**Specialist Base:** ORGANIC
**Motion Tone:** dramatic_editorial — lēns, organics, foto zoom un fade

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: Kinfolk Warmth

**Source inspiration:** Aesop.com · Kinfolk.com · Oatly.com
**Tone:** slow · intentional · human

**Visual Identity:**
- Silts krēma fons — nekas nav asas baltums
- Dzīvesveida fotogrāfija (cilvēki, produkts lietošanā, daba)
- Serif italic kā galvenais fontu stils — "roku rakstīts" sajūta
- CTA ir minimāla (border-only, rounded-sm) — "invitation" nevis "push"

**Hero Visual Style:** H3 — Fullbleed Photo Hero (dzīvesveida foto)
- Silts krēma vai foto background
- H1: Cormorant Garamond, italic, 56px, centrēts
- Tagline: DM Sans, 16px, letter-spacing 0.05em
- CTA: minimāla poga (border-only)

**Colors:**
- Background: #F7F3EE
- Surface: #EDE8DF
- Text: #2C2416
- Muted: #8C7B6B
- Accent: #5C7A3E (forest green)
- Warm Accent: #C17B3A (terracotta)
- Border: #D4CABF

**Typography:**
- Heading: Cormorant Garamond, italic 400 vai regular 600
- Body: DM Sans, 400
- Caption: DM Sans, uppercase, tracking 0.1em

**Animations:**
- Lēna, organiska: 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94)
- Photo hover: scale 1.03, 800ms
- Scroll reveal: fade + translateY(24px), 600ms
- Nav scroll: smalka ēna parādās

**UI Characteristics:**
- Buttons: border-only (1px accent color), rounded-sm (4px)
- Cards: bez ēnas — tikai fons un teksts, organiska sajūta
- Nav: serif logo, lowercase saites, nav CTA poga

**Notes:**

---

## Variant 2: Patagonia Purpose

**Source inspiration:** Patagonia.com · Reformation · Allbirds
**Tone:** mission-driven · environmental · honest

**Visual Identity:**
- Spēcīga ainava/darbību foto (pilna platuma, 80vh)
- Treknraksts sans-serif H1 pār foto — "The mountains are calling"
- Misijas paziņojums ZEMĀK par foto (ne uz tā)
- Divkāršs CTA: [Shop] + [Our Mission] — skaidri atšķirīgs mērķis

**Hero Visual Style:** H3 — Fullbleed Photo Hero (dramātiska ainava)
- Dramātiska ainava/darbību fotogrāfija
- Bold sans-serif H1 uz foto (balts teksts)
- Misijas teksts zem foto sekcijā (ne overlay)

**Colors:**
- Background: #FFFFFF
- Surface: #F0EDE8
- Text: #1A1A18
- Primary: #2D5016 (deep forest green)
- Accent: #E8621A (action orange)
- Muted: #706B63
- Border: #DDD8D0

**Typography:**
- Heading: Playfair Display, 700 (treknraksts ietekmes dēļ)
- Body: Source Sans Pro / DM Sans, 400
- Mission text: 24px+, centrēts, generous line-height 1.7

**Animations:**
- Hero foto parallax (smalks, 0.3x speed)
- Metrics: count-up on scroll
- Product hover: image zoom 1.05, 600ms
- Scroll reveal: fade + translateY(20px), 500ms

**UI Characteristics:**
- Buttons: filled (green primary) + outlined (secondary)
- Cards: produkta grid ar sustainability etiķetēm
- Nav: missijas saite vizuāli izceltas nav joslā

**Notes:** V2 = misijas/environmental tone. Izmanto ar fullbleed_hero layout vai scroll_storytelling.

---

## Variant 3: Biomorphic Earth 2026

**Source inspiration:** aios-organic.html demo (2026-03-13) · 2026 Trend #1 Anti-grid + #9 Sustainable
**Tone:** fluid · biomorphic · modern-organic
**Specialist Base:** ORGANIC (override fontu + radius — skatīt zemāk)

**Visual Identity:**
- CSS blob shapes kā dekoratīvi bg elementi: `border-radius: 70% 30% 60% 40% / 40% 60% 30% 70%`, `filter: blur(80px)`, `opacity: .25-.35`
- Augsts border-radius uz kartīšiem (24-28px) — organiska, "pilnīga" forma, ne leņķi
- Wavy SVG dividers starp sekcijām — ne strikta horizontāla robeža
- Anti-grid bento: katram kartītim savs fona tonis (forest / terra / wheat / sand / ink / linen)
- Serif `<em>` italic kā hero akcents — citā (terra) krāsā

**Hero Visual Style:** H1 Centered — serif virsraksts uz sand/cream fona ar blob dekorācijām
- Fons: `#EDE6DA` sand (ne foto — krāsains ar blobiem aiz teksta)
- H1: Instrument Serif, `clamp(3.5rem,9vw,8.5rem)`, `<em style="color:var(--terra)">` italic
- Eyebrow pill chip: uppercase, 100px border-radius, bark krāsa
- CTA: pill button (border-radius:100px) ar forest background

**Colors:**
```
--linen (page bg): #F7F2EA
--sand (hero bg):  #EDE6DA
--ink (text):      #1A1612
--smoke (muted):   #9E9082
--bark (mid):      #6B5B45
--forest (primary):#2D3B2D
--terra (accent):  #C4633A
--wheat (warm):    #C4A87A
```

**Typography:**
- Heading: `Instrument Serif` (Google Fonts), italic 400 / regular 400
- Body: `Inter`, 300/400/500
- Labels/captions: Inter 500, uppercase, letter-spacing 0.2em

**Specialist CSS override (papildina ORGANIC tokens):**
```css
--color-bg:          #F7F2EA;
--color-surface:     #EDE6DA;
--color-text:        #1A1612;
--color-accent:      #2D3B2D;
--color-accent-warm: #C4633A;
--color-muted:       #9E9082;
--font-heading:      'Instrument Serif', Georgia, serif;
--font-body:         'Inter', system-ui, sans-serif;
--radius-sm:         12px;
--radius-md:         20px;
--radius-lg:         28px;  /* bento kartītes */
--radius-pill:       100px; /* pogas, chips */
```

**Blob decoration (CSS-only, nav JS):**
```css
.blob {
  position: absolute; filter: blur(80px); opacity: .3; pointer-events: none;
  /* Variē border-radius dažādiem blobiem: */
  /* 70% 30% 60% 40% / 40% 60% 30% 70%  — oval tilted */
  /* 40% 60% 30% 70% / 60% 40% 70% 30%  — kidney shape */
  /* 60% 40% 50% 50% / 30% 70% 50% 50%  — drop shape */
}
```

**Wave divider (starp sekcijām):**
```html
<span style="display:block;width:100%;overflow:hidden;line-height:0;background:[section-above-color]">
  <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
    <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill="[section-below-color]"/>
  </svg>
</span>
```

**Animations:** Scroll reveal: `opacity:0; translateY(24px)` → in, 650ms ease · Nav frosted glass on scroll · Stagger 80ms starp process steps

**Izmantot ar:** `saas_standard` · `editorial_story` · `conversion_landing`
**Kad V3 vs V1:** V3 = moderns zīmols/SaaS ar "cilvēcīgu" toni + 2026 estetiku; V1 = restorāns/artisan klasika
**Notes:** Instrument Serif → Google Fonts. Blob shapes = CSS only. SVG wave labāk nekā clip-path (browser support).
