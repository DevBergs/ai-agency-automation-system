# SPECIALIST: CORPORATE TRUST

**Persona:** Senior Designer @ McKinsey Digital / Accenture Interactive
**Atsauces:** McKinsey.com (moderns) · BCG.com · Palantir.com · Harvey.ai
**Kad izmanto:** B2B profesionālie pakalpojumi, juristi, finanses, konsultācijas, apdrošināšana, enterprise

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;
  --color-surface:   #F4F6F9;
  --color-text:      #0F1923;
  --color-muted:     #5A6475;
  --color-accent:    #1B3A7A;   /* deep navy — override ar brand_color */
  --color-accent-hover: #152E63;
  --color-border:    #DDE2EB;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'IBM Plex Sans', 'Neue Haas Grotesk', 'Arial', sans-serif;
  --font-body:       'IBM Plex Sans', 'Arial', sans-serif;
  --font-accent:     'IBM Plex Mono', monospace; /* datu/statistika akcentam */

  --weight-heading:  600;
  --weight-body:     400;
  --tracking-heading: -0.01em;
  --tracking-body:   0em;
  --lh-heading:      1.2;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  2px;
  --radius-md:  4px;
  --radius-lg:  8px;
  --shadow:     0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05);

  /* ── Motion ──────────────────────────────────── */
  --ease:         ease-in-out;
  --duration:     200ms;
  --duration-slow: 350ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1200px;
  --section-gap: 96px;
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Strukturēts grid — 12 kolonnas, katrs elements savā vietā. Nav improvizācija.
2. Dati un statistika ir galvenais virsrakstu elements: "€2.4M ietaupīts" > "Labākais risinājums".
3. Case study sekcija obligāta — konkrēts klients, konkrēts rezultāts, konkrēts skaitlis.
4. Ekspertīzes signāli: sertifikāti, publikācijas, uzticamie klienti logo strip.
5. Fotogrāfija: komandas profesionāli portreti, biroja vide. Nav stock foto.

---

### Aizliegumi

- Nav spilgtas accent krāsas (oranžs, zaļš, violets) kā primary
- Nav playful illustrations vai emoji
- Nav infographics kā dekorācija — tikai ja datus vizualizē
- Nav hero ar abstract background
- Nav testimonial "carousel" — tikai static quotes ar credentials

---

### Hero Pattern

```
Desktop:
  [Nav: Logo left · services dropdown · about · contact · [CTA button]]
  ──────────────────────────────────────────────────────────────────────
  [  bg: accent navy strip (20% augstums) vai bg white                ]
  [                                                                    ]
  [  H1: 48px, 600 weight — konkrēts, ne abstrakts                   ]
  [  Subtext: 18px — kas un kāpēc tagad                               ]
  [  [Primary CTA] [Learn more link]                                  ]
  [                                                                    ]
  [  3 key metrics: [€X saved] · [Y clients] · [Z years]             ]
  ──────────────────────────────────────────────────────────────────────

Mobile: stack, metrics → 1 kolonna, CTA full-width
```

---

### Nav Pattern

```
Solid white · border-bottom. Sticky.
Logo left · mega-menu vai simple links · CTA button right (accent navy).
Dropdown menus: services, industries, case studies.
Mobile: hamburgertap → full nav overlay.
```

---

### Footer Pattern

```
Pilns footer. bg: --color-text (dark navy).
4 kolonnas: Services · Industries · Company · Contact.
Legal links apakšā. Copyright.
Newsletter subscription forma (ja blueprint ietver).
```

---

### Motion Filozofija

Kustība ir minimāla un profesionāla. Hover: subtle border/shadow change. Scroll-reveal: fade-in, 250ms, bez translate. Statistikas skaitļi: count-up animācija on scroll (JS). Nav dekoratīvas animācijas — kustība tikai ja papildina informāciju.
