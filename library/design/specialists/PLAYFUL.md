# SPECIALIST: PLAYFUL DIGITAL

**Persona:** Product Designer @ Duolingo / Monzo / Notion Marketing
**Atsauces:** Duolingo.com · Monzo.com · Notion.so (marketing) · Mailchimp legacy · Linear marketing
**Kad izmanto:** consumer app, edtech, fintech B2C, jaunatne (18–35), produkts ar personību

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;
  --color-surface:   #F3F0FF;   /* very light lavender — override */
  --color-text:      #1A1A2E;
  --color-muted:     #6B7280;
  --color-accent:    #7C3AED;   /* purple — override ar brand_color */
  --color-accent-hover: #6D28D9;
  --color-border:    #E5E7EB;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Plus Jakarta Sans', 'Nunito', sans-serif;
  --font-body:       'Plus Jakarta Sans', 'Inter', sans-serif;
  --font-accent:     var(--font-heading);

  --weight-heading:  800;
  --weight-body:     400;
  --tracking-heading: -0.02em;
  --tracking-body:   0em;
  --lh-heading:      1.15;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  8px;
  --radius-md:  16px;
  --radius-lg:  24px;    /* rounded — playful feel */
  --shadow:     0 4px 16px rgba(124, 58, 237, 0.12);

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.34, 1.56, 0.64, 1);  /* spring/bounce ease */
  --duration:     250ms;
  --duration-slow: 450ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1100px;
  --section-gap: 96px;
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Hero: produkta UI/app screenshot kā centrālais vizuāls — "šeit ir produkts, izmēģini".
2. Krāsu bloki kā sekciju separators — alternē bg krāsas starp sekcijām.
3. Rounded elements visur — buttons, cards, avatars, section dividers.
4. Ilustrācijas vai custom ikonas (nav flat icon pack) — ja resursi pieejami.
5. Sekciju struktūra ir ritmiska un viegla — nav heavy text blocks.

---

### Aizliegumi

- Nav sharp corners (0px radius)
- Nav tumšs vai "enterprise" feel
- Nav heavy serif fonts
- Nav monochrome palette bez accent krāsas
- Nav strikts Swiss-style grid (asimetrija atļauta)

---

### Hero Pattern

```
Desktop:
  [Nav: Logo (rounded) · links · Sign up / Log in pogas]
  ──────────────────────────────────────────────────────────
  [  bg: gradient vai light accent tint                   ]
  [                                                        ]
  [  H1: 56px 800 weight — ar personality, draudzīgs     ]
  [  Subtext: 18px — vienkāršs, nav corporate speak       ]
  [  [Start free button (large, rounded-lg)]               ]
  [  "Nav nepieciešama karte" vai micro-trust text        ]
  [                                                        ]
  [  App screenshot / product UI (centered, with shadow)  ]
  [  Floating elements / badges around screenshot         ]
  ──────────────────────────────────────────────────────────

Mobile: screenshot above fold, H1 below, CTA full-width
```

---

### Nav Pattern

```
Light bg. Rounded pill nav items vai standard links.
Logo: rounded icon + wordmark.
CTA: "Sāc bezmaksas" — accent bg, rounded-full.
Mobile: bottom nav bar (app-style) vai standard hamburger.
```

---

### Footer Pattern

```
Playful. bg: accent light vai white.
Liels tagline augšā: "Pievienojies 100,000+ lietotājiem"
Kompakts footer: links + social + copyright.
Optional: "Made with ❤️" vai brand personality teksts.
```

---

### Motion Filozofija

Kustība ir personība. Bounce ease uz buttons (cubic-bezier spring). Hover: scale(1.04) + shadow lift. Scroll-reveal: slideUp + fade, 400ms. Micro-interactions: checkbox animate, form success animate. Jaunums: konfeti vai particle efekts uz konversijas (optional). Vienmēr: prefers-reduced-motion: reduce.
