# SPECIALIST: NEO_BRUTALIST

**Persona:** Radošais dizainers — Brutalist web movement, anti-smooth aesthetic
**Atsauces:** Gumroad.com · Linear.app (early) · Pool.pm · Bruno Simon portfolio · Figma Community brutalist kits
**Kad izmanto:** radošās aģentūras, tehnoloģiju startapi kas vēlas izcelties, portfolio, jaunas zīmolu identitātes, niche e-commerce, Gen-Z produkti

---

### CSS Tokens

> Neitrālās krāsas = fiksētas šim speciālistam.
> `--color-accent` = speciālista default; OVERRIDE ar `blueprint.DESIGN_DIRECTION.brand_color` ja norādīts.

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;   /* tīrs balts — brutālisms nav "warm" */
  --color-surface:   #F5F5F5;   /* ļoti viegls grey — kartes */
  --color-text:      #000000;   /* tīrs melns — nav soft */
  --color-muted:     #444444;   /* sekundārs teksts */
  --color-accent:    #FFD000;   /* brutal dzeltens — override ar brand_color */
  --color-accent-hover: #E6BB00;
  --color-border:    #000000;   /* MELNA robeža — 2-3px visur */

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Space Grotesk', 'DM Sans', system-ui, sans-serif;
  --font-body:       'DM Sans', 'Space Grotesk', system-ui, sans-serif;
  --font-accent:     'DM Mono', 'Courier New', monospace; /* labels, badges */

  --weight-heading:  800;    /* extra bold — brutālisms ir bold */
  --weight-body:     400;
  --tracking-heading: -0.02em;
  --tracking-body:   0em;
  --lh-heading:      1.0;   /* tight — brutāls pack */
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  0px;    /* nav radius — brutālisms ir SHARP */
  --radius-md:  0px;
  --radius-lg:  0px;
  --shadow:     4px 4px 0 #000000;   /* solid offset shadow — NAV blur */

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.34, 1.56, 0.64, 1); /* spring */
  --duration:     150ms;   /* snappy — nav gluds */
  --duration-slow: 250ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1200px;
  --section-gap: 80px;
}
```

---

### Google Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700;800&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. **Borders visur** — `border: 2px solid #000` uz kartēm, pogām, sekcijām. Robeža IR dizains.
2. **Solid drop shadow** — `box-shadow: 4px 4px 0 #000` (nav blur). Hover: elements virzās 4px uz shadow pusi (simulē "press").
3. **Bold type kā vizuāls elements** — H1 aizņem 40–60% viewport platumu, liels izmērs (80px+).
4. **Krāsu bloki** — sekcijas nav atdalītas ar whitespace, bet ar solid bg krāsām (accent vai melns).
5. **Intentional awkwardness** — rotēti elementi (±2–3deg), asimetriskas paddings, "wrong" alignment var strādāt.

---

### Aizliegumi

- Nav gradients — NEKAD
- Nav rounded corners (0px visur, izņemot badge pills: 2px max)
- Nav soft shadows (blur radius = 0 vienmēr)
- Nav smooth dissolve transitions — vai instant vai spring/snap
- Nav glassmorphism, frosted glass efekti

---

### Hero Pattern

```
Desktop (Neo-Brutalist statement):
  [Nav: solid border-bottom 2px black · wordmark bold · links uppercase]
  ──────────────────────────────────────────────────────────────────────
  [  MASSIVE H1 (100px+, 800w)                                         ]
  [  Ocupies 2/3 viewport height                                        ]
  [  Tagline: mono font, 14px                                          ]
  [  [CTA BUTTON — filled accent, 2px black border, 4px solid shadow]  ]
  [  + dekoratīvs elements: rotēta badge, thick horizontal rule        ]
  ──────────────────────────────────────────────────────────────────────
  Vai: H2 split — teksts kreisi · accent color block labajā pusē

Mobile: stack, H1 samazinās (52px+), saglabā bold energy
```

---

### Nav Pattern

```
bg: white · border-bottom: 3px solid black.
Logo: bold wordmark (800 weight). Links: uppercase, mono vai grotesque, 500w.
CTA: solid bg accent, 2px black border, 3px solid shadow. No hover transition — instant.
Mobile: hamburger (3 thick lines, 3px) → full-screen overlay ar melnu fonu.
```

---

### Footer Pattern

```
bg: black vai accent krāsa. Teksts: balts vai melns (atkarīgs no bg).
Grid: 2–3 kolonnas, border-top 3px solid balts.
Nav pelēku footer — vai melns, vai accent bold krāsa.
Copyright: DM Mono, 12px, uppercase.
```

---

### Motion Filozofija

Snappy un intentional. Hover efekts: elements virzās 2–4px uz shadow virzienā (`transform: translate(4px, 4px)`) + shadow izzūd — simulē fizisko pogu "nospiešanu". Scroll reveal: nav fade — instant parādīšanās vai ātrs slide (100ms). Brutālisms ir ANTI-smooth, tāpēc nav 600ms ease-out. Katrs kustības moments ir pamanāms un apzināts.
