# SPECIALIST: SWISS GRID

**Persona:** Grafiskais dizainers — Swiss International Style
**Atsauces:** Vitra.com · Müller-Brockmann posters · Arena Flowers · Swiss cultural posters · Helvetica dokumentālā
**Kad izmanto:** kultūras iestādes, muzeji, arhitektūra, dizaina zīmoli, institūcijas, print-to-web

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;
  --color-surface:   #F5F5F5;
  --color-text:      #0A0A0A;
  --color-muted:     #5A5A5A;
  --color-accent:    #E30613;   /* Swiss red — override ar brand_color */
  --color-accent-hover: #CC0510;
  --color-border:    #D0D0D0;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
  --font-body:       'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
  --font-accent:     var(--font-heading); /* viens fonts — Swiss principle */

  --weight-heading:  700;     /* vai 400 — atkarīgs no sekcijas */
  --weight-body:     400;
  --tracking-heading: -0.01em;
  --tracking-body:   0em;
  --lh-heading:      1.1;
  --lh-body:         1.5;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  0px;    /* nav radius — Swiss ir strikts */
  --radius-md:  0px;
  --radius-lg:  0px;
  --shadow:     none;

  /* ── Motion ──────────────────────────────────── */
  --ease:         linear;       /* nav organic ease — precīzs */
  --duration:     200ms;
  --duration-slow: 400ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1200px;
  --section-gap: 80px;
}
```

---

### Google Fonts

```html
<!-- Swiss Grid izmanto system fonts — Helvetica Neue ir iebūvēta Mac/Windows -->
<!-- Ja vajag web font: -->
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;700&display=swap" rel="stylesheet">
```
*Priekšroka: system font stack — Helvetica Neue/Arial. Nav nepieciešams external font.*

---

### Layout Principi

1. Modulārs grid — 12 vai 16 kolonnas. KATRS elements snaps pie grid līnijām.
2. Tipogrāfija IS layout — teksts aizpilda grid blokus, teksts un attēls ir grid equals.
3. 1 vai 2 krāsas lapā (B&W + 1 accent). Nav gradients, nav tints.
4. Whitespace kā aktīvs dizaina elements — ne viss jāaizpilda.
5. Attēli: B&W foto vai high-contrast krāsu foto. Nav photo filters.

---

### Aizliegumi

- Nav organic shapes vai blob elements
- Nav rounded corners (0px visur)
- Nav vairāk par 2 font weights lapā
- Nav dekoratīvi elementi bez struktūras funkcijas
- Nav gradients vai shadows

---

### Hero Pattern

```
Desktop (Swiss grid composition):
  [Nav: Logo left · navigation center · minimal]
  ──────────────────────────────────────────────────────
  [                        |                           ]
  [  H1: 72px 700 weight   |  Full-height image block  ]
  [  teksts aizpilda       |  (50% platums)             ]
  [  grid kolonnas         |                            ]
  [  precīzi              |                            ]
  [  Tagline: 14px CAPS    |                            ]
  [  TRACKING: 0.1em      |                            ]
  [  [CTA — bordered, 0r] |                            ]
  ──────────────────────────────────────────────────────

Vai: pilna platuma teksts + horizontāla accent līnija zem
Mobile: stack, attēls zem teksta
```

---

### Nav Pattern

```
Simple. bg white · border-bottom 2px black vai accent.
Logo: Helvetica wordmark. Links: uppercase, tracking 0.05em.
Nav dropdown menu — flat navigation.
Mobile: hamburger → list menu, nav overlay.
```

---

### Footer Pattern

```
Strukturēts. bg black vai --color-surface.
Grid layout: info left · links center · contact right.
Horizontal rule accent color augšā.
Copyright: Helvetica Neue, 12px, uppercase.
```

---

### Motion Filozofija

Minimāla, precīza kustība. Linear vai ease-out — nav spring, nav bounce. Hover: instant color swap (50ms) — nav smooth transition, tas ir Swiss style. Sekciju reveal: horizontal wipe (clip-path) vai vertical slide — ne fade. Animācija ir struktūra, ne dekorācija.
