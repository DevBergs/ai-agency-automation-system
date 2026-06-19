# Style: Soft Motion AI

**Apraksts:** Maigs, biomorfisks UI ar plūstošām CSS pārejām. Pastel gradienti, morfojošas formas (blob morph ar CSS @property), "liquid" sajūta bez GSAP. Tehnoloģija caur maigumu — AI/wellness/biotech zīmoli kas nevēlas izskatīties kā "dark tech".
**Industry Fit:** AI produkti (consumer) · Mental health tech · Biotech · Wellness apps · Femtech · Creative tools · No-code platformas
**Specialist Base:** ORGANIC (ar tech precizitāti — nav artisan, bet ir fluids)
**Motion Tone:** blob_morph — nepārtraukta formu maiņa, pastel gradient shifts, smooth easing

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/saas_standard.md vai layouts/conversion_landing.md

---

## Variant 1: Soft Motion AI

**Source inspiration:** 2026 web design tendences — biomorphic UI, CSS @property motion
**Tone:** mierīgs · organiskas kustības · tehnoloģija caur maigumu · "AI with a human pulse"

**Visual Identity:**
- Pastel gradientu fons — nekas nav solid, viss "breathes"
- Centrēts hero ar animētu "liquid blob" fona figūru (CSS @property)
- CTA ar micro motion — hover → forma mainās viegli
- Nav asas robežas: visi elementi ar lieliem border-radius (12–24px)
- Testimonials kā motion carousel ar "pointer follow" efektu

**Hero Visual Style:**
- Centrēts (H1 — Centered Statement, H1 pattern)
- Fona blob: absolūti pozicionēts, `filter: blur(60px)`, animēts ar `@property`
- H1: light weight (300–400), garš, aicinošs
- CTA: pill forma (50px border-radius), pastels ar subtle shadow

**Colors:**
- Background: #FDFCFF (gandrīz balts ar violet tint)
- Surface warm: #F9EFE8 (persiku tints)
- Accent violet: #D4C5F9
- Accent pink: #EEA7C0
- Accent mint: #E4FBF2
- Text: #2D2838

```css
:root {
  --color-bg:        #FDFCFF;
  --color-surface:   #F9EFE8;
  --color-accent-1:  #D4C5F9;  /* violet */
  --color-accent-2:  #EEA7C0;  /* pink */
  --color-accent-3:  #E4FBF2;  /* mint */
  --color-text:      #2D2838;
  --color-muted:     rgba(45,40,56,0.55);
  --color-border:    rgba(212,197,249,0.4);

  /* Aeonik Air → Nunito (bezmaksas Google) / DM Sans light */
  --font-display: 'Nunito', 'DM Sans', sans-serif;
  --font-body:    'Nunito', 'DM Sans', sans-serif;

  --easing-soft:   cubic-bezier(0.34, 1.56, 0.64, 1);  /* slight spring */
  --easing-fluid:  cubic-bezier(0.45, 0, 0.55, 1);
  --duration-base: 400ms;
  --duration-blob: 8000ms;
}
```

**Typography:**
- H1: Nunito 300–400, clamp(3rem, 6vw, 5.5rem), line-height 1.15, `color: #2D2838`
- H2: Nunito 500, 2–3rem, sections
- Body: Nunito 400, 17px, line-height 1.7, muted color
- Labels: 500, 12px, letter-spacing 0.08em
- CTA: Nunito 600, pill button

**CSS @property blob morph:**
```css
/* CSS @property — animējams custom property */
@property --radius-blend {
  syntax: '<percentage>';
  initial-value: 60%;
  inherits: false;
}

.blob {
  --radius-blend: 60%;
  border-radius:
    calc(var(--radius-blend) * 1.2) calc(100% - var(--radius-blend) * 1.2)
    calc(var(--radius-blend) * 0.8) calc(100% - var(--radius-blend) * 0.8) /
    calc(var(--radius-blend) * 0.9) calc(100% - var(--radius-blend) * 0.9)
    calc(var(--radius-blend) * 1.1) calc(100% - var(--radius-blend) * 1.1);
  transition: --radius-blend var(--duration-blob) ease-in-out;
  animation: blob_morph var(--duration-blob) ease-in-out infinite alternate;
}

@keyframes blob_morph {
  0%   { --radius-blend: 60%; }
  33%  { --radius-blend: 45%; }
  66%  { --radius-blend: 70%; }
  100% { --radius-blend: 55%; }
}

/* Hero blob fons */
.hero__blob {
  position: absolute;
  width: 50vw; height: 50vw;
  max-width: 600px; max-height: 600px;
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0, #E4FBF2);
  filter: blur(60px);
  opacity: 0.6;
  z-index: 0;
  pointer-events: none;
}
```

**Micro motion uz CTA:**
```css
.btn--soft {
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0);
  color: #2D2838;
  border: none;
  border-radius: 50px;
  padding: 0.875rem 2.5rem;
  font-weight: 600;
  transition: transform 300ms var(--easing-soft), box-shadow 300ms;
}
.btn--soft:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 12px 32px rgba(212,197,249,0.5);
}
.btn--soft:active {
  transform: translateY(0) scale(0.98);
}
```

**Motion carousel (testimonials):**
```css
.carousel {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
/* Pointer follow efekts — JS vajadzīgs */
/* card tilt follows mouse: transform: rotateX() rotateY() */
```

**UI Characteristics:**
- Cards: `background: rgba(255,255,255,0.7); backdrop-filter: blur(12px); border: 1px solid rgba(212,197,249,0.3)` — glassmorphism light
- Nav: transparent, pill-shaped nav items ar hover bg
- Buttons: pill forma, gradient fill vai gradient outline
- Sections: soft dividers (`border-top: 1px solid rgba(212,197,249,0.3)`)
- Avatar/foto: lieli border-radius (50% vai 24px)

**Notes:**
- `CSS @property` sintaksi atbalsta visi moderni browseri (Chrome 85+, Safari 15.4+, Firefox 128+)
- Aeonik Air ir komercials. Nunito Light (300) = tuvākais bezmaksas ekvivalents Google Fonts
- `backdrop-filter: blur()` — performantu problēmas ar daudziem elementiem. Limitēt < 3 vienlaicīgi
- Blob fons `filter: blur(60px)` var radīt edge-clipping — `overflow: hidden` uz containera
