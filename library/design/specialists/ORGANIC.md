# SPECIALIST: ORGANIC ARTISAN

**Persona:** Brand Designer @ Aesop / Kinfolk / Oatly
**Atsauces:** Aesop.com · Kinfolk.com · Patagonia.com · Oatly.com · Pineapple magazine
**Kad izmanto:** pārtika, restorāns, wellness, ilgtspēja, vietējais bizness, lauksaimniecība, amatniecība

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #F7F3EE;   /* silts krēms */
  --color-surface:   #EDE8DF;
  --color-text:      #2C2416;   /* tumši brūns — ne melns */
  --color-muted:     #8C7B6B;
  --color-accent:    #5C7A3E;   /* meža zaļš — override ar brand_color */
  --color-accent-hover: #4E6A34;
  --color-border:    #D4CABF;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Cormorant Garamond', 'Playfair Display', serif;
  --font-body:       'DM Sans', 'Jost', sans-serif;
  --font-accent:     'Cormorant Garamond', serif; /* italic akcents */

  --weight-heading:  600;
  --weight-body:     400;
  --tracking-heading: 0.01em;   /* nedaudz plašāks — organic feel */
  --tracking-body:   0.01em;
  --lh-heading:      1.25;
  --lh-body:         1.7;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  2px;
  --radius-md:  4px;
  --radius-lg:  8px;
  --shadow:     0 2px 12px rgba(44, 36, 22, 0.08);

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --duration:     350ms;
  --duration-slow: 700ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1100px;
  --section-gap: 112px;
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Hero: Atmosfēriska full-width fotogrāfija + serif H1 ar overlay tekstu. Nav product UI screenshot.
2. Sekcijas "breath" — liels vertikālais padding. Saturs nav blīvs.
3. Serif heading + sans-serif body — kontrasts starp fontiem ir vizuālais ritms.
4. Teksts un attēli mīt viens otram blakus (split layout) — nav teksts bez vizuāla.
5. Fotogrāfija stāsta produkta/cilvēka stāstu — nav product on white background.

---

### Aizliegumi

- Nav korporatīvs, strikts grid layout
- Nav neon vai spilgtas krāsas
- Nav round-everything buttons (nav pill buttons)
- Nav ikonu pack — tikai fotogrāfijas
- Nav tumšs režīms (dark mode)

---

### Hero Pattern

```
Desktop:
  [Nav: Logo (serif) left · links · minimal CTA text link]
  ──────────────────────────────────────────────────────
  [  Full-width foto (70vh) ar warm overlay             ]
  [  H1 serif: 56px italic vai regular, centered        ]
  [  Tagline: 16px sans, spaced tracking                ]
  [  [CTA button: rounded-sm, accent bg]                ]
  ──────────────────────────────────────────────────────
  [  Intro teksts: 2-3 teikumi par filozofiju           ]

Mobile: foto 50vh, teksts zem foto
```

---

### Nav Pattern

```
Transparent virs hero foto → bg cream on scroll.
Logo: serif font vai logotips. Nav bold nav.
Links: lowercase, letter-spacing: 0.05em.
Mobile: slide-in drawer nav no labās puses.
```

---

### Footer Pattern

```
Warm. bg: --color-surface vai tumšāk brūns.
Liels logo vai brand tagline augšā.
Adrese, darba laiks, sociālie tīkli.
Nav vairāk par 3 kolonnas.
```

---

### Motion Filozofija

Lēna, organiska kustība. Scroll-reveal: fade-in + gentle translateY(24px), duration 600ms. Hover uz pogām: subtle background shift, nav scale. Fotogrāfijas: slow zoom on hover (scale 1.03, duration 800ms). Nekad nav jerky vai sudden movement.
