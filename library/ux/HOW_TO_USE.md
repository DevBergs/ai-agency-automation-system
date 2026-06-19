# UX Library — Lietotāja pieredzes arhitektūra

**Aģents:** `agents/ux/ux-architect.md` (F2)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/ux/
├── HOW_TO_USE.md
│
├── navigation/           ← Nav pattern un struktūras
│   ├── nav_patterns.md       (sticky, mega-menu, hamburger, sidebar — kad katrs)
│   └── breadcrumb_logic.md   (kad vajag, e-commerce specifika)
│
├── flows/                ← Lietotāju plūsmas
│   ├── checkout_flow.md      (1-page vs multi-step, progress indicators)
│   ├── onboarding_flow.md    (SaaS: empty state, first value, activation)
│   └── form_patterns.md      (labākie formu UX principi, kļūdu apstrāde)
│
├── information_arch/     ← Informācijas arhitektūra
│   ├── content_hierarchy.md  (virsrakstu struktūra, scanning patterns — F/Z)
│   └── sitemap_templates.md  (veidnes: portfolio, e-commerce, SaaS, pakalpojumi)
│
└── mobile/               ← Mobile-first apsvērumi
    └── touch_targets.md      (izmēri, spacing, thumb zone)
```

---

## Kā papildināt

Jauns UX pattern (atklāts projektos vai pētījumos):
1. Atbilstošā kategorijā → `Edit` (pievieno)
2. Ja jauns pattern tips → jauna apakšmape
3. Pievienot: "Kad izmantot", "Kad NEizmantot", piemērs

## Atlases loģika (nākotnē)

```
blueprint → PROJECT_TYPE + ECOMMERCE + PAGES →
  checkout     → flows/checkout_flow
  SaaS         → flows/onboarding_flow
  katalogs     → information_arch/sitemap_templates
  mobile-heavy → mobile/touch_targets
```
