# Library — Modulāro resursu centrs

Vienota bibliotēka visiem aģentiem. Katrai aģentu specialitātei — sava apakšmape.
**Princips:** aģents lasa tikai vajadzīgos moduļus, nevis visu mapi.

---

## Struktūra

```
library/
├── HOW_TO_USE.md        ← šis fails
│
├── design/              ← F5  Dizaina sistēma (stili, layouts, motion)
├── ecommerce/           ← F6  E-commerce (store types, payments, delivery)
├── legal/               ← —   Juridiskā sistēma (līgumi, politikas, compliance)
│
├── strategy/            ← F1  Konversijas stratēģija (USP, CTA, personas)
├── ux/                  ← F2  UX arhitektūra (nav, flow, IA)
├── copy/                ← F3  Tekstu rakstīšana (headlines, voice, sections)
├── tech/                ← F4  Tehnoloģija un SEO (stacks, hosting, perf)
├── email/               ← F7  E-pasta mārketings (sequences, templates)
├── integration/         ← F8  Integrācijas (API, webhooks, 3rd party)
├── saas/                ← F9  SaaS stratēģija (pricing, onboarding, growth)
└── mobile/              ← F10 App un PWA (mobile UI, PWA, app store)
```

Katra mape satur `HOW_TO_USE.md` — plānoto struktūru un atlases loģiku.
Apakšmapes un faili parādās laika gaitā projektu pieredzes rezultātā.

---

## Kā katrs aģents izmanto bibliotēku

| Aģents | Bibliotēka | Statuss |
|--------|-----------|---------|
| F1 Strategy | `library/strategy/` | Iestrāde |
| F2 UX | `library/ux/` | Iestrāde |
| F3 Copy | `library/copy/` | Iestrāde |
| F4 Tech | `library/tech/` | Iestrāde |
| F5 Design | `library/design/` | Aktīva |
| F6 E-Commerce | `library/ecommerce/` | Aktīva |
| F7 Email | `library/email/` | Iestrāde |
| F8 Integration | `library/integration/` | Iestrāde |
| F9 SaaS | `library/saas/` | Iestrāde |
| F10 Mobile | `library/mobile/` | Iestrāde |
| Legal | `library/legal/` | Aktīva |

---

## Pievienot jaunu bibliotēku

Kad izveidota jauna aģentu specialitāte:
1. `mkdir library/[specialitāte]/`
2. Izveidot `library/[specialitāte]/HOW_TO_USE.md` (index + atlases loģika)
3. Pievienot atsauci šim failam
4. Atjaunināt `CLAUDE.md` ja ir jauna komanda
