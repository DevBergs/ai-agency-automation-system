# Style: Aurora Personal Brand

**Apraksts:** Personīgā zīmola portfolio stils ar dzīvīgiem gradientu blobiem uz balta fona. Geometric rounded sans + italic serif kontrasts. Circle CTA poga. Vārds ar "." uzsvaru. Pozitīvs, ambiciozs, moderns — nav "corporate", bet arī nav "playful". Radošs profesionālis kurš ir nopietns par savu darbu.
**Industry Fit:** UI/UX dizaineri · Web izstrādātāji · Radošie freelanceri · Personal brand · Creative consultants · Brand strategists
**Specialist Base:** PREMIUM (ar krāsu dzīvīgumu no PLAYFUL)
**Motion Tone:** ambient_motion — blobs lēnā pārvietošanā, smooth easing, nav traucējoša

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/freelancer_portfolio.md

---

## Variant 1: Aurora Bright

**Source inspiration:** Davis Workman portfolio exploration 2024 — Dribbble personal brand concept
**Tone:** vivid · ambitious · modern · professional-creative · "I mean business but I love what I do"

**Visual Identity:**
- Balts fons `#FFFFFF` ar dzīvīgiem aurora gradient blobiem (ne pastels — pilnkrāsu)
- Blobs: radial-gradient orbi ar `filter: blur(80–120px)`, absolūti pozicionēti, `opacity: 0.35–0.5`
- Geometric rounded sans (Plus Jakarta Sans / DM Sans) — display bold, body regular
- Italic serif (Playfair Display / Cormorant Italic) — tikai akcentam: CTA virsraksti, closing section
- Vārds kā headline: "Name Surname." — melns teksts, period/punkt = paraksts
- Circle CTA poga (≠ pill, ≠ rectangle) — border ar tekstu, `border-radius: 50%`, fixed izmērs 100–120px
- Vertikālie social links kreisajā — `writing-mode: vertical-rl`, rotēts 90°

**Hero Visual Style:** HI-10 — Portrait Cutout Split
- Kreisajā: small label ("A WEB DESIGNER"), liels vārds, bio teksts, circle CTA, soc. ikonu rinda
- Labajā: lielformāta portreta foto (nav circular crop — rectangular vai auto cutout), aurora blob aiz tā
- Nav: availability badge, nav statistika — clean, personisks

**Colors:**
- Background:   #FFFFFF
- Text:         #0A0A0A (gandrīz melns)
- Muted:        #6B7280
- Blob 1:       #818CF8 → #A78BFA  (indigo/violet, opacity 0.4)
- Blob 2:       #38BDF8 → #818CF8  (sky/indigo, opacity 0.3)
- Blob 3:       #F472B6 → #FB923C  (pink/orange, opacity 0.35)
- CTA section:  #EC4899 vai radial-gradient(#EC4899, #F97316) — pilna platuma
- CTA text:     #FFFFFF

