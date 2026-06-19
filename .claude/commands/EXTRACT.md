Izpildi /EXTRACT komandu saskaņā ar claude.md instrukcijām.

1. Lasi aizpildīto `docs/engine/blueprint_engine.md` anketu (Q0–Q26 + EC1–EC11 ja aktīvs)
2. Izvelc projekta nosaukumu no Q0a → ģenerē slug (maziem burtiem, atstarpes → `-`)
3. Nosaki projekta **bāzes ceļu** pēc `PROJECT_TYPE`:

   | PROJECT_TYPE | Bāzes ceļš |
   |---|---|
   | `ios_app`, `mobile_app` | `~/Documents/App/[slug]/` |
   | visi pārējie (web) | `~/Documents/Web/[slug]/` |

   **Web projekta** struktūra (`~/Documents/Web/[slug]/`):
   ```
   ├── public/              ← Frontend: augšupielādē uz hosting public_html
   │   ├── assets/
   │   │   ├── images/
   │   │   └── fonts/
   │   └── [tukšs — F2 izveido index.html, F5 izveido style.css]
   └── server/
       ├── api/
       ├── admin/
       ├── data/
       └── uploads/
   ```
   Bash (web):
   ```
   mkdir -p "$HOME/Documents/Web/[slug]/public/assets/images"
   mkdir -p "$HOME/Documents/Web/[slug]/public/assets/fonts"
   mkdir -p "$HOME/Documents/Web/[slug]/server/api"
   mkdir -p "$HOME/Documents/Web/[slug]/server/admin"
   mkdir -p "$HOME/Documents/Web/[slug]/server/data"
   mkdir -p "$HOME/Documents/Web/[slug]/server/uploads"
   ```

   **App projekta** struktūra (`~/Documents/App/[slug]/`):
   ```
   ├── xcode/               ← Xcode projekts (F11 izveido)
   ├── assets/              ← App ikonas, splash, attēli
   ├── docs/                ← F11, F12 izvades dokumenti
   └── server/              ← Tikai ja backend ≠ none
       └── api/
   ```
   Bash (app):
   ```
   mkdir -p "$HOME/Documents/App/[slug]/xcode"
   mkdir -p "$HOME/Documents/App/[slug]/assets"
   mkdir -p "$HOME/Documents/App/[slug]/docs"
   ```

   Piezīme: `$HOME` vienmēr ir definēts. Nekad nelietot BASE mainīgo —
   Bash rīks katru izsaukumu sāk no nulles, mainīgie netiek saglabāti.
4. Izveido `~/Documents/[App vai Web]/[slug]/blueprint.json` ar:
   - Visām aizpildītajām anketas atbildēm
   - `ECOMMERCE_CONFIG._active: true` ja PROJECT_TYPE = fizisks_produkts, citādi `false`
   - `REDESIGN_CONTEXT._active: true` ja Q0e = redesign, citādi `false`
   - `PHASE_RESOURCES` ar tukšiem laukiem F1–F5 (resources: [], extra_requirements: "")
5. Paziņo lietotājam rezultātu

---

## ORCHESTRATOR — PHASE_PLAN ģenerēšana

Pēc blueprint.json izveides, **automātiski** izpildi šo analīzi:

### Pamata fāzes (VIENMĒR aktīvas)
```
F1 — Conversion Strategy
F2 — UX Architecture
F3 — Copywriting
F4 — Technology & SEO
F5 — UI Design
```

### Auto-pievienoto fāžu trigger tabula

Pārbaudi katru nosacījumu blueprint.json:

| Nosacījums | Auto-fāze | Aģenta Loma |
|-----------|-----------|-------------|
| `REDESIGN_CONTEXT._active = true` | AUDIT | Existing Website Analyst (izpilda pirms F1) |
| `ECOMMERCE_CONFIG._active = true` | F6 | E-Commerce Conversion Specialist |
| `EMAIL_CONFIG.platform ≠ nav` vai `email_marketing = true` | F7 | Email Funnel Specialist |
| `TECH_REQUIREMENTS.existing_systems ≠ ""` | F8 | Integration Architect |
| `PROJECT_TYPE = saas_platforma` | F9 | SaaS Product Strategist |
| `PROJECT_TYPE = mobile_app` | F10 | App Flow Architect |
| `PROJECT_TYPE = ios_native_app` | F10 | App Flow Architect (iOS extended) |
| `PROJECT_TYPE = ios_native_app` | F11 | iOS Architecture Specialist |
| `PROJECT_TYPE = ios_native_app` | F12 | App Store Submission Agent |
| `PROJECT_TYPE = ios_native_app` | — | F5 IZLAISTS (nav web faili) |

