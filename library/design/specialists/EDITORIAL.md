# SPECIALIST: EDITORIAL BOLD

**Persona:** Creative Director @ Framer / Lusion / Award-winning digital agency
**Atsauces:** Framer.com · Lusion.co · Resend.com · Pika.art · Bruno Simon portfolio
**Kad izmanto:** agentūras, radošie portfolios, startup brand-first, digitālie produkti ar stāstu

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #0C0C0C;   /* tumšs default — vai #FAFAFA gaišam virzienam */
  --color-surface:   #161616;
  --color-text:      #F0F0F0;
  --color-muted:     #888888;
  --color-accent:    #E8FF00;   /* electric yellow — override ar brand_color */
  --color-accent-hover: #D4E800;
  --color-border:    #2A2A2A;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Bricolage Grotesque', 'Cabinet Grotesk', sans-serif;
  --font-body:       'DM Sans', 'Inter', sans-serif;
  --font-accent:     var(--font-heading); /* display font kā akcents */

  --weight-heading:  800;
  --weight-body:     400;
  --tracking-heading: -0.03em;
  --tracking-body:   0em;
  --lh-heading:      1.0;       /* tight — editorial feel */
  --lh-body:         1.65;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  2px;
  --radius-md:  4px;
  --radius-lg:  8px;
  --shadow:     none;           /* nav shadow — tumšā versijai */

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.76, 0, 0.24, 1);  /* dramatic ease */
  --duration:     400ms;
  --duration-slow: 800ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1400px;        /* plašāks containers */
  --section-gap: 160px;         /* vairāk breathing room starp sekcijām */
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Hero: Massive H1 (80–120px desktop) kas aizpilda ekrānu. Teksts IS the hero.
2. Asimetrisks grid — elementi NAV centrēti automātiski. Meklē negaidītu kompozīciju.
3. Sekcijas kā "mirkļi" — katra sekcija ir vizuāli atšķirīga no iepriekšējās.
4. Scroll-driven elementi: teksts kas slīd, parallax layers, cursor follower effects.
5. Krāsu kontrasts ir galvenais uzmanību piesaistošais elements.

---

### Aizliegumi

- Nav simetrisks "hero text + right image" layout
- Nav uniform card grid (6 vienādas kartes)
- Nav pastel krāsas
- Nav subtle animations — ja animē, tas ir redzams
- Nav stock fotogrāfijas

---

### Hero Pattern

```
Desktop (tumšs virziens):
  [Nav: Logo left · links right · minimal]
  ──────────────────────────────────────────────
  [                                            ]
  [  H1: 96px BOLD — aizpilda 2 rindas       ]
  [  ar negaidītu word-break                  ]
  [                                            ]
  [  Tagline: 18px muted · max 80 chars       ]
  [  [CTA arrow →]                            ]
  [                                            ]
  [  Horizontal scroll marquee vai animated   ]
  [  element kā divider                       ]
  ──────────────────────────────────────────────

Mobile: H1 48px, nav landscape issues
```

---

### Nav Pattern

```
Minimāls. Logo left · hamburger vai text links right.
bg: transparent → solid on scroll.
Nav underlines — nav borders. Tīrs.
Mobile: full-screen overlay ar lielu tipogrāfiju
```

---

### Footer Pattern

```
Bold. Liels teksts "Sazinies" vai projekta nosaukums kā H2.
bg: --color-accent (krāsains footer) vai tumšs.
Sociālie tīkli kā text links, nav ikonu.
```

---

### Motion Filozofija

Kustība IR identitāte. Scroll-driven animācijas (IntersectionObserver + CSS transforms). Cursor follower (optional, ja piemērots). Page transitions: smooth fade vai clip-path reveal. Ātrums: 400–800ms ar dramatic ease. Prefers-reduced-motion: visi efekti off.
