# SaaS Library — SaaS produktu stratēģija

**Aģents:** `agents/saas/saas-strategist.md` (F9)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/saas/
├── HOW_TO_USE.md
│
├── pricing/              ← Cenu lapas un stratēģija
│   ├── pricing_models.md     (freemium, trial, seat-based, usage-based — kad katrs)
│   └── pricing_page.md       (tiers struktūra, feature comparison table, FAQ)
│
├── onboarding/           ← Lietotāju uzņemšana
│   ├── onboarding_flows.md   (empty state, first value, activation milestones)
│   └── trial_to_paid.md      (konversijas taktika — in-app nudges, emails)
│
├── retention/            ← Lietotāju saglabāšana
│   ├── churn_prevention.md   (churn signāli, re-engagement taktika)
│   └── usage_analytics.md    (ko mērīt, kādas events izsekot)
│
└── growth/               ← Izaugsmes mehānismi
    ├── viral_loops.md        (referral, share, invite flows)
    └── product_led.md        (PLG principi — pašapkalpošanās, upgrade triggers)
```

---

## Kā papildināt

Pēc SaaS projektu pieredzes:
1. Cenu taktika kas strādā LV/EU tirgū → `pricing/`
2. Onboarding pattern kas palielina aktivāciju → `onboarding/`
3. Retention mehānismi → `retention/`

## Atlases loģika (nākotnē)

```
blueprint → SAAS_MODEL + AUDIENCE →
  freemium       → pricing/pricing_models + onboarding/trial_to_paid
  seat-based B2B → pricing/pricing_page + retention/churn_prevention
  PLG            → growth/product_led + onboarding/onboarding_flows
```