**Typography:**
- Display/H1:  Plus Jakarta Sans 700–800, vai DM Sans 700 — rounded, modern
- Italic serif: Playfair Display Italic vai Cormorant Garamond Italic — closing CTA section
- Body:        Plus Jakarta Sans 400, 15–16px, line-height 1.65
- Labels:      10–11px, uppercase, letter-spacing 0.1em, opacity 0.5
- Nav links:   14px, medium; sub-description 11px, opacity 0.5 (Descriptive Nav stils)

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital@1&display=swap" rel="stylesheet">
```

**Colors CSS:**
```css
:root {
  --color-bg:       #FFFFFF;
  --color-text:     #0A0A0A;
  --color-muted:    #6B7280;
  --color-border:   rgba(0,0,0,0.08);

  /* Aurora blobs */
  --blob-1: radial-gradient(circle, #818CF8, #A78BFA);
  --blob-2: radial-gradient(circle, #38BDF8, #818CF8);
  --blob-3: radial-gradient(circle, #F472B6, #FB923C);

  /* CTA section */
  --cta-gradient: radial-gradient(ellipse at 30% 50%, #EC4899, #F97316 80%);

  --font-display: 'Plus Jakarta Sans', -apple-system, sans-serif;
  --font-serif:   'Playfair Display', Georgia, serif;
}
```

**Aurora Blob CSS:**
```css
/* Blobs — pozicionē relatīvi hero sekcijai */
.aurora-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  z-index: 0;
}
.aurora-blob--1 {
  width: 500px; height: 500px;
  background: var(--blob-1);
  opacity: 0.38;
  top: -100px; right: -80px;
}
.aurora-blob--2 {
  width: 400px; height: 400px;
  background: var(--blob-2);
  opacity: 0.28;
  top: 50%; left: 40%;
  transform: translateY(-50%);
}
.aurora-blob--3 {
  width: 350px; height: 350px;
  background: var(--blob-3);
  opacity: 0.32;
  bottom: -60px; right: 10%;
}
/* Visi satura elementi: position: relative; z-index: 1; */
```

**Circle CTA poga:**
```css
.btn-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  border: 1.5px solid currentColor;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  line-height: 1.3;
  letter-spacing: 0.02em;
  text-decoration: none;
  color: var(--color-text);
  position: relative;
  overflow: hidden;
  transition: background 0.3s, color 0.3s, transform 0.2s;
}
.btn-circle::after {
  /* Diagonal line — dekoratīvs */
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.15) 49%, rgba(0,0,0,0.15) 51%, transparent 52%);
  pointer-events: none;
}
.btn-circle:hover {
  background: var(--color-text);
  color: #fff;
  transform: scale(1.05);
}
```

**Animations:**
- Aurora blobs: `animation: blobDrift 12s ease-in-out infinite alternate` — lēns pozīcijas shifts (transforms)
- Hero foto: fade-in + subtle translateY(-8px) 0.8s ease
- Circle CTA: hover scale(1.05) + bg fill 0.3s
- Section entries: opacity 0 → 1 + translateY(20px) → 0 via IntersectionObserver

```css
@keyframes blobDrift {
  0%   { transform: translate(0, 0) scale(1); }
  33%  { transform: translate(20px, -30px) scale(1.05); }
  66%  { transform: translate(-15px, 20px) scale(0.97); }
  100% { transform: translate(10px, -10px) scale(1.02); }
}
.aurora-blob { animation: blobDrift 14s ease-in-out infinite alternate; }
.aurora-blob--2 { animation-delay: -4s; animation-duration: 18s; }
.aurora-blob--3 { animation-delay: -8s; animation-duration: 11s; }
```

**UI Characteristics:**
- Nav: logo bold + nav links ar sub-description tekstu + "↗" ikona (Descriptive Nav — skatīt NV1)
- Kartes: `box-shadow: 0 2px 12px rgba(0,0,0,0.06)`, `border-radius: 12px`
- Projektu kartes: foto ar tekstu pārklājoties apakšā labajā
- Testimonial: mazs foto + italic serif quote lielā fontā
- CTA sekcija (beigas): pilna platuma gradient bg + italic serif headline + circle CTA + email adrese

**Notes:**
- Blobs NE `position: fixed` — tikai hero iekšā, citās sekcijās nav (pārāk traucējoši)
- Gradient CTA sekcija (`--cta-gradient`) aizstāj tumšo footer — silta slēgšana
- Circle poga nav universāla — tikai hero CTA un closing CTA; visi pārējie → standard rounded/pill

---

## Variant 2: Aurora Muted (Professional)

**Tone:** tas pats bet mazāk krāsains — biznesa konsultantam, stratēģim, B2B radošajam
**Atšķirības no V1:**
- Blob opacity: 0.15–0.20 (ne 0.35–0.45)
- Blob krāsas: `#C7D2FE` (soft indigo), `#BAE6FD` (soft sky), `#FBD0E7` (soft pink)
- CTA sekcija: `#1C1C1E` (melns) ar baltu italic serif — ne hot pink
- Vienādas tipogrāfija, fonts, layout

**Kad izmantot V2:** Kad klients ir vairāk "B2B consulting" nekā "creative freelancer" — tas pats elegantais stils, bet bez spilgtas krāsas.
