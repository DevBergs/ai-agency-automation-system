# AIOS DEVELOP — Sistēmas ceļvedis
> Viens dokuments. Viss ko vajag zināt.

---

## 1. KAS IR ŠIS PROJEKTS

AI darba process tīmekļa projektu izveidei. Klients aizpilda anketu → sistēma ģenerē blueprint → Claude Code izpilda fāzes secīgi → gatavs kods, piedāvājums, nodošana.

**Anketa:** `http://localhost:3000`
**Serveris (live):** `https://www.aios.lv`
**Admin panelis:** `https://www.aios.lv/admin/`

---

## 2. DARBA PLŪSMA

```
KLIENTS                          TU (Claude Code)
───────                          ────────────────
Aizpilda anketu                  node app/server.js
  ↓                                ↓
blueprint.json                   /BOOT  ← ielādē blueprint sesijā
  ↓                                ↓
[automātiski]                    /F1    ← Konversijas stratēģija
                                 /F2    ← UX arhitektūra
                                 /F3    ← Teksti (copy)
                                 /F3.5  ← Valodas QA
                                 /F4    ← Tehnoloģija + SEO
                                 /F5    ← UI dizains (HTML/CSS/JS)
                                 /F6–F10 ← auto (e-commerce, e-pasts u.c.)
                                 /PRICE  ← Cenas
                                 /PROPOSAL ← PDF piedāvājums
                                 /FINAL    ← Gala dokuments
                                 /HANDOFF  ← Nodošanas instrukcija

VAI visu uzreiz: /AUTO
```

**Ātrais sākums:**
```bash
node app/server.js          # palaid serveri
# → http://localhost:3000   # aizpildi anketu
claude                      # atver Claude Code
/BOOT                       # ielādē projektu
```

---

## 3. FAILU STRUKTŪRA

```
AI_OS_2.0/
│
├── GUIDE.md              ← ŠIS FAILS — sāc šeit
├── CLAUDE.md             ← Engine noteikumi (Claude lasa automātiski)
├── CHANGELOG.md          ← Versiju vēsture
├── SATURS.md             ← Failu karte (detalizēta)
│
├── app/                  ← LOKĀLAIS SERVERIS (izstrāde)
│   ├── server.js         ← Node.js serveris (localhost:3000)
│   ├── anketa.html       ← Anketa (klienta forma)
│   ├── guide.html        ← Palīgs anketas aizpildīšanai
│   ├── app.js            ← Anketas loģika
│   ├── style.css         ← Stils
│   ├── config.js         ← ENV: 'local' | 'production'  ⚠️
│   ├── track.js          ← Analytics tracker
│   └── admin.html        ← Lokālais admin (PIN: aios2026)
│
├── brand/
│   └── index.html        ← Frontpage (aios.lv)
│
├── deploy/               ← SERVERIS (produkcija)
│   ├── build.sh          ← Sagatavo deploy/aios/ mapei ← IZMANTO ŠO
│   ├── aios/             ← Gatavs upload (pēc build.sh)
│   ├── api/              ← PHP endpointi (form, pdf, track, upload)
│   ├── admin/            ← PHP admin panelis
│   └── DEPLOY.md         ← Pilnas deploy instrukcijas
│
├── agents/               ← AĢENTU DEFINĪCIJAS
│   ├── design/           ← chief, layout, color, motion, component
│   ├── strategy/         ← conversion-strategist
│   ├── ux/               ← ux-architect
│   ├── copy/             ← copywriter, F3_5_language_qa
│   ├── tech/             ← tech-architect
│   ├── ecommerce/        ← ecommerce-specialist
│   ├── email/            ← email-specialist
│   ├── legal/            ← legal-specialist
│   ├── saas/             ← saas-strategist
│   ├── integration/      ← integration-architect
│   └── mobile/           ← app-architect (F10) · ios-architect (F11) · appstore-agent (F12)
│
├── .claude/
│   ├── commands/         ← Komandu definīcijas (/BOOT, /F1–F10...)
│   ├── agents/
│   │   ├── QUALITY.md    ← Quality gate (pēc katras fāzes)
│   │   ├── DEBUG.md      ← Debug aģents
│   │   └── BUG_PATTERNS.md ← Zināmās kļūdas + checklist  ← LASI
│   └── VARS.md           ← Standarti, quality kritēriji
│
├── library/              ← ZINĀŠANU BĀZE (F-fāzes lasa šeit)
│   ├── HOW_TO_USE.md     ← Library master index
│   ├── design/           ← Stili, layouts, motion, komponenti, hero...
│   ├── ecommerce/        ← Veikalu tipi, maksājumi, drošība
│   ├── legal/            ← Līgumi, politikas, GDPR
│   ├── email/            ← E-pasta marketing
│   ├── tech/             ← Hosting, SEO, rīki
│   └── [strategy/ux/copy/saas/integration/mobile]/
│
├── registry/
│   └── agents.json       ← Aģentu reģistrs (trigeri + aktivizācija)
│
├── prompts/              ← Izpildes promti (F1–F5, HANDOFF) + ios/ (F4/F11/F12)
├── docs/                 ← Dokumentācija
│   ├── START.md          ← Uzstādīšana
│   ├── COMMANDS.md       ← Komandu apraksti
│   ├── AGENTS.md         ← Aģentu reference
│   ├── VARIABLES.md      ← Blueprint shēma
│   └── engine/           ← Engine iekšējā arhitektūra
│
└── pricing/
    └── pricing.md        ← Cenu politika
```

