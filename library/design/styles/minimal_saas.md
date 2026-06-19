# Style: Minimal SaaS

**Apraksts:** Tīrs, tipogrāfijas vadīts produktu interfeiss. Dizains kalpo funkcijai. Whitespace komunicē premium.
**Industry Fit:** SaaS · Productivity · B2B Software · Fintech · Project Management
**Specialist Base:** PREMIUM
**Motion Tone:** subtle_functional — smooth, clean, bez liekās teatralitātes

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: Apple-Linear Clarity

**Source inspiration:** Linear.app · Arc.net · Cron.com
**Tone:** focused · calm · professional

**Visual Identity:**
- Tīri balts fons — nekāds trokšņis vai tekstūra
- Max content width 720px — koncentrācija uz ziņojumu
- Produkta screenshot zemāk par CTA (centrēts, subtle shadow)
- Negatīvā telpa IR dizains — tukšums komunicē augstvērtību

**Hero Visual Style:** H1 — Centered Text Hero
- Tīri balts fons
- H1 64px, tight tracking (-0.025em), centrēts
- Tagline: 20px muted (#6E6E73), max 60 chars
- Divi CTA: [Primary filled] + [Secondary ghost]
- Produkta screenshot zem CTA

**Colors:**
- Background: #FFFFFF
- Surface: #F5F5F7
- Accent: #0071E3
- Text: #1D1D1F
- Muted: #6E6E73
- Border: #D2D2D7

**Typography:**
- Heading: Inter / -apple-system, 700, tracking: -0.025em
- Body: Inter, 400, tracking: normal
- Mono: SF Mono / Fira Code (sparingly)

**Animations:**
- Hover: subtle opacity 0.8 + translateY(-2px)
- Scroll reveal: fade-in 300ms ease-out
- CTA: clean ease-out, nav bounce efekts AIZLIEGTS

**UI Characteristics:**
- Buttons: filled (primary blue) + ghost (secondary)
- Cards: subtle shadow (0 2px 8px rgba(0,0,0,0.08)), rounded-md (8px)
- Nav: sticky, backdrop-blur, border-bottom #D2D2D7

**Notes:**

---

## Variant 2: Vercel Structured

**Source inspiration:** Vercel.com · Stripe.com · Resend.com
**Tone:** technical-confidence · data-heavy · authoritative

**Visual Identity:**
- Off-white fons (#FAFAFA) — ne pilnīgi balts
- Kreisi izlīdzināts — ne centrēts
- Tehniski specifisks subheadline ("Deploy in 30 seconds")
- CLI/code snippet kā proof elements hero sekcijā
- Lielāka informācijas blīvums — vairāk "dokumentācija" nekā "mārketings"

**Hero Visual Style:** H2 — Split Hero (teksts pa kreisi, vizuāls pa labi)
- H1 kreisi izlīdzināts, 56px, 600 weight
- Pa labi: animēts dashboard/metrics vai koda snippets
- CLI kods kā proof elements (terminus vai ievietots in-line)

**Colors:**
- Background: #FAFAFA
- Surface: #F4F4F5
- Accent: #18181B (near-black kā primārais)
- Action: #0070F3 (links un CTAs)
- Text: #09090B
- Muted: #71717A
- Border: #E4E4E7

**Typography:**
- Heading: Inter, 600, tracking: -0.015em
- Body: Inter, 400
- Mono: Geist Mono (plašāk izmantots)

**Animations:**
- Number counter on scroll (metrics sekcijā)
- Tab content fade switch
- Hover cards: lift (translateY -3px + shadow)
- Scroll reveal: fade + translateY(12px), 250ms

**UI Characteristics:**
- Buttons: dark fill (near-black) primary + outlined secondary
- Cards: subtle border (#E4E4E7) + lift on hover
- Nav: docs-navigation stils ar vairāk saitēm

**Notes:**
