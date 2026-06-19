# Style: Soft Motion

**Apraksts:** Ļoti mīksts, biomorfisks UI ar plūstošām autoanimācijām. Pastel gradienti (peach → soft violet → glass white), morfojošas blob formas, fiziku bāzēts easing bez GSAP. Tehnoloģija caur maigumu.
**Industry Fit:** Consumer AI produkti · Mental health tech · Wellness apps · Biotech · Femtech · Creative no-code rīki
**Specialist Base:** ORGANIC (tech precizitāte — ne artisan, bet fluid)
**Motion Tone:** blob_morph — CSS @property formu maiņa, pointer follow, smooth physics easing

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI. Layout → `layouts/center_biometric.md`
> Motion → `motion_patterns/blob_morph.md` | Color → `color_systems/pastel_stream.md`

---

## Variant 1: Soft Motion AI

**Source inspiration:** 2026 web design tendences — biomorphic UI, CSS @property motion
**Tone:** mierīgs · organiskas kustības · "AI with a human pulse" · tehnoloģija caur maigumu

**Visual Identity:**
- Pastel gradientu fons — nekas nav solid. Viss "breathes"
- Centrēts hero ar animētu "liquid blob" fona figūru (CSS @property — bez GSAP)
- Nav asas robežas: visi elementi 12–24px border-radius
- CTA: pill forma (50px radius), pastels ar soft shadow
- Testimonials kā motion carousel ar "pointer follow" micro-interaction
- Glassmorphism light cards: `background: rgba(255,255,255,0.7); backdrop-filter: blur(12px)`

**Hero Visual Style:** H1 (Centered) ar animētu blob fonu

**Colors:**
- Background: #FDFCFF
- Surface warm: #F9EFE8
- Accent violet: #D4C5F9
- Accent pink: #EEA7C0
- Accent mint: #E4FBF2
- Text: #2D2838

```css
:root {
  --color-bg:        #FDFCFF;
  --color-surface:   #F9EFE8;
  --color-accent-1:  #D4C5F9;
  --color-accent-2:  #EEA7C0;
  --color-accent-3:  #E4FBF2;
  --color-text:      #2D2838;
  --color-muted:     rgba(45,40,56,0.55);
  --color-border:    rgba(212,197,249,0.4);

  /* Aeonik Air → Nunito Light (Google Fonts bezmaksas) */
  --font-display: 'Nunito', 'DM Sans', sans-serif;
  --font-body:    'Nunito', 'DM Sans', sans-serif;

  --easing-soft:   cubic-bezier(0.34, 1.56, 0.64, 1);
  --easing-fluid:  cubic-bezier(0.45, 0, 0.55, 1);
  --duration-base: 400ms;
  --duration-blob: 8000ms;
}
```

**Typography:**
- H1: Nunito 300–400, clamp(2.5rem, 6vw, 5.5rem), line-height 1.2
- H2: Nunito 500, 2–3rem
- Body: Nunito 400, 17px, line-height 1.7, muted
- CTA: Nunito 600, 15px, pill button

**UI Elements:**
```css
/* CTA — pill, gradient fill */
.btn--soft {
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0);
  color: #2D2838;
  border: none;
  border-radius: 50px;
  padding: 0.875rem 2.5rem;
  font-weight: 600;
  transition: transform 400ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 300ms;
}
.btn--soft:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 12px 32px rgba(212,197,249,0.5);
}

/* Glass card */
.card--glass {
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(212,197,249,0.3);
  border-radius: 16px;
  padding: 2rem;
}

/* Nav — pill items */
.nav__link {
  padding: 0.5rem 1rem;
  border-radius: 50px;
  transition: background 250ms;
}
.nav__link:hover { background: rgba(212,197,249,0.3); }
```

**Blob fons:**
```css
@property --radius-blend {
  syntax: '<percentage>';
  initial-value: 60%;
  inherits: false;
}
.hero__blob {
  position: absolute;
  width: clamp(300px, 50vw, 600px);
  aspect-ratio: 1;
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0, #E4FBF2);
  filter: blur(60px);
  opacity: 0.6;
  pointer-events: none;
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blob_breathe 8s ease-in-out infinite alternate;
}
@keyframes blob_breathe {
  from { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  to   { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
}
```

**Notes:**
- Aeonik Air ir komercials (Aeonik). Nunito Light (300–400) = tuvākais Google Fonts
- `backdrop-filter: blur()` — max 3 elementi vienlaicīgi
- Pilns blob morph ar `CSS @property` → skatīt `motion_patterns/blob_morph.md`
- `--easing-soft` ar `1.56` overshoot → pievienot `overflow: hidden` ja elements var "izlēkt" ārā
