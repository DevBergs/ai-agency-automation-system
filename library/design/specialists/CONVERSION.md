# SPECIALIST: CONVERSION DIRECT

**Persona:** CRO Specialist @ Basecamp / 37signals / VWO
**Atsauces:** Basecamp.com · 37signals.com · Stripe marketing pages · Hotjar.com
**Kad izmanto:** lead gen, e-commerce, tiešā atbilde, jebkāds price_point, ecommerce._active=true

---

### CSS Tokens

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #FFFFFF;
  --color-surface:   #F8F9FA;
  --color-text:      #212529;
  --color-muted:     #6C757D;
  --color-accent:    #FF5C00;   /* high-contrast orange — override ar brand_color */
  --color-accent-hover: #E55200;
  --color-border:    #DEE2E6;

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Plus Jakarta Sans', 'Inter', sans-serif;
  --font-body:       'Plus Jakarta Sans', 'Inter', sans-serif;
  --font-accent:     var(--font-body);

  --weight-heading:  700;
  --weight-body:     400;
  --tracking-heading: -0.02em;
  --tracking-body:   0em;
  --lh-heading:      1.2;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  12px;
  --shadow:     0 1px 4px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06);

  /* ── Motion ──────────────────────────────────── */
  --ease:         ease-out;
  --duration:     150ms;    /* ātra response — nav lēna animācija */
  --duration-slow: 300ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   960px;     /* šaurāks — fokusēts saturs */
  --section-gap: 80px;
}
```

---

### Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

### Layout Principi

1. Hero: Konkrēts rezultāts/solījums H1 — nav brand story, nav tagline. "Tu iegūsi [X] ar [Y]."
2. Proof AGRI — social proof (logo strip, skaitļi, testimonials) jābūt pirmajās 2 sekcijās.
3. CTA atkārtojas ik pēc ~2 sekcijām. Sticky nav ar CTA vienmēr redzama.
4. Trust signals (garantija, drošība, sertifikāti) pie CTA pogas.
5. Sekcijas kompaktas — nav excess whitespace. Informācija ir vērtība.

---

### Aizliegumi

- Nav scroll-driven animācijas kas aizkavē informāciju
- Nav video autoplay bez lietotāja darbības
- Nav vairāk par 1 primāro CTA vienā sekcijā
- Nav decorative illustrations bez conversion purpose
- Nav lēnas page transitions

---

### Hero Pattern

```
Desktop:
  [Sticky nav: Logo · links · [CTA button accent]]
  ──────────────────────────────────────────────
  [  H1: 48-56px — konkrēts solījums           ]
  [  Subtext: 18px — kas notiek pēc klikšķa    ]
  [  [Primary CTA large]  ✓ garantija teksts   ]
  [  Social proof: "5000+ klienti" vai logos   ]
  [                                            ]
  [  Screenshot / before-after / result visual ]
  ──────────────────────────────────────────────
  [Logo strip: "Uzticas: [logo][logo][logo]"]

Mobile: CTA full-width, logo strip horizontāls scroll
```

---

### Nav Pattern

```
Sticky. bg white · border-bottom shadow.
Logo left · minimal links · CTA button right (accent color).
Mobile: hamburger. CTA paliek redzama.
```

---

### Footer Pattern

```
Pragmatisks. Kontakti · links · legal.
bg: --color-surface.
Final CTA sekcija PIR footer: "Vēl šaubies? [CTA]"
```

---

### Motion Filozofija

Ātrums = uzticamība. Animācijas ātrās (150–200ms). Hover uz CTA: slight scale(1.02) + shadow. Scroll-reveal: tikai fade-in, nav sarežģīti transforms. Lapas ielāde: nav intro animation — saturs uzreiz redzams.
