# Copy Library — Tekstu rakstīšana

**Aģents:** `agents/copy/copywriter.md` (F3)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/copy/
├── HOW_TO_USE.md
│
├── headlines/            ← Virsrakstu formulas un piemēri
│   ├── hero_headlines.md     (formula tipi: before/after, how-to, number, question)
│   └── section_headlines.md  (features, testimonials, CTA sekciju virsraksti)
│
├── voice/                ← Zīmola balss vadlīnijas pa nozarēm
│   ├── tone_guides.md        (profesionāls, draudzīgs, bold, minimāls — piemēri)
│   └── words_to_avoid.md     (kliešejas, vāji vārdi, nozaru specifika)
│
├── sections/             ← Gatavu sekciju tekstu veidnes
│   ├── about_us.md           (3 varianti: stāsts, ekspertīze, vērtības)
│   ├── services.md           (benefit-led vs feature-led apraksti)
│   └── cta_copy.md           (CTA tekstu formulas ar piemēriem)
│
└── seo/                  ← SEO tekstu principi
    └── meta_templates.md     (title/description veidnes pa projektu tipiem)
```

---

## Kā papildināt

Pēc katra veiksmīga F3 rezultāta — vērtīgus formulējumus saglabāt:
1. `headlines/` — ja atrasts spēcīgs headline angles
2. `voice/` — ja projekts noteica skaidru toni ko var atkārtot
3. `sections/` — gatavus pielāgojamus tekstu blokus

## Atlases loģika (nākotnē)

```
blueprint → INDUSTRY + TONE + AUDIENCE →
  formāls B2B  → voice/tone_guides (professional) + headlines/hero_headlines
  e-commerce   → sections/cta_copy + seo/meta_templates
  pakalpojumi  → sections/services + sections/about_us
```
