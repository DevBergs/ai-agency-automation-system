# Strategy Library — Konversijas stratēģija

**Aģents:** `agents/strategy/conversion-strategist.md` (F1)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/strategy/
├── HOW_TO_USE.md
│
├── positioning/          ← Pozicionēšanas un USP veidnes
│   ├── usp_frameworks.md     (value proposition, problem/solution, jobs-to-be-done)
│   └── competitor_matrix.md  (salīdzinājuma taktika un ierobežojumi)
│
├── messaging/            ← Komunikācijas stratēģija
│   ├── tone_of_voice.md      (nozares toņi, ko izvairīties)
│   └── headline_angles.md    (7 pierādīti headline virzieni ar piemēriem)
│
├── conversion/           ← CTA un konversijas pattern
│   ├── cta_formulas.md       (darbības vārdi, urgency taktika, anti-pattern)
│   └── pricing_psychology.md (anchoring, decoy, freemium, price display)
│
└── audiences/            ← Mērķauditorijas un personāži
    └── persona_templates.md  (persona struktūra, pain points, buying triggers)
```

---

## Kā papildināt

Pie katra F1 projekta — ja atklāts jauns funkcionējošs pattern vai formula:
1. Atbilstošajā apakšmapē `Read` → `Edit` (pievieno)
2. Jauns pattern tips → jauns fails vai jauna apakšmape
3. Piemēri: reāli projektu teksti (anonimizēti) > teorija

## Atlases loģika (nākotnē)

```
blueprint → INDUSTRY + AUDIENCE_TYPE + GOAL →
  B2B SaaS     → positioning/ + pricing_psychology
  E-commerce   → cta_formulas + pricing_psychology
  Pakalpojumi  → messaging/ + persona_templates
```
