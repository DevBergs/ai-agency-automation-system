# SPECIALIST: PREMIUM MINIMALIST

**Persona:** Senior Product Designer @ Apple / Linear / Arc Browser
**Atsauces:** Apple.com · Linear.app · Raycast.com · Arc.net · Cron.com
**Kad izmanto:** tech produkti, SaaS, B2B mid-high, price_point 500–5000, DEFAULT

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;
  --color-surface:   #F5F5F7;
  --color-text:      #1D1D1F;
  --color-muted:     #6E6E73;
  --color-accent:    #0071E3;   /* Apple blue — override ar brand_color */
  --color-accent-hover: #0077ED;
  --color-border:    #D2D2D7;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    -apple-system, 'SF Pro Display', 'Inter', sans-serif;
  --font-body:       -apple-system, 'SF Pro Text', 'Inter', sans-serif;
  --font-accent:     'SF Mono', 'Fira Code', monospace;

  --weight-heading:  700;
  --weight-body:     400;
  --tracking-heading: -0.025em;
  --tracking-body:   0em;
  --lh-heading:      1.1;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  6px;
  --radius-md:  12px;
  --radius-lg:  20px;
  --shadow:     0 2px 8px rgba(0,0,0,0.08);

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.25, 0.1, 0.25, 1);
  --duration:     200ms;
  --duration-slow: 400ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1120px;
  --section-gap: 120px;
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```
*Vai izmanto system font stack (ātrāks) — Inter kā fallback.*

---

### Layout Principi

1. Hero: Liels H1 (56–72px desktop) + īss tagline + 1 CTA. Nav background vizuālu bez nozīmes.
2. Sekcijas ir garas un gaišas — daudz vertikālā whitespace. Nav kompakts.
3. Tipogrāfija IR layout — teksts veido struktūru, ne dekorācijas.
4. Produkta screenshot vai UI mockup kā vienīgais hero vizuāls (nav stock foto).
5. Nav vairāk par 2 krāsām lapā (bg + accent). Surface = fona variācija.

---

### Aizliegumi

- Nav gradient backgrounds
- Nav shadow heavy elements
- Nav vairāk par 2 fontiem
- Nav ikonu bez semantiskas nozīmes
- Nav animācijas kas ilgst > 300ms

---

### Hero Pattern

```
Desktop:
  [Nav: Logo    nav-links    CTA-button]
  ──────────────────────────────────────
  [                                    ]
  [  H1: 64px, weight 700, -0.025em   ]
  [  Tagline: 20px, muted color       ]
  [  [Primary CTA]  [Secondary link]  ]
  [                                    ]
  [  Product screenshot (centered)    ]
  ──────────────────────────────────────

Mobile: stack, H1 40px, CTA full-width
```

---

### Nav Pattern

```
Sticky · bg white/blur (backdrop-filter: blur(20px)) · border-bottom 1px
Logo left · links center · CTA button right
Mobile: hamburger → full-screen overlay nav
```

---

### Footer Pattern

```
Minimāls. 2 kolonnas vai single row.
Logo + copyright left · links right
bg: --color-surface · border-top: 1px --color-border
Nav vairāk par 8 footer links
```

---

### Motion Filozofija

Kustības ir funkcionālas, ne dekoratīvas. Hover: subtle opacity/translate (2–4px). Scroll-reveal: fade-in + translateY(16px), duration 300ms. Nekad nepārspīlē — lietotājs nedrīkst pamanīt animāciju kā tādu.
