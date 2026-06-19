# Legal Library — Juridisko resursu centrs

**Iekšējs fails — tikai izstrādātājam.**
Aģents lasa tikai vajadzīgos moduļus, pamatojoties uz blueprint.json.

---

## Struktūra

```
library/legal/
├── HOW_TO_USE.md             ← šis fails
│
├── contracts/                ← līgumu veidnes
│   ├── service_agreement.md  ← pamatlīgums (visi projekti)
│   ├── retainer_agreement.md ← uzturēšanas abonements
│   └── ecommerce_addendum.md ← pielikums e-commerce projektiem
│
├── policies/                 ← publiskās politikas (klientam nodot)
│   ├── privacy_policy.md     ← Privātuma politika (GDPR obligāts)
│   ├── terms_of_service.md   ← Lietošanas noteikumi
│   ├── return_policy.md      ← Atgriešanas politika (e-commerce)
│   └── cookie_policy.md      ← Sīkdatņu politika
│
└── compliance/               ← atbilstības dokumentācija
    ├── gdpr_checklist.md     ← GDPR izpildes saraksts
    └── eu_ecommerce.md       ← ES e-commerce likumu prasības
```

---

## Atlases loģika (Legal Specialist aģents)

```
blueprint.json →

VIENMĒR:
  contracts/service_agreement.md
  policies/privacy_policy.md
  policies/terms_of_service.md
  compliance/gdpr_checklist.md

JA ecommerce._active = true:
  + contracts/ecommerce_addendum.md
  + policies/return_policy.md
  + compliance/eu_ecommerce.md

JA retainer = true:
  + contracts/retainer_agreement.md

JA analytics vai marketing:
  + policies/cookie_policy.md
```

---

## Dokumentu kategorijas

### [KLIENTAM nodot] — publiskās politikas
- `privacy_policy.md` — pielāgot ar uzņēmuma datiem, publicēt mājaslapā
- `terms_of_service.md` — pielāgot ar pakalpojumu aprakstu
- `return_policy.md` — pielāgot ar atgriešanas noteikumiem
- `cookie_policy.md` — pielāgot ar izmantotajiem rīkiem

### [IEKŠĒJI] — izstrādātāja līgumi
- `service_agreement.md` — izstrādātājs ↔ klients paraksta pirms darba
- `retainer_agreement.md` — mēneša uzturēšanas abonements
- `ecommerce_addendum.md` — papildu atbildību sadalījums e-commerce

### [IEKŠĒJI] — atbilstības pārbaude
- `gdpr_checklist.md` — pārbaudīt pirms publicēšanas
- `eu_ecommerce.md` — ES direktīvas prasības

---

## Svarīgi noteikumi

1. **Visi dokumenti ir veidnes** — vienmēr jāpielāgo konkrētam projektam
2. **Juridiskā pārbaude** — sarežģītos gadījumos ieteicama advokāta konsultācija
3. **Latviešu likumi** — veidnes balstītas LV + ES tiesību sistēmā
4. **Versiju kontrole** — politikas datēt ar "Pēdējo atjauninājumu" rindkopā
5. **NEKAD** neizmantot veidni bez pielāgošanas — uzņēmuma nosaukums, adrese, kontakti OBLIGĀTI