Katram aktīvam nosacījumam → pievieno fāzi ar nākamo pieejamo numuru (F6, F7, utt.) un pievieno pamatojumu.

### Saglabā PHASE_PLAN blueprint.json

Pievieno `PHASE_PLAN` lauku:

```json
"PHASE_PLAN": {
  "phases": ["F1", "F2", "F3", "F4", "F5"],
  "auto_added": {},
  "custom": [],
  "current_phase": null,
  "completed": []
}
```

Piemērs ar auto-fāzēm:
```json
"PHASE_PLAN": {
  "phases": ["F1", "F2", "F3", "F4", "F5", "F6", "F7"],
  "auto_added": {
    "F6": "ECOMMERCE_CONFIG._active = true",
    "F7": "EMAIL_CONFIG.platform = klaviyo"
  },
  "custom": [],
  "current_phase": null,
  "completed": []
}
```

---

## REQUIREMENTS ROUTER — Brīvo lauku automātiskā sadalīšana

Pēc PHASE_PLAN ģenerēšanas, **automātiski** skenē visus brīvteksta laukus blueprint.json
un pievieno tos atbilstošās fāzes `PHASE_RESOURCES.F[N].extra_requirements`.

### Lauki ko skenē

| Blueprint lauks | Apraksts |
|-----------------|----------|
| `TARGET_PROFILE.core_problem` | Klienta galvenā problēma (brīvteksts) |
| `OFFER_STRUCTURE.core_outcome` | Galvenais rezultāts (brīvteksts) |
| `COMPETITION_MAP.differentiators` | Diferenciācijas apraksts |
| `DESIGN_DIRECTION.inspiration_refs` | Iedvesmas piezīmes |
| `DESIGN_DIRECTION.design_exclusions` | Dizaina izslēgumi |
| `DESIGN_DIRECTION.figma_url` | Figma faila URL (ja klients nodod dizainu) → F5 automātiski ielādē tokenu kopu |
| `ECOMMERCE_CONFIG.custom_requirements` | EC11 brīvais lauks |
| `SECTION_NOTES.*` | Anketas sadaļu papildu piezīmes |
| `CLIENT_FILES` | Augšupielādētie faili (logo, brenda grāmata utt.) |
| Jebkurš cits brīvteksta lauks ar saturu | |

### Maršrutēšanas noteikumi

Katru teksta fragmentu klasificē pēc satura:

| Ja teksts satur | → Fāze | Iemesls |
|-----------------|--------|---------|
| stratēģija, pozicionēšana, konkurenti, piedāvājums, cena, mērķis, klients | F1 | Conversion Strategy |
| struktūra, navigācija, lapas, sadaļas, flow, lietotājs, UX, funnel | F2 | UX Architecture |
| teksts, copywriting, nosaukums, sauklis, saturs, valoda, tonis, vēstījums | F3 | Copywriting |
| tehnoloģija, platforma, ātrums, SEO, API, integrācija, hosting, drošums | F4 | Technology & SEO |
| dizains, vizuāls, krāsas, fonts, stils, logo, brends, attēli, animācija | F5 | UI Design |
| veikals, produkts, checkout, piegāde, maksājums, katalogs, grozs | F6 (ja aktīvs) | E-Commerce |
| e-pasts, newsletter, Klaviyo, automation, sekvence, mārketings | F7 (ja aktīvs) | Email Funnel |
| swift, swiftui, uikit, xcode, firebase, core data, keychain, spm | F11 (ja ios_native_app) | iOS Architecture |
| app store, screenshots, aso, apple review, metadata, submission, testflight | F12 (ja ios_native_app) | App Store Submission |

Viens teksts var nonākt vairākās fāzēs ja attiecas uz vairākām.

### Darbība

```
Katram atrast teksta fragmentam:
  1. Klasificē → F[N]
  2. Ja PHASE_RESOURCES.F[N].extra_requirements = "" → ieraksti tekstu
     Ja jau ir saturs → pievieno ar " | " atdalītāju
  3. Pieraksti kāds lauks tika pievienots kurai fāzei

Saglabā atjaunināto blueprint.json
```

### Paziņojums par routing rezultātu

Pēc routinga izvadi kompaktu kopsavilkumu:
```
REQUIREMENTS ROUTER:
  F1 ← [lauks: īss apraksts]
  F3 ← [lauks: īss apraksts]
  F5 ← [lauks: īss apraksts]
  [vai "Nav brīvteksta → PHASE_RESOURCES paliek manuāli aizpildāmi"]
```