---

## 4. KOMANDU KARTĪTE

| Komanda | Ko dara | Kad |
|---|---|---|
| `/BOOT` | Ielādē blueprint.json sesijā | Katra sesijas sākumā |
| `/EXTRACT` | Parsē anketu → blueprint.json | Ja nav automātisks |
| `/F1` | Konversijas stratēģija | Pēc BOOT |
| `/F2` | UX arhitektūra | Pēc F1 |
| `/F3` | Teksti (copywriting) | Pēc F2 |
| `/F3.5` | Valodas QA (latviešu) | Pēc F3 |
| `/F4` | Tehnoloģija + SEO | Pēc F3.5 |
| `/F5` | UI dizains (HTML/CSS/JS) | Pēc F4 |
| `/F6` | E-Commerce | Auto (ja ecommerce) |
| `/F7` | E-pasta funnels | Auto (ja email_marketing) |
| `/F8` | Integrācijas | Auto (ja integrations) |
| `/F9` | SaaS stratēģija | Auto (ja saas) |
| `/F10` | App arhitektūra | Auto (ja mobile_app vai ios_native_app) |
| `/F11` | iOS arhitektūra (SwiftUI/UIKit) | Auto (ja ios_native_app) |
| `/F12` | App Store submission | Auto (ja ios_native_app, pēc F11) |
| `/APPSTORE` | Pre-release checklist | Pirms katra App Store release |
| `/PRICE` | Cenu aprēķins | Pēc F5/Fx |
| `/PROPOSAL` | PDF piedāvājums | Pēc PRICE |
| `/FINAL` | Gala dokuments | Pēc PROPOSAL |
| `/HANDOFF` | Nodošanas instrukcija | Pēc FINAL |
| `/AUTO` | Viss uzreiz | Kad nav jāapstiprina |
| `/CHECK` | Validācija | Jebkurā brīdī |
| `/AUDIT` | Esošas lapas analīze | Redesign projekti |
| `/QUICK-AUDIT` | Ātra audita | Pārbaude bez redesign |
| `/CAPTURE` | Dizaina bibliotēkas papildināšana | Kad atrodi labu dizainu |
| `/NEW-DEPT` | Pievieno jaunu aģentu | Jaunam projekta tipam |

---

## 5. AĢENTU SISTĒMA

```
registry/agents.json   ← reģistrē visus aģentus ar trigeriem
        ↓
orchestrator.js        ← nolasa blueprint → aktivizē vajadzīgos
        ↓
agents/[dept]/[id].md  ← ekspertīzes definīcija (kas jādara)
        ↓
prompts/F[N]_*.txt     ← izpildes promts (kā to darīt)
        ↓
library/[dept]/        ← zināšanas (stili, paterņi, moduļi)
```

