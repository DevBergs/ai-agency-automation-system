Izpildi /NEW-DEPT komandu — pievienot jaunu departamentu/aģentu sistēmai.

Šī komanda pievieno jaunu F-fāzi un atbilstošu aģentu, ko direktors norāda vārdos.
Darbina gan manuāli (direktors to pieprasa), gan auto (ja EXTRACT orchestrator to konstatē).

---

## SOLIS 1 — Saproti ko direktors grib

Ja direktors rakstīja `/NEW-DEPT "[apraksts]"`:
- Analizē aprakstu un nosaki:
  - Kāda ir jaunās fāzes loma?
  - Kāds ir atbildīgais aģenta amats?
  - Kādas kompānijas/standartu metodiku izmantot?
  - Kurā brīdī workflow tas iederas (pirms vai pēc kuras F-fāzes)?

Ja apraksts nav, jautā: "Apraksti jauno departamentu — ko tas dara, kāda ir loma, kad projekta posmā tas strādā?"

---

## SOLIS 2 — Nosaki F[N] numuru

Izmanto Glob rīku: `~/Documents/Web/*/blueprint.json` → nolasi `PHASE_PLAN.phases` → nosaki nākamo numuru.
Ja nav aktīva projekta → sāc no F6 (pamata F1–F5 ir rezervēti).

---

## SOLIS 3 — Izveidot F[N].md komandu

Izveido `.claude/commands/F[N].md` pēc šādas struktūras (pielāgo saturu jaunajai lomai):

```
Izpildi F[N] fāzi — [Loma].

SOLIS 1 — Atrodi blueprint.json automātiski: [standarta teksts]
SOLIS 2 — Nolasi datus: [specifiski šai lomai relevantie lauki]
SOLIS 3 — Parādi BRIEF: [lomas specifisks apskats]
SOLIS 4 — Pēc apstiprinājuma izpildi F[N]: [lomas darbs + promta fails]
SOLIS 5 — QUALITY AĢENTS [automātiski]: [lomas specifiski 5 kritēriji ar standartiem]
SOLIS 6 — DEBUG AĢENTS [automātiski]: [standarta]
SOLIS 7 — DIREKTORA PREZENTĀCIJA: [standarta formāts ar lomas specifisku Quality Score]
SOLIS 8 — Saglabā F[N].md pēc `ok`: [standarta ar pareizo nākamo fāzi]
```

---

## SOLIS 4 — Izveidot promta failu

Izveido `AI_OS_2.0/prompts/F[N]_[loma].txt` pēc šādas struktūras:

```
## FĀZE F[N] — [Loma]

LOMA: [Amats]
STANDARTI: [Kompānijas, metodikas, standarti atbilstoši lomai]

### EKSPERTĪZES LĪMENIS
[3-4 teikumi kā top-kompānija uzdevumam]

### UZDEVUMS
[Ko šī fāze sasniedz, kāpēc tas kritiski]

### METODOLOĢIJA UN IETVARI
[3-5 specifiski ietvari ar kompāniju atsaucēm]

### INPUT (no blueprint.json)
[Kādi blueprint lauki tiek izmantoti]

### IZVADE — [N] BLOKI
[Konkrēti rezultātu bloki ar formātiem]

### NOTEIKUMI
[Amata specifiskas robežas]
```

---

## SOLIS 5 — Pievieno anketai (app/app.js)

Pārbauda vai jaunajai fāzei vajag jaunus anketas jautājumus.

Ja JĀ — pievieno `PHASE_RESOURCES.F[N]` sadaļu `app/app.js` un `docs/blueprint_data_schema.json`:
```json
"F[N]": {
  "_description": "F[N] — [Loma] resursi",
  "_examples": ["[piemēri]"],
  "resources": [],
  "extra_requirements": ""
}
```

Ja NĒ — izmanto esošos PHASE_RESOURCES laukus.

---

## SOLIS 6 — Atjaunina PHASE_PLAN aktīvajā projektā (ja ir)

Ja ir aktīvs projekts (blueprint.json ar PHASE_PLAN):
```json
"PHASE_PLAN": {
  "phases": [..., "F[N]"],
  "custom": [
    { "phase": "F[N]", "role": "[Loma]", "added_by": "director", "reason": "[apraksts]" }
  ]
}
```

---

## SOLIS 7 — Paziņo direktoram

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ✅ JAUNA FĀZE PIEVIENOTA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  F[N] — [Loma]
  Standarti: [kompānijas]

  Izveidoti faili:
  ✦ .claude/commands/F[N].md
  ✦ prompts/F[N]_[loma].txt
  [✦ Anketas jautājumi pievienoti — ja piemērojams]

  Workflow pozīcija:
  ... → F[N-1] → F[N] → F[N+1] ...

  Aktivizējas: [no nākamā projekta / no šī projekta ja ir aktīvs]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  raksti /F[N] lai sāktu šo fāzi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Standarta auto-fāzes (jau definētas sistemā)

Šīs fāzes sistēma auto-piešķir no EXTRACT — nav jāizveido manuāli:

| Fāze | Triggeris | Loma |
|------|-----------|------|
| F6 | ecommerce._active = true | E-Commerce Conversion Specialist (Shopify/Amazon standarti) |
| F7 | email_marketing aktīvs | Email Funnel Specialist (Klaviyo/Mailchimp metodika) |
| F8 | existing_systems ≠ tukšs | Integration Architect (Zapier/Stripe API standarti) |
| F9 | PROJECT_TYPE = saas_platforma | SaaS Product Strategist (Intercom/Linear standarti) |
| F10 | PROJECT_TYPE = mobile_app | App Flow Architect (Spotify/Airbnb UX patterns) |