---

## REDESIGN paziņojums

Ja `REDESIGN_CONTEXT._active = true`, pievieno WORKFLOW.md sākumā:
```
⚠️  REDESIGN projekts — Pirms F1 izpildi /AUDIT
    URL: [REDESIGN_CONTEXT.existing_url]
    Problēmas: [problems]
    Ko mainīt: [change_priority]
```

---

## WORKFLOW.md — Projekta špikeris

Pēc REQUIREMENTS ROUTER, izveido `~/Documents/Web/[slug]/WORKFLOW.md` — projekta komandu secība.

Saturs ir **dinamisks** — balstīts uz PHASE_PLAN.phases un auto_added:

```markdown
# [PROJEKTA_NOSAUKUMS] — Darba secība

## Fāzes
- [ ] /F1 — Conversion Strategy (pozicionēšana, mērķauditorija, vēstījums)
- [ ] /F2 — UX Architecture (lapas struktūra + public/index.html wireframe)
- [ ] /F3 — Copywriting (teksti + HTML aizpildīts)
- [ ] /F4 — Technology & SEO (meta, schema.org, hosting plāns)
- [ ] /F5 — UI Design (style.css + script.js → gatavs priekšskatījums)
[← Ja F6 aktīvs: - [ ] /F6 — E-Commerce (katalogs, checkout, maksājumi)]
[← Ja F7 aktīvs: - [ ] /F7 — Email Funnel (opt-in, welcome sekvence, GDPR)]
[← Ja F8 aktīvs: - [ ] /F8 — Integration (API savienojumi, webhook dizains)]
[← Ja F9 aktīvs: - [ ] /F9 — SaaS Strategy (onboarding, pricing, retention)]
[← Ja F10 aktīvs: - [ ] /F10 — Mobile App (flow, navigation, App Store)]
[← Ja ios_native_app: - [ ] /F10 — App Flow (iOS extended — native navigation, SF Symbols)]
[← Ja ios_native_app: - [ ] /F11 — iOS Architecture (SwiftUI/UIKit, MVVM, backend, Xcode)]
[← Ja ios_native_app: - [ ] /F12 — App Store Submission (metadata, screenshots, compliance)]

## Piedāvājums
- [ ] /PRICE — Aprēķina projekta cenu
- [ ] /PROPOSAL — Ģenerē PDF piedāvājumu klientam

## Noslēgums
- [ ] /FINAL — Gala apkopojums direktoram
- [ ] /HANDOFF — Handoff dokumentācija klientam

---
📁 Blueprint: blueprint.json
🌐 Priekšskatījums: public/index.html (atvērt ar Live Server pēc /F2)
📅 Izveidots: [DATUMS]
```

**Dinamiski noteikumi:**
- Iekļauj tikai fāzes, kas ir `PHASE_PLAN.phases` sarakstā
- Ja `auto_added.F6` → pievieno F6 rindu ar pamatojumu komentārā
- Aizvieto `[PROJEKTA_NOSAUKUMS]` ar blueprint.json `PROJECT_INFO.name`
- Aizvieto `[DATUMS]` ar šodienas datumu (YYYY-MM-DD)

Write `~/Documents/Web/[slug]/WORKFLOW.md`

---

## Gala Paziņojums Direktoram

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ✅ PROJEKTS "[Nosaukums]" IZVEIDOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  📁 ~/Documents/Web/[slug]/blueprint.json

  PROJEKTA FĀŽU PLĀNS
  ──────────────────────────────────────────────
  ✦ F1 — Conversion Strategy
  ✦ F2 — UX Architecture
  ✦ F3 — Copywriting
  ✦ F4 — Technology & SEO
  ✦ F5 — UI Design
  [+ auto-pievienotās fāzes ja ir]

  AUTO-PIEVIENOTĀS FĀZES:
  [Saraksts ar pamatojumu, vai "Nav — projekts izmanto pamata F1–F5"]

  AUTO-SADALĪTĀS PRASĪBAS:
  [Requirements Router kopsavilkums — kādi lauki nonāca kurā fāzē]
  [vai "Nav brīvteksta lauku"]

  ──────────────────────────────────────────────
  📋 PHASE_RESOURCES.F[N].extra_requirements aizpildīti automātiski
  📄 WORKFLOW.md izveidots — komandu secība kā špikeris projektā
  🚀 Nākamais solis: atver ~/Documents/Web/[slug]/ VS Code → /F1 vai /AUTO
     (komandas pieejamas jebkurā mapē — globāli instalētas ~/.claude/commands/)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
