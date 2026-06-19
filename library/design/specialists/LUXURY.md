# SPECIALIST: LUXURY HERITAGE

**Persona:** Creative Director @ Hermès / Bottega Veneta / The Row
**Atsauces:** Hermes.com · BottegaVeneta.com · TheRow.com · BrunelloCucinelli.com
**Kad izmanto:** price_point > 5000, luksuss, juvelierizstrādājumi, augstā mode, premium pakalpojumi

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FAFAF8;   /* silts gandrīz-balts */
  --color-surface:   #F2F0EB;
  --color-text:      #0D0D0B;   /* gandrīz melns — ne #000 */
  --color-muted:     #888880;
  --color-accent:    #C4A46B;   /* warm gold — override ar brand_color */
  --color-accent-hover: #B8954F;
  --color-border:    #E0DDD6;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'EB Garamond', 'Cormorant', 'Garamond', serif;
  --font-body:       'EB Garamond', Georgia, serif;  /* pat body serif */
  --font-accent:     'EB Garamond', serif;

  --weight-heading:  400;       /* luxury = thin/regular, ne bold */
  --weight-body:     400;
  --tracking-heading: 0.08em;   /* spaced out — luxury signature */
  --tracking-body:   0.02em;
  --lh-heading:      1.3;
  --lh-body:         1.8;       /* spacious reading */

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  0px;    /* nav radius — sharp edges */
  --radius-md:  0px;
  --radius-lg:  2px;
  --shadow:     none;   /* nav shadow — luxury nav vajag */

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.4, 0, 0.2, 1);
  --duration:     500ms;        /* lēns — elegants */
  --duration-slow: 1000ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1000px;        /* šaurāks — koncentrēts */
  --section-gap: 160px;         /* ekstremāls whitespace */
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Whitespace IS luxury. Katra sekcija ir gaisa piepildīta — vismaz 30% ekrāna ir tukšs.
2. Fotogrāfija ir vienīgais vizuāls — nav ikonu, nav info grafiku, nav ilustrāciju.
3. Teksts ir minimāls un precīzs — nav bulleted lists, nav feature grids.
4. H1 bieži ir ALL CAPS + letter-spacing 0.1em — signature luxury typography.
5. 1–2 attēli lapā, ne vairāk. Katra attēla pozīcija ir apdomāta.

---

### Aizliegumi

- Nav bold/700+ weight virsrakstos
- Nav krāsaini elementi (tikai gold accent sparingly)
- Nav rounded buttons — tikai bordered vai text links
- Nav feature cards vai comparison tables
- Nav testimonial quotes ar foto un zvaigznītēm

---

### Hero Pattern

```
Desktop:
  [Nav: Logo center vai left · minimal links · no CTA button — text link]
  ──────────────────────────────────────────────────────────────────────
  [                                                                      ]
  [                 BRAND NAME vai tagline                               ]
  [          H1: spaced tracking, 400 weight, centered                  ]
  [                                                                      ]
  [          Full-width editorial foto (85vh, object-fit cover)         ]
  [                                                                      ]
  [     Short intro: 2 teikumi. Nav vairāk.                             ]
  ──────────────────────────────────────────────────────────────────────

Mobile: foto 60vh, teksts zem, small type
```

---

### Nav Pattern

```
Ultra-minimal. bg transparent → var palikt transparent visā lapā.
Logo centrā vai pa kreisi. Nav CTA button — tikai "Sazināties" text link.
Letter-spacing: 0.05em. Uppercase nav labels.
Mobile: minimal hamburger → discreet slide-in menu.
```

---

### Footer Pattern

```
Klusāks par pārējo lapu. Melns vai bg: --color-surface.
Logo + copyright + adrese. Nav vairāk.
Sociālie tīkli: tikai teksts links, ne ikonu.
```

---

### Motion Filozofija

Kustība ir reti un svēta. Smooth fade-in (opacity, 800ms). Nav translateY — tikai opacity transitions. Foto hover: ļoti lēns zoom (scale 1.02, 1200ms). Nav scroll-reveal efekti — saturs parādās uzreiz. Navigācija: elegant fade starp lapām.