**F5 dizains specifiska loģika:**
```
chief_agent.md  → 6 soļi (arhitektūra → stils → layout → hero → motion → komponenti)
      ↓
layout_agent.md → HTML sekciju kods no library/design/section_patterns/
color_agent.md  → CSS tokens no library/design/specialists/
motion_agent.md → animācijas no library/design/motion_patterns/
component_agent.md → UI komponenti no library/design/components/
```

---

## 6. DEPLOY (serveris)

```bash
# 1. Sagatavo
./deploy/build.sh
# → izveido deploy/aios/ ar visiem failiem
# → automātiski nomaina config.js uz ENV='production'

# 2. ZIP un augšupielādē
cd deploy && zip -r aios.zip aios/
# cPanel → public_html/ → Upload aios.zip → Extract

# 3. phpMyAdmin — izpildi SQL migrāciju (skatīt deploy/DEPLOY.md)
```

**Svarīgi:** `deploy/api/db.php` — aizpildi DB_PASS pirms build.sh

Pilnas instrukcijas: [deploy/DEPLOY.md](deploy/DEPLOY.md)

---

## 7. PROJEKTA INSTANCE

Katrs projekts dzīvo `~/Documents/Web/[slug]/`:

```
[slug]/
├── blueprint.json       ← viss par projektu
├── WORKFLOW.md          ← komandu secība ar checkboxiem
├── activation_map.json  ← orchestrator aktivizētie aģenti
├── F1.md – F[N].md      ← fāžu izvades
├── [slug]-proposal.pdf  ← piedāvājums klientam
├── public/              ← gatavs kods → hosting
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
└── server/              ← backend kods
    ├── api/
    └── admin/
```

---

## 8. KĻŪDU PREVENCIJA

Pirms katra jauna projekta un deploy — pārbaudi:
→ [.claude/agents/BUG_PATTERNS.md](.claude/agents/BUG_PATTERNS.md)

**Biežākās kļūdas:**
- `config.js` — `ENV='local'` lokāli, `'production'` tikai serverī
- DB kolonnu migrācija jāizpilda PIRMS PHP failu augšupielādes
- cPanel nevar uploadot mapi — izmanto `build.sh` + ZIP
- Instagram/Facebook trafiks bez UTM izskatās kā "tiešs"
- Anketas ID maiņa → jāatjaunina `renderReview()` + `setAnswer()` + `generate()`

---

## 9. KUR MEKLĒT KO

| Vajadzība | Kur iet |
|---|---|
| Saprast kā sākt | `docs/START.md` |
| Komandu apraksti | `docs/COMMANDS.md` |
| Aģentu reference | `docs/AGENTS.md` |
| Blueprint lauki | `docs/VARIABLES.md` |
| Engine iekšēji | `docs/engine/` |
| Dizaina stili/paterņi | `library/design/TAXONOMY.md` |
| E-commerce modulis | `library/ecommerce/HOW_TO_USE.md` |
| Juridiskā bibliotēka | `library/legal/HOW_TO_USE.md` |
| Cenas | `pricing/pricing.md` |
| Deploy instrukcija | `deploy/DEPLOY.md` |
| Zināmās kļūdas | `.claude/agents/BUG_PATTERNS.md` |
| Quality standarti | `.claude/VARS.md` |
| Versiju vēsture | `CHANGELOG.md` |
| Dizaina uzdevums | `brand/` → `brand/index.html` (frontpage) |

---

## 10. ATMIŅA (starp sesijām)

Claude saglabā kontekstu `~/.claude/projects/.../memory/`:
- `MEMORY.md` — indekss (tiek ielādēts automātiski)
- `feedback_*.md` — kļūdas un korekcijas
- `project_*.md` — projekta stāvoklis
- `user_*.md` — preferences

Ja vēlies, lai Claude atceras kaut ko specifisko: "atceries, ka..."
