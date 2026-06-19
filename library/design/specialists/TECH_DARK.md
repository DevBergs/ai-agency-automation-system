# SPECIALIST: TECH DARK

**Persona:** Designer @ Vercel / GitHub / PlanetScale / Neon
**Atsauces:** Vercel.com · GitHub.com · Neon.tech · Planetscale.com · Clerk.com
**Kad izmanto:** developer tools, open source, B2D (business-to-developer), API, infrastructure, CLI tools

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #0A0A0A;   /* ne #000 — slightly warm dark */
  --color-surface:   #111111;
  --color-text:      #EDEDED;
  --color-muted:     #888888;
  --color-accent:    #00E5CC;   /* cyan — override ar brand_color */
  --color-accent-hover: #00CCB4;
  --color-border:    #222222;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Geist', 'Inter', sans-serif;
  --font-body:       'Geist', 'Inter', sans-serif;
  --font-accent:     'Geist Mono', 'JetBrains Mono', 'Fira Code', monospace;

  --weight-heading:  600;
  --weight-body:     400;
  --tracking-heading: -0.025em;
  --tracking-body:   0em;
  --lh-heading:      1.15;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  12px;
  --shadow:     0 0 0 1px rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4);

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.16, 1, 0.3, 1);
  --duration:     200ms;
  --duration-slow: 400ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1100px;
  --section-gap: 120px;
}
```

---

### Google Fonts

```html
<!-- Geist nav Google Fonts — izmanto Inter kā alternnatīvu -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
```
*Vai: importē Geist no vercel.com/font (bezmaksas)*

---

### Layout Principi

1. Hero: CLI/terminal snippet vai koda bloks KĀ hero vizuāls. Kods ir produkts.
2. Grid lines kā vizuāls elements — subtle 1px border grid background (opacity 0.04).
3. Monospace font kā accent: API endpoints, koda piemēri, metrics.
4. Dark surface cards ar 1px border — nav heavy shadow.
5. Copy: precīzs, tehnisks, developers respektē faktus, ne marketinga valodu.

---

### Aizliegumi

- Nav gaišs fons (light mode nav šim speciālistam)
- Nav stock foto ar smaidu cilvēkiem
- Nav gradient buttons (tikai flat vai bordered)
- Nav decorative illustrations
- Nav casual/friendly tone — profesionāls un precīzs

---

### Hero Pattern

```
Desktop:
  [Nav: Logo left · docs · pricing · github link · [Sign up]]
  ──────────────────────────────────────────────────────────
  [  bg: --color-bg ar subtle grid overlay                  ]
  [                                                          ]
  [  Badge: "Open Source" vai "v2.0 released →"            ]
  [  H1: 56px 600 weight — konkrēts tehniski               ]
  [  Subtext: 18px — kas tas dara, ne kā tas jūtas          ]
  [  [Get started] [View on GitHub]                         ]
  [                                                          ]
  [  Code block / terminal window vai dashboard screenshot  ]
  [  ar syntax highlighting un accent krāsu                 ]
  ──────────────────────────────────────────────────────────

Mobile: code block zem teksta, CTA full-width
```

---

### Nav Pattern

```
Transparent → solid dark on scroll.
Logo: monospace vai geometric. GitHub star count kā badge.
"Docs" link obligāts. CTA: "Get started" — outlined vai accent.
Mobile: hamburger → slide-down nav.
```

---

### Footer Pattern

```
Dark. bg: --color-surface vai --color-bg.
Kolonnas: Product · Docs · Company · Legal.
GitHub, Twitter/X links.
"Built with [tech stack]" vai open source badge.
```

---

### Motion Filozofija

Precīza kustība — kā kods. Hover uz kartēm: border glow (box-shadow: 0 0 0 1px accent). Terminal typing animācija hero koda blokā (optional, JS). Scroll-reveal: slide-up 16px + fade, 300ms. Tab switching: instant, nav cross-fade. Nekad nav organic/bezier animācijas — lineāras vai ease-out.
