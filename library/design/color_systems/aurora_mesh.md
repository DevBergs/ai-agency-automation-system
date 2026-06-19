# Color System: Aurora Mesh

**Apraksts:** Dzīvīgi gradient orbi (blobs) uz balta fona — "aurora borealis" efekts. Multi-krāsu, augsta saturācija bet nekad "kričoša" — `filter: blur()` noapaļo visu. Vivid versija pastel_stream.md (kas ir muted). Balta bāze garantē lasāmību.
**Izmantot ar:** aurora_personal.md · soft_motion_ai.md (paplašinājums)
**Atšķirība no pastel_stream:** pastel_stream = maigs, muted, AI/wellness; aurora_mesh = vivid, dzīvīgs, personal brand
**Source:** Dribbble personal brand exploration 2024

---

## Bāzes sistēma

```css
:root {
  /* Bāze — vienmēr balta */
  --color-bg:     #FFFFFF;
  --color-text:   #0A0A0A;
  --color-muted:  #6B7280;
  --color-border: rgba(0, 0, 0, 0.08);
  --color-card:   #FFFFFF;
  --shadow-card:  0 2px 12px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);

  /* Aurora blob gradienti */
  --aurora-1: radial-gradient(circle, #818CF8 0%, #A78BFA 100%);  /* indigo/violet */
  --aurora-2: radial-gradient(circle, #38BDF8 0%, #818CF8 100%);  /* sky/indigo */
  --aurora-3: radial-gradient(circle, #F472B6 0%, #FB923C 100%);  /* pink/orange */

  /* CTA pilna bg — hot gradient */
  --aurora-cta: radial-gradient(ellipse at 30% 50%, #EC4899 0%, #F97316 80%);

  /* Alternātīvs CTA — tumšs */
  --aurora-cta-dark: #111827;
}
```

---

## Blob CSS sistēma

```css
/* Bāzes blob klase */
.aurora-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  z-index: 0;
  will-change: transform;
}

/* Trīs standarta pozīcijas hero sekcijā */
.aurora-blob--1 {
  width: clamp(300px, 40vw, 600px);
  height: clamp(300px, 40vw, 600px);
  background: var(--aurora-1);
  opacity: 0.38;
  top: -80px;
  right: -60px;
}
.aurora-blob--2 {
  width: clamp(250px, 32vw, 480px);
  height: clamp(250px, 32vw, 480px);
  background: var(--aurora-2);
  opacity: 0.28;
  top: 30%;
  left: 35%;
}
.aurora-blob--3 {
  width: clamp(220px, 28vw, 420px);
  height: clamp(220px, 28vw, 420px);
  background: var(--aurora-3);
  opacity: 0.32;
  bottom: -40px;
  right: 8%;
}

/* Satura elementi VIRS blobiem */
.aurora-section > * { position: relative; z-index: 1; }
.aurora-section      { position: relative; overflow: hidden; }
```

---

## Blob drift animācija

```css
@keyframes auroraDrift {
  0%   { transform: translate(0px,   0px)   scale(1); }
  33%  { transform: translate(18px, -28px)  scale(1.04); }
  66%  { transform: translate(-12px, 18px)  scale(0.97); }
  100% { transform: translate(8px,  -8px)   scale(1.02); }
}

.aurora-blob--1 { animation: auroraDrift 14s ease-in-out infinite alternate; }
.aurora-blob--2 { animation: auroraDrift 18s ease-in-out infinite alternate; animation-delay: -5s; }
.aurora-blob--3 { animation: auroraDrift 11s ease-in-out infinite alternate; animation-delay: -9s; }
```

---

## Krāsu kombināciju varianti

### V1: Full Aurora (Vivid) — aurora_personal.md V1
```css
/* Spilgts — indigo + sky + pink/orange */
--aurora-1: radial-gradient(circle, #818CF8, #A78BFA);
--aurora-2: radial-gradient(circle, #38BDF8, #818CF8);
--aurora-3: radial-gradient(circle, #F472B6, #FB923C);
--aurora-cta: radial-gradient(ellipse at 30% 50%, #EC4899, #F97316 80%);
```

### V2: Cool Aurora (Blue/Teal) — Tech oriented
```css
--aurora-1: radial-gradient(circle, #6366F1, #8B5CF6);
--aurora-2: radial-gradient(circle, #06B6D4, #3B82F6);
--aurora-3: radial-gradient(circle, #A78BFA, #06B6D4);
--aurora-cta: radial-gradient(ellipse at 40% 50%, #6366F1, #06B6D4 80%);
```

### V3: Warm Aurora (Orange/Pink/Yellow) — Creative/Fashion
```css
--aurora-1: radial-gradient(circle, #FB923C, #FBBF24);
--aurora-2: radial-gradient(circle, #F472B6, #EC4899);
--aurora-3: radial-gradient(circle, #FDE68A, #FB923C);
--aurora-cta: radial-gradient(ellipse at 30% 50%, #F97316, #EC4899 80%);
```

### V4: Muted Aurora (Professional/B2B)
```css
/* Tie paši blobs bet opacity 0.15–0.20 — neuzkrītoši */
--aurora-1: radial-gradient(circle, #C7D2FE, #DDD6FE); /* soft indigo */
--aurora-2: radial-gradient(circle, #BAE6FD, #C7D2FE); /* soft sky */
--aurora-3: radial-gradient(circle, #FBD0E7, #FDE8CC); /* soft pink/peach */
--aurora-cta: #111827; /* tumšs — ne gradient */
/* Blob opacity: 0.15 */
```

---

## Lietotnē — kur blobs iet

| Sekcija | Blobs | Opacity |
|---------|-------|---------|
| Hero | 2–3 blobs | 0.3–0.4 |
| CTA (final) | Nav blobs — gradient bg pati | — |
| Features/Services | Nav blobs — clean white | — |
| Testimonial | 1 mazs blob augšā | 0.15 max |
| Footer/Nav | Nav — vienmēr clean | — |

**AIZLIEGTS:** blobs `position: fixed` (ripple visu lapu) · blobs vairāk par 3 vienā sekcijā · blob opacity > 0.5
