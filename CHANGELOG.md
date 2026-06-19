# AI_OS 2.0 — Izmaiņu žurnāls

Šis fails automātiski tiek papildināts pie katras sistēmas atjaunināšanas reizes.

## v4.72.0 — 2026-03-24

### Deploy: Rediģējams paraksts + transparents klienta e-pasts ar cenu kopsavilkumu

#### DB migrācija (jauna tabula)
```sql
CREATE TABLE aios_settings (setting_key VARCHAR(64) NOT NULL PRIMARY KEY, setting_value MEDIUMTEXT NOT NULL, updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

#### Izmainīts
- `deploy/aios/admin/index.php`
  - Jauns tab "Iestatījumi" ar paraksta HTML redaktoru + live priekšskatījums
  - `load_signature()` + `save_setting()` — paraksts saglabāts `aios_settings` tabulā
  - Compose formā — paraksta priekšskatījums no DB (nevis hardcoded teksts)
  - "Atjaunot noklusēto" poga — atjauno DEFAULT_SIGNATURE_HTML
- `deploy/aios/api/form.php`
  - `calculate_scope()` — PHP Scope Engine: tier, bāze, addoni, multiplikatori
  - `build_client_email_html()` — pilns cenu kopsavilkums: ~TOTAL €, cenu sadalījums, kas iekļauts, nākamie soļi ar konkrētām summām
  - Klienta e-pasts ielādē parakstu no `aios_settings` DB
  - Klienta e-mail adrese ņemta no `CONTACT.email` (korektā blueprint lauks)
- `deploy/DEPLOY.md` — `aios_settings` tabulas SQL pievienots

---

## v4.71.0 — 2026-03-24

### Deploy: Admin panelis — e-pasta pielikumi, paraksts, cPGuard, PDF upload

#### Jaunie faili (1)
- `deploy/aios/admin/.htaccess` — ModSecurity/cPGuard izslēgts admin mapei (SecRuleEngine Off)

#### Izmainīts
- `deploy/aios/api/form.php`
  - Admin paziņojuma e-pasts → HTML ar projekta kopsavilkumu + blueprint JSON pielikums
  - Klienta apstiprinājuma e-pasts → automātiski nosūtīts ja klients norādīja e-pastu
  - Jauns MIME multipart sūtītājs `aios_send_mail()` ar pielikumu atbalstu
- `deploy/aios/admin/index.php`
  - `ADMIN_SIGNATURE_HTML` + `ADMIN_SIGNATURE_TEXT` konstantes
  - E-pasta sūtītājs → MIME multipart ar HTML + pielikumu atbalstu
  - Compose forma → `enctype="multipart/form-data"` + `email_attach[]` file input
  - Paraksta priekšskatījums compose formā
  - PDF poga → divi stāvokļi: `PDF ↓` (zaļš, ja augšupielādēts) / `PDF ↑` (upload file picker)
  - `pdf_token` kolonna SQL query + fallback ja vēl nav DB

#### DB migrācija (ja vēl nav izpildīta)
```sql
ALTER TABLE aios_projects ADD COLUMN IF NOT EXISTS pdf_token VARCHAR(64) DEFAULT NULL;
```

---

## v4.70.0 — 2026-03-24

### Jauns: iOS Native App Agency — F11 + F12 aģenti + pilna pipeline

#### Jaunie faili (11)
- `agents/mobile/ios-architect.md` — F11 aģents: Senior iOS Engineer (SwiftUI/UIKit, MVVM, Core Data, APNs)
- `agents/mobile/appstore-agent.md` — F12 aģents: App Store Release Manager (ASO, screenshots, compliance)
- `.claude/commands/F11.md` — F11 izpildes komanda
- `.claude/commands/F12.md` — F12 izpildes komanda
- `.claude/commands/APPSTORE.md` — Pre-release App Store checklist komanda
- `prompts/F11_ios_arch.txt` — iOS arhitektūras ekspertīzes prompt
- `prompts/F12_appstore.txt` — App Store submission prompt
- `prompts/F4_ios_tech.txt` — iOS tech stack prompt (aizstāj F4 web versiju iOS projektiem)
- `library/mobile/ios/HOW_TO_USE.md` — iOS bibliotēkas navigācijas indekss
- `library/mobile/ios/architecture/swiftui_vs_uikit.md` — lēmumu matrica SwiftUI vs UIKit
- `library/mobile/ios/appstore/review_guidelines_lv.md` — Top 15 noraidījumu iemesli LV

#### Modificēti faili (10)
- `registry/agents.json` — F10 trigger paplašināts uz ios_native_app; pievienoti F11 + F12 ieraksti
- `docs/blueprint_data_schema.json` — `PROJECT_TYPE._options` + jauns `IOS_CONFIG` bloks
- `app/app.js` — Q_TYPE: iOS Native App opcija; IOS_SECTION ar 4 jautājumiem; CHIP_HINTS; rebuildSections()
- `app/guide.html` — iOS Native App opcijas apraksts sadaļā A
- `.claude/commands/EXTRACT.md` — iOS trigeri (F10/F11/F12), REQUIREMENTS ROUTER, WORKFLOW.md template
- `.claude/commands/F2.md` — iOS branch: ģenerē F2_screens.md nevis HTML wireframe
- `.claude/commands/F4.md` — iOS branch: nolasa F4_ios_tech.txt, izlaiž SEO soļus
- `.claude/commands/F10.md` — iOS-specifiski ierobežojumi (TabBar, SF Pro, Dark Mode, safe area)
- `.claude/VARS.md` — F11_Q + F12_Q kritēriji; Auto-Fāžu Trigeri paplašināti
- `claude.md` — CMD: /APPSTORE; FLOW: iOS workflow rinda; AGENT SYSTEM: 13 aģenti

#### iOS pipeline
```
EXTRACT (ios_native_app) → F1 → F2[screens] → F3 → F3.5 → F4[iOS] → F10 → F11 → F12
→ PRICE → PROPOSAL → FINAL → HANDOFF + /APPSTORE
```

---

## v4.62.0 — 2026-03-20

### Jauns: Analytics v2 — pilna pārbūve (track.js + track.php + admin)
- `app/track.js` — v2 rewrite: ierīce (mobile/tablet/desktop), referrer (hostname), UA string
- Auto click tracking: `[data-track]` atribūts → `cta_click` events automātiski
- `beforeunload` → `page_exit` ar `duration` (sekundes lapā)
- `deploy/api/track.php` — v2.1: saglabā device, referrer, user_agent, label, country, city
- IP ģeolokācija (ip-api.com, server-side, 24h failu kešs, tikai `page_view` events)
- Karoga emoji no ISO koda: Unicode regional indicator symbols
- `deploy/admin/index.php` — pilns analytics pārskats: 4 KPI kartes, lapas funnel,
  ierīču sadalījums, pogu klikšķi, per-sesiju timeline (karogs + pilsēta + ierīce + ceļš)
- `brand/index.html` — pievienots `track.js` + `data-track` 4 CTA pogām

### Labots: Anketas renderReview() — ID migrācija
- `app/app.js` `renderReview()` — visi lauku ID laboti (Q0a→Q_name, Q1→Q_TYPE u.c.)
- `setAnswer()` + `generate()` + `submitViaEmail()` — Q_name, PROJECT_META references
- `showSuccess()` — pēc iesniegšanas tīra localStorage + reseto state (forma svaiga)

### Labots: Chip selected vizuālais stāvoklis
- `app/style.css` `.chip-visual.selected` — pilns brand fill + balts teksts
  (iepriekš saplūda ar hover un recommended stāvokļiem)

### Labots: DEPLOY.md servera ceļi
- Visi `/home2/karlsber/aios/` → `/home2/karlsber/public_html/aios/`
- SQL migrācija papildināta ar country + city kolonnām
- Pievienots `track.js` augšupielādes sarakstā

## v4.61.0 — 2026-03-16

### Jauns: ST5 Scroll-Driven Photo Grid Reveal (Motion.js + CSS Subgrid)
- `library/design/motion_patterns/scroll_transitions.md` → ST5 pievienots
- CSS: sticky spacer (240vh), 5-col × 3-row grid, subgrid layers
- Motion.js `motion@11` (NAV GSAP): scroll API, centra foto fullscreen → naturāls
- 3 layers ar scale+fade stagger, katram savs easing (power1/3/4.inOut)

### Izmainīts: WG3 Torus Particle Flow — v2 implementācijas piezīmes
- `library/design/motion_patterns/webgl_3d.md` → WG3 papildināts ar reālās versijas atšķirībām
- Gaismas fons (radial-gradient), torus XY plaknē, manuāla tēmu poga
- angleDistance() flow zone, Math.cbrt() vienmērīgs sadalījums, flatShading rocks

## v4.60.0 — 2026-03-16

### Jauns: WG3 Torus Particle Flow — Gem/Rock InstancedMesh
- `library/design/motion_patterns/webgl_3d.md` — pievienots WG3
- Three.js InstancedMesh: 1800 daļiņas (rocks + gems) torus formā
- MeshPhysicalMaterial: transmission, IOR 1.8, attenuationColor, clearcoat
- Flow zone kas pārvērš rocks par gems ar bulge + float efektu
- 3 tēmas: Obsidian Amber · Deep Sapphire · Dark Emerald (lerp transition 50s)
- PMREM environment map, OrbitControls autoRotate, glowLight seko flow zone

## v4.59.0 — 2026-03-16

### Jauns: Text Hover Effects pakotne (8 varianti)
- `library/design/motion_patterns/text_hover_effects.md`
- TH1 Parallax Zone Shift · TH2 Outline→Fill · TH3 Vertical Zone · TH4 Letter-Spacing Expand
- TH5 Alternating Wave · TH6 Scatter/Tumble · TH7 Ghost Echo · TH8 Drip Fall
- Source: codepen.io/oliviale/pen/YgzNzK
- Pilni CSS kodi + easing atsauce + F5 ieteikumu matrica

## v4.58.0 — 2026-03-16

### Grid Systems bibliotēka + Swiss Print Coral krāsu variants

#### library/design/grid_systems/layout_grids.md — JAUNA KATEGORIJA
- 6 grid tipi ar CSS implementācijām: Radial · Modular · Column · Hierarchical · Baseline · Axial
- Katram: kas, efekts, kad izmantot, CSS kods
- Lēmumu matrica — kuru grid izvēlēties pēc projekta tipa
- Grid + tipogrāfija — 3 noteikumi
- Interesanti fakti (60-30-10, odd number rule, gutters > columns, 12-kol. matemātika)

#### library/design/color_systems/minimal_punchy.md
- Variant D: Swiss Print Coral (#F5F2ED · #1A1A1A · #E8453C)
- Silts off-white fons, nedaudz mīkstāks melns, coral-red akcents
- Piemērots: SWISS_GRID · editorial · dizaina izglītības projekti

#### library/design/style_dna/thedesigntrip-grid-systems.json — JAUNS
- Style DNA no @thedesigntrip Grid Systems screenshot

---

## v4.57.0 — 2026-03-16

### API drošība — token + rate limiting

#### deploy/api/pdf.php
- Token autentifikācija: `?slug=X&token=Y` obligāts — bez token → 403
- Token pārbaudīts pret MySQL `pdf_token` kolonnu (64-char hex)

#### deploy/api/upload-pdf.php
- Ģenerē `bin2hex(random_bytes(32))` token pie PDF augšupielādes
- Saglabā `pdf_token` laukā DB, atgriež `token` + `url` ar token atbildē

#### deploy/api/form.php
- IP rate limiting: max 3 blueprint submit stundā no viena IP
- Pārbauda `aios_projects` tabulu — `ip + created_at > -1 HOUR`
- Kļūdas gadījumā atļauj cauri (ne blokē leģitīmus lietotājus)

#### deploy/DEPLOY.md
- ALTER TABLE SQL: `ADD COLUMN pdf_token VARCHAR(64) DEFAULT NULL`
- Workflow solis 7 atjaunināts: token URL ar paskaidrojumu
- Drošības sadaļa papildināta ar visiem 4 mehānismiem

---

## v4.56.0 — 2026-03-16

### Gradient Library — uiGradients

#### library/design/color_systems/gradients.md — JAUNS
- 221 gradient no uiGradients (github.com/Ghosh/uiGradients) — visi ar ready CSS `linear-gradient(135deg, ...)`
- Organizēts 8 kategorijās: Dark & Moody · Professional/Blue · Warm/Orange/Red · Purple/Violet · Teal/Aqua/Green · Pastel/Soft · Neon/Electric · Gold/Earth/Brown
- Katra ierakstam: nosaukums · hex krāsu paletes · copy-paste CSS kods
- F5 lietošanas noteikumi — kura kategorija atbilst kuram stilam

---

## v4.55.0 — 2026-03-16

### Design Entropy System + Style DNA

#### library/design/entropy_rules.json — JAUNS
- Centralizēts entropy konfigurācijas fails
- `repeat_limits` — hero/layout/motion/hover/section_order atkārtojumu limiti
- `section_order_entropy` — 5 sekciju secību varianti ar rotācijas loģiku
- `grid_density_entropy` — F1–F6 density varianti ar piemērošanas noteikumu
- `hero_entropy` — HI-1..HI-6 layout varianti (text_left/right/center, bg opcijas)
- `motion_timing_entropy` — 4 presets (minimal/standard/dramatic/editorial) ar ms/px vērtībām
- `hover_entropy` — HV-B[N] (buttons) · HV-C[N] (cards) · HV-I[N] (images) · HV-N[N] (nav) + selection_rules pēc stila

#### library/design/style_dna_schema.md — JAUNS
- Strukturēts dizaina apraksts — kartē vizuālo dizainu uz library kodiem
- 8 dimensijas: style, layout_type, hero_type, grid_system, motion_profile, hover_profile, color_profile, typography_profile
- Kartējuma tabula → DESIGN_DECISION laukiem
- Definē `library/design/style_dna/` mapes struktūru

#### agents/design/chief_agent.md
- SOLIS 4 (Motion): pievienots Timing preset izvēle no entropy_rules.json + OVERRIDE rotācijas noteikums
- SOLIS 5 (Components): pievienoti hover varianti (HV-B/C/I/N) DESIGN_DECISION izvadē
- DESIGN_DECISION output paplašināts: `MOTION.Timing` + `COMPONENT_VARIANTS.hover_*`

#### .claude/commands/CAPTURE.md
- SOLIS 6-B: Style DNA ģenerēšana pēc katras CAPTURE analīzes
- Hover profils → kartēts uz HV-B[N]/HV-C[N]/HV-I[N]/HV-N[N]
- Saglabāšana: `library/design/style_dna/[source-slug].json`
- Noteikumi #7 un #8 pievienoti

## v4.54.0 — 2026-03-16

### Admin panelis v2 — sidebar + e-pasta sūtīšana

#### deploy/admin/index.php — pilna pārbūve
- **Kreisā vertikālā navigācija** (sidebar 200px) — Projekti / Statistika / E-pasts
- **Stats bar** paplašināts: Projekti · Šonedēļ · Kopā € · Vidējā € · Konversija %
- **E-pasts cilne**: compose forma (Kam / Tēma / Ziņojums) + izsūtīto vēsture tabulā
- Projektu tabula: "E-pasts" poga ja blueprintā ir klienta e-pasta adrese → auto-aizpilda compose
- Navigācija pārslēdzas ar GET `?tab=` — saglabājas pēc e-pasta sūtīšanas redirect

#### deploy/DEPLOY.md
- Pievienota `aios_emails` tabulas SQL

## v4.53.3 — 2026-03-16

### PHP admin panelis + produkcijas analytics

#### deploy/admin/index.php — JAUNS
- Servera admin panelis `aios.lv/admin/` ar PHP sesijas autentifikāciju (PIN gate)
- MySQL `aios_projects` — projektu tabula ar slug, datums, blueprint JSON lejupielādes poga
- Analytics funnel — PHP-renderēts guide + anketa funnel ar krāsu kodiem (zaļš/dzeltens/sarkans)
- Stats josla: projektu skaits, šajā nedēļā, kopējā vērtība EUR, pēdējais datums

#### deploy/admin/download.php — JAUNS
- Sesijas aizsargāta blueprint JSON lejupielāde (`Content-Disposition: attachment`)

#### deploy/api/track.php — JAUNS
- Produkcijas analytics endpoint (aizstāj Node.js `/api/track` uz servera)
- Validē event tipus pret atļauto sarakstu (whitelisting)
- Ieraksta `aios_analytics` tabulā — vienmēr atgriež 200

#### app/config.js
- Pievienots `trackUrl`: `'/api/track.php'` (production) | `'/api/track'` (local)

#### app/track.js
- Izmanto `window.AIOS_CONFIG.trackUrl` ja pieejams, citādi fallback uz `'/api/track'`
- Production: sūta uz `/api/track.php` (MySQL) · Local: sūta uz `/api/track` (Node.js)

#### deploy/DEPLOY.md
- Pievienota `aios_analytics` tabulas SQL (ar indeksiem)
- Failu sarakstā: `track.php`, `admin/index.php`, `admin/download.php`
- Jauna sadaļa: Servera admin panelis (URL + PIN konfigurācija)

## v4.53.2 — 2026-03-16

### Deploy + dokumentācija + bug fix

- `app/config.js` — **BUG FIX**: `ENV` atgriezts uz `'local'` (bija kļūdaini `'production'` — lokāli anketa sūtīja uz `/api/form.php` nevis `/api/extract`)
- `deploy/DEPLOY.md` — papildināts: lokālais admin panelis (URL + PIN), `track.js` failu sarakstā, brīdinājums par ENV pārslēgšanu
- `deploy/INSTALL_GUIDE.html` — **JAUNS**: printable uzstādīšanas PDF ceļvedis (8 sadaļas): prasības, lokālā palaišana, admin panelis, EmailJS, pilnā darba plūsma, deploy, pārbaude, komandu karte

## v4.53.1 — 2026-03-16

### Analytics — iebūvēta lapas statistika

#### app/track.js — JAUNS
- Session-based tracker (sessionStorage SID, nav cookies, nav 3rd party)
- Auto: `page_view` + `page_exit` pie katras lapas
- `window.AIOS_TRACK(type, data)` — globāla funkcija tracking izsaukumiem

#### server.js
- **`POST /api/track`** — saglabā events uz `~/Documents/Web/.analytics/events.json` (max 20k)
- **`GET /api/admin/analytics`** — agregē unikālās sesijas pēc guide sekcijām + anketas soļiem + iesniegumiem

#### app/guide.html
- `track.js` ielādēts
- IntersectionObserver uz visiem `.guide-section[id]` → `section_view` events (30% threshold)
- CTA klikšķu tracking → `cta_click`

#### app/anketa.html + app.js
- `track.js` ielādēts pirms `app.js`
- `goNext()` + `goToStep()` → `_trackStep()` izsaukums → `step_view` event ar soļa burtu
- `generate()` veiksmīga atbilde → `form_submit` event ar slug + tier
- `DOMContentLoaded` → initial step_view

#### admin.html — Statistika cilne
- **Overview josla**: Sesijas kopā / 7 dienas / Iesniegts / Konversija %
- **Guide funnel**: s0→sA→sB→sC→sD→sE→sEC→sLG — unikālas sesijas + %
- **Anketa funnel**: 0→A→B→C→D→E→EC→LG→review — unikālas sesijas + %
- **Krāsas**: zaļš >70% / dzeltens 40-70% / sarkans <40% (no page_view bāzes)
- **CTA/Submit skaitītāji** katra funnel apakšā

## v4.53.0 — 2026-03-16

### UI — Emoji noņemšana + guide.html izkārtojuma labojums + admin panelis

#### guide.html
- **Izkārtojuma labojums** — `#guide-hero` un `#guide-section-nav` tagad abi centrēti `max-width: 760px` — beigusies asimetrija uz platiem ekrāniem. Hero ietīts `.guide-hero-inner`, nav ietverts `.snav-inner`
- **Emoji → monospace kodi** — visi `.guide-q-icon` emoji aizstāti ar 2–3 burtu kodiem (NM, CL, LP, BS, EC, CP, RD, ST, OK, TX, VIS, MG, SEO, MK, CH, CRM, TX, PM, DL, AD, CA, ML)
- **Hero meta** — noņemti 🖱️ 📋 ⚡ ⏱️, saglabāts tīrs teksts
- **Nosacīto sadaļu callouts** — `⚡ Nosacīta sadaļa` → `— Nosacīta sadaļa`
- **Inline CTA karte** — noņemts `border-radius` + `box-shadow`, aizstāts ar `border: 1px solid var(--border)`
- **Maksājumu metožu etiķetes** — noņemti 💜 🏦 🔵 📱

#### app.js + style.css (chip-visual)
- **Visi emoji icons** Q_TYPE / Q_MOTION / Q_CONTENT / Q_EXTRAS / Q_TRANSACTIONS / Q_PAYMENTS / Q_LOGISTICS → monospace kodi vai bez ikonas
- **`.chip-visual-icon` CSS** — `font-size: 20px` → `11px; font-weight: 700; font-family: var(--font-mono); color: var(--text-3)` — izskatās kā kods, ne emoji

#### app/admin.html — JAUNS
- Pilns admin panelis ar PIN aizsardzību (`aios2026`)
- **Projektu saraksts** — visi `~/Documents/Web/[slug]/blueprint.json` projekti ar tipu, datumu, cenu, Tier
- **Pielikumu saraksts** — `~/Documents/Web/.uploads/` faili ar izmēru un datumu
- **Statistikas josla** — projektu skaits, pielikumi, kopējo EUR, pēdējais datums
- **Darbības** — Mape / Cursor / PDF / JSON atvēršana tieši no admin
- **Studio_minimal dizains** — 0px radius, 1px borders, monospace tabula, nav shadow

#### server.js
- **`GET /api/admin/projects`** — ielasa visus blueprint.json failus no ~/Documents/Web/, sortē pēc datuma
- **`GET /api/admin/uploads`** — ielasa ~/Documents/Web/.uploads/ failu sarakstu

## v4.52.9 — 2026-03-16

### Design Engine — 7 uzlabojumi (stabila automatizācija)
- `design_maps/motion_catalog.json` — **performance_cost** lauks visiem MO-01..16 + **MO-17..MO-21** (SR1–SR5 ar stabiliem ID)
- `design_maps/hero_map.json` — **JAUNS** — H1..H7 → HI-XX implementāciju kartēšana ar best_styles[]
- `design_maps/hover_map.json` — **JAUNS** — 19 hover efekti ar **device_support** (all/desktop) + performance_cost + css_only flag
- `design_maps/entropy_rules.json` — **JAUNS** — repeat_limits + performance_budgets (low/medium/high) + device_contexts
- `design_maps/mood_map.json` — **JAUNS** — 6 design moodi (calm/editorial/bold/technical/playful/luxury): preferred_motion + avoid_hover + density_preference + ST-XX kartēšana
- `design_maps/style_pattern_map.json` — **JAUNS** — pilnais ST-01..ST-22 profils: mood + hero_type + HI + LY + MO + HV + section_bias vienā failā
- `library/design/TAXONOMY.md` — **ATJAUNINĀTS** — hover tabula ar Device kolonu, motion tabula ar Cost kolonu, jauna `design_maps/` sadaļa ar performance loģiku un mood→style tabulu

## v4.52.8 — 2026-03-16

### Rebrand: DEVBERG → AIOS DEVELOP
- Visi 6 faili atjaunināti: `brand/index.html`, `app/anketa.html`, `app/guide.html`, `app/style.css`, `brand/demo/*.html`
- Nosaukums: **AIOS DEVELOP** — apvieno aios.lv domēnu ar "develop" (izstrāde)

## v4.52.7 — 2026-03-16

### Studio Minimal — App UI pārveidojums (app/ mapes stils)
- `app/style.css` — **ATJAUNINĀTS** — Studio minimal tokens: `--bg: #FFFFFF`, `--font: 'Helvetica Neue'`, `--r-sm: 4px`, `--border: #E5E5E5`, bez shadow-sm/md uz kartēm. Poga border-radius → `0`. Chip border-radius → `4px`. App header fons `rgba(255,255,255,0.96)`
- `app/anketa.html` — **ATJAUNINĀTS** — Branding: AIOS → DEVBERG (title, header logo, footer)
- `app/guide.html` — **ATJAUNINĀTS** — Branding AIOS → DEVBERG, pilns inline `<style>` bloks pārkārtots: no Apple pill/rounded/blue stila uz studio_minimal — 1px borders, rectangular, `var(--font-mono)` kodiem, lowercase hero virsraksts, `.guide-letter` kvadrātveida ar `border: 1px solid`, `.guide-option` ar border-bottom, `.btn-cta-white` border-radius: 0

## v4.52.6 — 2026-03-16

### Jauns — Design Maps programmatiskā ID sistēma (4 faili + atjauninājumi)
- `library/design/design_maps/layouts.json` — **JAUNS FAILS** — 21 layout stabilie ID (LY-01..LY-21): file, name, section_flow[], industry[], content_bias, density, best_styles[]
- `library/design/design_maps/motion_catalog.json` — **JAUNS FAILS** — 16 motion pattern stabilie ID (MO-01..MO-16): intensity (low/medium/high/extreme), tech (vanilla/anime_js/matter_js/webgl), patterns[], best_styles[]
- `library/design/design_maps/compatibility_map.json` — **JAUNS FAILS** — ST-01..ST-22 saderības karte: katram stilam → ieteicamais hero (primary + alternates), layout, motion, hover
- `library/design/TAXONOMY.md` — **ATJAUNINĀTS** — ST-01..ST-22 IDs stilos, LY-01..LY-21 IDs layoutos, MO-XX kodi motion sadaļā ar intensitātes kolonu, ātrās references tabula papildināta ar pilniem ID kodiem
- `library/tech/design_decision.js` — **v2.0** — Ielādē design_maps/*.json failus, lookupStyle/lookupLayout/lookupMotion funkcijas, output STYLE.id + LAYOUT.id + MOTION.id + density + content_bias, terminālā rāda [ST-XX]/[LY-XX]/[MO-XX intensity] etiķetes, vēsturē saglabā style_id + layout_id

## v4.52.5 — 2026-03-16

### Jauns — Studio Minimal stils (3 papildinājumi)
- `library/design/styles/studio_minimal.md` — **JAUNS FAILS** — Dizaina/produktu studijas portfolio stils: pure white void, masīvs lowercase display tips ("works"), produktu foto kā vienīgā krāsa, projektu modal ar "Close" + "Next: Project". V1 White · V2 Ivory · V3 Dark. Source: Mirko/Littre portfolio 2024
- `library/design/section_patterns/proof_sections.md` — **CS4: Asymmetric Works Scatter** — CSS columns asimetrisks foto grid + masīvs "works" teksts apakšā + pilns projektu overlay modālis (split-panel foto, meta josla, Next navigācija). Pilns HTML + CSS + JS.
- `memory/user_style_preference.md` — **ATMIŅA** — Lietotāja personīgā stila preference: studio_minimal, minimalisms, arhitektonisks, tehnoloģiski augsts — iekļauts MEMORY.md indeksā

## v4.52.4 — 2026-03-16

### Jauns — Taksonomija + Hover sistēma (2 faili)
- `library/design/TAXONOMY.md` — **JAUNS FAILS** — Pilnais design library koks vienā skatienā: stili × varianti, layouts, HI-1..10, F1..F8, T1..T6, C1..C6, Q1..Q5, SR1..5, proof patterns, motion KT1..7, hover HV-kodi, krāsu sistēmas, nav patterns, UI komponenti. Ātrās reference tabula: Stils → Hero + Layout + Hover + Motion.
- `library/design/hover_patterns/hover_effects.md` — **JAUNS FAILS** — Hover efektu katalogs ar 19 kodiem: Scale (HV-S1..3) · Tilt/3D (HV-T1..3) · Glow (HV-G1..3) · Reveal (HV-R1..4) · Magnetic (HV-M1..2) · Color shift (HV-C1..3) · Custom cursor (HV-CU1). Katram: CSS implementācija + intensitātes līmenis. Stils × Hover kartēšanas tabula.

## v4.52.3 — 2026-03-16

### Jauns — Aurora Personal Brand dizaina bibliotēka (4 papildinājumi)
- `library/design/styles/aurora_personal.md` — **JAUNS FAILS** — Aurora Personal Brand stils: balts fons + vivid gradient blobs (indigo/sky/pink/orange) + geometric rounded sans (Plus Jakarta Sans) + italic serif akcentam + circle CTA poga. V1 Bright, V2 Muted. Source: Dribbble personal brand exploration 2024
- `library/design/color_systems/aurora_mesh.md` — **JAUNS FAILS** — Aurora mesh gradient blob sistēma: radial-gradient orbi ar `filter: blur(90px)` + `blobDrift` animācija. 4 varianti: Full/Cool/Warm/Muted. Tabulā — kur blobs iet (hero jā, features nē)
- `library/design/section_patterns/hero_implementations.md` — **HI-10: Portrait Cutout Split Hero** — divkolonu hero: teksts + vārds.period + circle CTA + vertikālie social links kreisajā, labajā lielformāta portrets ar aurora blob fonu aiz tā
- `library/design/navigation_patterns/descriptive_nav.md` — **JAUNS FAILS** — NV1: Horizontal Descriptive Nav — katrs nav links ar nosaukumu + 1-2 rindu aprakstu + ↗ ikonu. Piemērots personal portfolio (max 6 links)

## v4.52.2 — 2026-03-16

### Jauns — Zwinkle photography portfolio (2 papildinājumi)
- `library/design/section_patterns/hero_implementations.md` — **HI-9: Inline Portrait Hero** — circular portretiņš iebūvēts STARP headline vārdiem (flex row), ghosted monogram kā fona elements, numurētās foto anotācijas, foto klasteris apakšā. Source: Zwinkle 2024
- `library/design/section_patterns/feature_sections.md` — **F8: Names Portrait Rows** — roster sekcija: katrs vārds uz sava rindas kā masīvs kondensēts headline (clamp 8vw–13vw), circular portretiņš labajā parādās hover; scroll reveal stagger. Source: Zwinkle 2024

### Arī šajā sesijā (Zwinkle /CAPTURE)
- `library/design/styles/editorial_photo.md` — **JAUNS FAILS** — Sport Lifestyle Editorial stils: Anton/Barlow Condensed + Playfair Display italic kombinācija, warm gray fons #EEECEA, numurētās anotācijas, inline portretiņi. V1: gaišs, V2: Dark Cinematic (tumšs moto/tattoo)

## v4.52.1 — 2026-03-16

### Jauns — Minimalist Portfolio dizaina bibliotēka (3 papildinājumi)
- `library/design/layouts/freelancer_portfolio.md` — **JAUNS FAILS** — 8-slotu layout personīgam portfolio: availability badge hero → projektu grid → priekšrocības → piedāvājums → process → karjeras journey → atsauksmes → final CTA. CSS skeleton ar `--fp-*` tokens.
- `library/design/section_patterns/hero_implementations.md` — **HI-8: Personal Profile Hero** — circular avatar + availability badge ar pulsa animāciju + headline + social icons + pill CTA. Divkolonu izkārtojums ar bio un mini-stats.
- `library/design/section_patterns/testimonial_patterns.md` — **T6: Avatar Cards Grid** — 3-kolonu atsauksmju kartīšu grid ar circular avatar, vārds + amats + uzņēmums, zvaigznes (opcija), quote. Hover shadow efekts.

## v4.52.0 — 2026-03-16

### Jauns — JUUN.J dizaina bibliotēka (5 papildinājumi)
- `library/design/styles/luxury_editorial.md` — **Variant 4: Mono Fashion Photo** — kondensēts grotesks, B&W foto, nulle krāsu akcentu, headline tik liels ka izkrīt ārpus ekrāna. Source: JUUN.J
- `library/design/section_patterns/hero_implementations.md` — **HI-7: Headline Flood Hero** — pilna platuma kondensēts virsraksts (clamp 14vw–22vw) + portrets mix-blend-mode:multiply. Nav CTA.
- `library/design/section_patterns/proof_sections.md` — **CS3: Photo Scatter Collage** — asimetrisks foto kolāžas izkārtojums bez grid, peldoši anotācijas bloki, B&W foto. Source: JUUN.J "THE DESIGNER"
- `library/design/section_patterns/scroll_reveal_sections.md` — **SR5: Timeline Year Journey** — gadskaitļi kā primārais vizuāls elements (lielāks fonts galvenajam gadam), centrs foto, labajā teksts; scroll reveal pa rindām. Source: JUUN.J "OUR JOURNEY"
- `library/design/color_systems/mono_strict.md` — **JAUNS FAILS** — absolūti monohromātiska sistēma (#fff/#000), B&W foto obligāts, nulle krāsu akcentu, inversā sekcija kā vienīgā variācija

### Jauns — design_decision.js (programmatisks chief_agent)
- `library/tech/design_decision.js` — izpilda chief_agent SOLIS 0–5 programmiski: stils, layout, hero pattern, sekciju kodi, motion, komponentes, palette no palettes.json. Izvada `design_decision.json`.
- `.design-history.json` — entropy tracking: izvairās atkārtot pēdējos 2 projektos izmantotos stilus/layout/hero
- `.claude/commands/F5.md` — Figma integrācija izdzēsta; aizstāta ar `design_decision.js` izsaukumu

## v4.51.5 — 2026-03-15

### Jauns — Colorhunt palešu bibliotēka
- `library/design/palettes/palettes.json` — 60 paletes × 6 sekcijas (popular, pastel, retro, dark, sunset, neon) ar direction_map (PREMIUM/ORGANIC/TECH_DARK utt.)
- `library/design/palettes/palette_selector.js` — CLI rīks: izvēlas top-N paletes pēc virziena, rāda krāsu blokus terminālī, ģenerē CSS :root ar semantiskām lomām (surface/primary/deep/accent/btn/card)
- `.claude/commands/F5.md` — PALETTE SELECTION solis: aktivizējas kad nav Figma, piedāvā 3 paletes direktoram izvēlei pirms HTML ģenerēšanas

## v4.51.4 — 2026-03-15

### Uzlabots — figma_extract.js v2 (3 jaunas funkcijas)
- **Komponentu → section_pattern mapings** — 30+ keyword rules: Hero→H, Features→F, Testimonials→T, CTA→C, FAQ→Q, Nav→NAV, Button→BTN, Card→CARD
- **Figma frames → layout secība** — top-level frames automātiski kļūst par layout pattern kodu (piem. `H2+F3+T1+C1`) ko chief_agent saņem kā sākotnējo ieteikumu
- **SVG eksportēšana** — ikoniņas un logotipi (<200px vai nosaukums satur "icon/logo") automātiski eksportēti → `public/assets/*.svg`
- `figma-layout-map.json` — jauns izvades fails ar frames secību, atpazītajiem komponentiem un layout pattern kodu
- `.claude/commands/F5.md` — Figma solis paplašināts ar 4 apakšsoļiem

## v4.51.3 — 2026-03-15

### Jauns — Figma integrācija
- `library/tech/figma_extract.js` — nolasa krāsas, fonti, spacing, komponenti, named styles, variables no Figma API
- `library/tech/figma_variations.js` — ģenerē 3 CSS variācijas (A/B/C) pēc virziena: konservatīva / balansēta / moderna
- `.claude/commands/F5.md` — automātisks Figma solis ja `blueprint.DESIGN_DIRECTION.figma_url` eksistē
- `.claude/commands/EXTRACT.md` — pievienots `figma_url` lauks blueprint shēmā
- Bibliotēka paliek kā struktūras/motion/stratēģijas slānis — Figma nodrošina vizuālos tokenus

## v4.51.2 — 2026-03-15

### Izmainīts — Pexels automātiskā integrācija F5
- `.claude/commands/F5.md` — pievienots solis 7.5: automātiska foto meklēšana no Pexels
  - Aktivizējas tikai ja DESIGN_DECISION media_type = foto/lifestyle/portrait/landscape
  - Vaicājums veidots no blueprint.tags + stila nosaukums
  - Atdod 5 opcijas → direktors izvēlas → URL → tieši `<img src="">` hero sekcijā
  - Ja `PEXELS_API_KEY` nav → solis tiek izlaists, hero izmanto CSS gradient

## v4.51.1 — 2026-03-14

### Izmainīts — README.md aktualizācija
- Komandu tabula: pievienoti `/F3.5`, `/CAPTURE`, `/AUDIT`, `/QUICK-AUDIT`
- Aģentu reģistrs: pievienots F3.5 Language QA (PASS ≥9/10 striktāks vārts)
- Failu struktūra: pilnīgi pārrakstīta — pievienoti `library/`, `brand/`, `demo/`; `agents/design/` tagad rāda visus 6 aģentus; `agents/legal/`, `agents/copy/F3_5_language_qa.md`; `docs/engine/`, `prompts/HANDOFF_guide.txt`; `pricing/pricing.md`

## v4.51.0 — 2026-03-14

### Izmainīts — Complete Design System Policy (visām sadaļām)
- `agents/design/chief_agent.md` — **HERO LAYOUT POLITIKA aizstāta** ar `COMPLETE DESIGN SYSTEM POLICY`:
  - Paplašināts princips: nevis tikai hero, bet VISAS sadaļas (Features, Testimonials, CTA, Nav, Footer, Process, Services)
  - Sadaļu atlases tabula ar `Default AIZLIEGTS` kolonu katram sadaļu tipam
  - Hero HI-1..HI-6 saglabāti kā obligātā hero apakšsadaļa (split = tikai HI-6)
  - **Ģenerēšanas secība:** nolasīt → salīdzināt → pieminēt kodu → ģenerēt
  - **Ģenerēšanas šablons:** CSS komentārs ar Pattern + Avots + Pamatojums katrā sadaļā
  - **Self-check** — 3 jautājumi pirms HTML/CSS ģenerēšanas; ja NĒ → atkārtot atlasi
  - **Struktūras verifikācija** — 6 grep-ējaimas aizliegtas CSS pazīmes ar → korektīvdarbību
  - **Jauna pattern definēšana** — procedūra kad neviens neder (saglabāt section_patterns/)
- `agents/design/chief_agent.md` — `ANTI-AI-TEMPLATE NOTEIKUMI` atjaunināts:
  - Aizliegumi grupēti pēc sadaļu tipa (HERO / FEATURES / PRICING / TESTIMONIALS / CTA / NAV / FOOTER / SERVICES)
  - Jauni aizliegumi: `rgba(255,255,255,0.95)+blur` nav, emoji/ikonu 3-col services
  - "Ko izmantot VIETĀ" papildināts ar konkrētiem alternatīviem (horizontal service rows, nav ar akcentu)

## v4.50.8 — 2026-03-14

### Izlabots — Demo anti-pattern audita labojumi
- `demo/velo.html` — services sekcija pārrakstīta: `repeat(3,1fr)` ikonu režģis → horizontālas **service-row** rindstripas (num + name + desc + price, hover = fill accent)
- `demo/3dprint.html` — nav labots: `rgba(255,255,255,0.95) + backdrop-filter:blur` → `background:white + border-top:3px solid var(--orange)` (Grid Atelier sistēmisks akcents)

## v4.50.7 — 2026-03-14

### Izmainīts — Hero Layout Politika + Demo labojumi
- `agents/design/chief_agent.md` — SOLIS 2.5 papildināts ar `HERO LAYOUT POLITIKA`: aizliegts split hero bez bibliotēkas nosaukuma, obligāts HI-1..HI-6 lookup pirms jebkura hero
- `demo/zivju.html` — hero pārrakstīts uz **HI-1 Editorial Fullbleed** (fullscreen dark bg, title fills section, copy+CTA bottom-anchored, nav split kolonnas izdzēstas)
- `demo/3dprint.html` — hero pārrakstīts uz **HI-5 Grid Atelier** (meta strip + massive title + spec row zem, nav split kolonnas)
- `demo/pukes.html` — hero pārrakstīts uz **HI-4 Soft Motion Centered** (truly centered, blob = bg elements, nav split kolonnas)

## v4.50.6 — 2026-03-14

### Izmainīts — Anti-AI-Template noteikumi
- `agents/design/chief_agent.md` — pievienota `ANTI-AI-TEMPLATE NOTEIKUMI` sekcija: absolūts aizliegums standarta AI layout, CSS un teksta pattern (Tailwind defaults, centrēts hero, 3-col features ar ikonām, pricing 3-kolonnas, shadow-md kartītes, #3B82F6 akcents u.c.) + norādes uz library alternatīvām

## v4.50.5 — 2026-03-14

### Jauns — Hero + Motion pattern papildinājumi
- `section_patterns/hero_implementations.md` — HI-6: 3D Spline embed hero (Spatial Depth / dark nav + neon violet, split layout, iframe lazy load, responsive)
- `motion_patterns/depth_float.md` — Depth Card Pointer Tilt: faux 3D bez WebGL (`pointermove` → `perspective + rotateX/Y`, `pointerleave` spring return)
- `motion_patterns/micro_interactions.md` — #7 Glow Hover Button (radial-gradient glow spot translācija), #8 Loading+Success Button (3-stāvokļu state machine), #9 Form Success Panel (`formSuccessIn` keyframe, aria-hidden toggle)

## v4.50.4 — 2026-03-14

### Jauns — Hero Implementations (5 ražošanas gatavi šabloni)
- `section_patterns/hero_implementations.md` — HI-1 (NeoEditorial) · HI-2 (Spatial Depth) · HI-3 (Brutafresh) · HI-4 (Soft Motion) · HI-5 (Grid Atelier): pilni HTML+CSS ar scoped class nosaukumiem, token references un responsive breakpoints

## v4.50.3 — 2026-03-14

### Jauns — Dedikētie faili 5 stilu komplektiem (pareizajiem nosaukumiem)
**Stili:** `brutafresh.md` · `softmotion.md` · `gridatelier.md`
**Layouts:** `editorial_grid.md` · `center_biometric.md` · `meta_grid_v2.md`
**Motion:** `scroll_reveal_v2.md` · `depth_float.md` · `clip_snaps.md` · `blob_morph.md` · `ui_blink.md`
**Color:** `minimal_punchy.md` · `blueprint_light.md`

## v4.50.2 — 2026-03-14

### Jauns — 5 stilu paplašinājumi (2026 tendences)
**Jauni stili:** `styles/neo_editorial.md` · `styles/spatial_depth.md` · `styles/soft_motion_ai.md`
**Varianti:** `neo_brutalist.md` → Variant 2 (Brutalist Fresh) · `system_dashboard.md` → Variant 2 (Grid Atelier)
**Layouts:** `layouts/stack_diagonal.md` (clip-path diagonāles) · `layouts/offset_grid.md` (asimetrisks case study grid)
**Color systems:** `color_systems/mono_gradient_shift.md` · `color_systems/neon_darkwave.md` · `color_systems/pastel_stream.md`
**Motion:** `scroll_transitions.md` → editorial_reveal (#4) · `micro_interactions.md` → UI blink highlight (#6)

## v4.50.1 — 2026-03-14

### Jauns — /CAPTURE: Cannondale (cannondale.com/en-eu/bikes/electric)
- `library/design/section_patterns/feature_sections.md` → **F7: Dual-Tone Contrast Split** — 50/50 split, katrai pusei savs fons (gaisma ↔ tumsa), foto aizpilda tumšo pusi edge-to-edge; `--light-left` / `--dark-left` modifikators
- `library/design/styles/premium_sport.md` → **Jauns stils: Premium Sport** — globāla sporta zīmola stils, section-by-section bg switching, photography-first, ultra-minimāls copy
- `library/design/layouts/ecommerce_category_showcase.md` → **Jauns layout: Ecommerce Category Showcase** — kategorijas hero → editorial splits → ecosystem promo → browse grid
- `library/design/navigation_patterns/mega_menu.md` → **JAUNA KATEGORIJA: navigation_patterns/** + MN1 (Tabbed Multi-Column ar Bike Finder rīku) + MN2 (Simple Column Dropdown)

## v4.50.0 — 2026-03-14

### Jauns — Hero Composition System
- `library/design/hero_layouts/hero_compositions.md` — 10 hero layout varianti (centered_stack, split_left/right_text, full_visual, overlay_text, minimal_center, product_focus, editorial_fullscreen, grid_collage, video_background) + 5 hero_media tipi + izvēles noteikumi pēc stila/blueprint
- `chief_agent.md` SOLIS 2.5 — jauns solis HERO COMPOSITION: hero_layout + hero_media izvēle (papildina H[N] pattern no SOLIS 3)
- `chief_agent.md` DESIGN_DECISION — pievienots `HERO` bloks (pattern/layout/media)

### Jauns — Site Architecture Generator
- `chief_agent.md` SOLIS 0 — jauns pirmais solis SITE_ARCHITECTURE: single_page_landing / multi_page_site / hybrid_site, ar lapas sarakstu pēc blueprint.complexity/pages
- `library/design/page_templates/page_templates.md` — 6 lapu templates (home, product, pricing, about, blog, contact), katram slots tabula ar sekciju tipiem
- `chief_agent.md` Deleģēšana — layout_agent ģenerē katru lapu no SITE_ARCHITECTURE.pages[] atsevišķi
- `chief_agent.md` DESIGN_DECISION — pievienots `SITE_ARCHITECTURE` bloks

### Jauns — UI Component Entropy System
- `library/design/components/ui_components.md` — 7 komponentu tipi ar variantiem: buttons (6 varianti), cards (6), forms (4), navigation (6), pricing_tables (4), feature_blocks (5), galleries (5) + entropijas noteikumi
- `agents/design/component_agent.md` — jauns aģents UI komponentu implementācijai no COMPONENT_VARIANTS
- `registry/agents.json` v4.50.0 — pievienots `component-agent` (F5 fāze, vienmēr aktīvs)
- `chief_agent.md` SOLIS 5 — jauns pēdējais solis COMPONENT_VARIANTS izvēle
- `chief_agent.md` DESIGN_DECISION — pievienots `COMPONENT_VARIANTS` bloks

### Izmainīts
- `chief_agent.md` — 4 soļi → 6 soļi (SOLIS 0, 1, 2, 2.5, 3, 4, 5)
- `chief_agent.md` Aizliegumi — atjaunināts: NEKAD neizlaid kādu no 6 soļiem; NEKAD single_page_landing ja complexity HIGH
- `chief_agent.md` Deleģēšana — pievienots component_agent.md
- `chief_agent.md` PAMATOJUMS — pievienots "Hero izvēlēts jo" lauks

## v4.49.0 — 2026-03-14

### Jauns — Design Entropy System
- `chief_agent.md` SOLIS 3 — pievienoti ENTROPY RULES: sekciju skaits pēc lapas tipa (4–5 / 6–8 / 7–10), hero rotācija H1–H6, CTA izvietojuma variācija (early/mid/final/double), proof max 2 per lapa
- `chief_agent.md` SOLIS 3 — RANDOMIZATION RULES tabula: katram slot tipam definēti pieejamie pattern kodi + rotācijas noteikumi
- `chief_agent.md` SOLIS 3 Izvade — sadalīta **SLOTS** (tipi) + **SECTIONS** (pattern kodi) divās atsevišķās daļās
- `chief_agent.md` DESIGN_DECISION — jauns formāts: SLOTS (tipi), SECTIONS (pattern kodi), MOTION ar explicit Effects sarakstu (obligāti 4: hero/scroll×2/hover)
- `chief_agent.md` SOLIS 4 Izvade — MOTION bloks saskaņots ar DESIGN_DECISION formātu

### Jauns — Motion Pattern Katalogs (+7 jauni pattern)
- `motion_patterns/ambient_motion.md` — 3 jauni pattern: `floating_elements_system`, `background_gradient_motion` (variācijas A/B/C), `scroll_snap_sections`
- `motion_patterns/scroll_transitions.md` — 2 jauni pattern: `section_slide_transition` (horizontal/vertical), `scroll_progress_story` (filmstrip + color story + progress bar)
- `motion_patterns/dramatic_editorial.md` — pievienots `image_stack_reveal` (layered photos ar stagger reveal)
- `motion_patterns/micro_interactions.md` — pievienots `accordion_smooth_expand` (#14, smooth max-height, ARIA ready)

### Izmainīts
- `chief_agent.md` SOLIS 4 — pievienoti AMBIENT ADD-ONS, COMBINATION PRESETS tabula (7 projektu tipi), pilns motion pattern katalogs ar jauno failu referencēm
- `chief_agent.md` Deleģēšana — layout_agent tagad saņem SECTIONS (ne SLOTS), motion_agent saņem pilnu Effects sarakstu

## v4.47.0 — 2026-03-14

### Jauns — Section Slot System (PILNS — visi layout faili)
- `editorial_story.md` — S1–S8: hero/intro/narrative/pull_quote/proof/testimonial/conversion
- `saas_standard.md` — S1–S9: hero/social_proof_bar/narrative×2/how_it_works/testimonial/pricing/support/conversion
- `conversion_landing.md` — S1–S11: pilns konversijas funnel ar CTA noteikumu
- `product_showcase.md` — S1–S9: hero/stats_bar/showcase/integration/features/proof/ecosystem
- `directory_platform.md` — S1–S7: hero+search/listings/categories/editorial/steps/community
- `photographic_storyteller.md` — S1–S6: hero/activities/story_panel/immersive_quote/gallery
- `magazine_feed.md` — S0–S3: experience_gate(obligāts)/hero/feed_intro/content_feed
- `chapter_narrative.md` — S1–S5+optional S4b: prologue/chapters/interlude/epilogue
- `local_business_hub.md` — S1–S7: hero/about/news/services/shop/special/media
- `scroll_storytelling.md` — S0–S6: preloader(obligāts)/hero/showcase/benefits/detail/proof/conversion
- `bento_grid.md` — komponents (ne pilna lapa): definē izmantošanu citā layoutā kā F5

### Izmainīts — chief_agent.md SOLIS 3 + DESIGN_DECISION
- SOLIS 3 pārrakstīts: aizpilda layout slotus pēc tipa (nevis brīvi izvēlas sarakstu)
- Fallback vecākiem layout failiem bez `## SLOTS` (nolasa `## Lapas struktūra`)
- `DESIGN_DECISION` SECTIONS → **SLOTS** formāts: `S[N] → [pattern_kods]  [slot_tips]`
- Deleģēšana: `layout_agent.md` saņem SLOTS (iepriekš SECTIONS)

### Izmainīts — motion_agent.md minimālie standarti
- Pievienota `## Minimālie standarti` — 3 obligātie animāciju slāņi:
  1. Hero animation (pageload efekts) 2. Scroll reveal ×2 3. Hover interaction
- Pārbaudes checklist pirms F5 izvades

---

## v4.46.0 — 2026-03-14

### Izmainīts — Motion kā ceturtā dizaina dimensija
- `agents/design/chief_agent.md` — pievienots **SOLIS 4: Motion Selection**
  - Atlases loģika pēc stila → PRIMARY motion pattern no `motion_patterns/`
  - ADD-ONS loģika: micro_interactions (vienmēr), preloader (luxury/editorial), Anime.js (Q_MOTION=cinematic/parallax)
  - DESIGN_DECISION output papildināts ar `MOTION:` lauku (primary + add-ons + efektu saraksts)
  - `PAMATOJUMS` ietver `Motion izvēlēts jo:` lauku
  - Deleģēšana: `motion_agent.md` saņem `DESIGN_DECISION.MOTION`, nevis interpetē stila Motion Tone
  - Aizliegumi: "4 soļi" (bija 3)
- `agents/design/motion_agent.md` — process pārstrukturēts
  - SOLIS 1: nolasa `DESIGN_DECISION.MOTION` → eksplicīti ielādē `motion_patterns/[primary].md`
  - Vecā atlases loģika saglabāta kā fallback (vecākiem projektiem bez MOTION lauka)

---

## v4.45.0 — 2026-03-13

### Jauns — Section patterns (proof + scroll reveal)
- `library/design/section_patterns/proof_sections.md` (JAUNS) — L1–L2 (logo marquee/grid), CS1–CS2 (case studies), ST1–ST2 (stats + count-up), AB1 (articles)
- `library/design/section_patterns/scroll_reveal_sections.md` (JAUNS) — SR1 (sticky scroll steps), SR2 (blur-fade stagger), SR3 (process timeline), SR4 (manifesto word reveal)

### Izmainīts — Chief agent
- `agents/design/chief_agent.md` SOLIS 3 paplašināts ar `proof_sections.md` un `scroll_reveal_sections.md` kodu mapēm
- Pievienoti atlases noteikumi: proof OBLIGĀTS ja >3 sekcijas; SR OBLIGĀTS garākās lapās (5+)
- DESIGN_DECISION output ietver `Proof:` un `Scroll Reveal:` laukus

---

## v4.44.0 — 2026-03-13

### Jauns — Bibliotēka (2026 tendenču integrācija)
- `library/design/styles/organic_brand.md` → **Variant 3: Biomorphic Earth 2026** — blob CSS shapes, Instrument Serif, 24-28px radius, SVG wave dividers, sand/forest/terra/wheat palette
- `library/design/styles/narrative_cinematic.md` (JAUNS) — chapter-based dark storytelling, DM Serif Display, `#C5372A` red, pain list + pipeline + metrics patterns
- `library/design/styles/system_dashboard.md` (JAUNS) — AI/tech dashboard, JetBrains Mono, `#0066FF` blue, 0px radius, terminal block + pipeline step states + status dot
- `library/design/layouts/chapter_narrative.md` (JAUNS) — Prologue→Ch01→Ch02→Ch03→Epilogue ar nav chapter tracker JS

### Izmainīts — Design Intelligence
- `agents/design/chief_agent.md` → jauni routing noteikumi 3 jaunajiem stiliem + blueprint signāli no `design_direction.style` un `inspiration_refs`

### Izmainīts — Anketa ķēde
- `app/app.js` Q_VIBE → +2 chips: `narrative` (◫) + `system` (⊡) + CHIP_HINTS atjaunināts
- `app/guide.html` → +2 jauni accordion entries: Narrative/Story, System/Dashboard

## v4.43.0 — 2026-03-13

### Jauns
- `brand/demo/2026-03-13/aios-organic.html` — 2026 Trend #1+#9: earth tones (#EDE6DA sand, #2D3B2D forest, #C4633A terra), biomorfiski CSS blob shapes, Instrument Serif, wavy SVG dividers, organic 28px border-radius bento grid (H3 fullbleed adapt + F5 organic), anti-grid feel
- `brand/demo/2026-03-13/aios-narrative.html` — 2026 Trend #7: chapter-based scroll narrative (Prologs→01→02→03→Epilogs), DM Serif Display + DM Sans, dark cinematic (#08090A / #C5372A), horizontal pipeline visualization, pain-item stagger, nav chapter tracker
- `brand/demo/2026-03-13/aios-system.html` — 2026 Trend #2+#11: agentic AI dashboard aesthetic, live terminal block (F1–F5 status), pipeline step indicator (done/active/pending states), 8-card agent registry grid, JetBrains Mono + Inter, electric blue (#0066FF) accent, performance-first clean white UI
- `brand/demo/2026-03-13/gallery.html` → atjaunināts: 7→10 faili, 3 jauni ar '2026 trend' etiķetēm

## v4.42.0 — 2026-03-13

### Jauns
- `library/design/motion_patterns/webgl_3d.md` → Three.js WebGL Canvas-Over-DOM efekti
  - WG1: Grid Dissolve Scroll Reveal — GLSL fragment shader (`uProgress` 0→1), WebGLMedia klase (DOM img → Three.js PlaneGeometry), 9-col CSS grid ar `--c,--s,--r,--ar` variables
  - WG2: Hover Grayscale→Color Reveal (CSS un Three.js variants)
  - Source: github.com/J0SUKE/gsap-threejs-codrops

---

## v4.41.0 — 2026-03-13

### Jauns
- `library/design/section_patterns/hero_patterns.md` → Pievienots "Layout CSS (kopēt verbatim)" bloks visiem H1–H7 pattern variantiem (display, grid, position, min-height)
- `library/design/section_patterns/feature_sections.md` → Pievienots "Layout CSS (kopēt verbatim)" bloks F1–F6 pattern variantiem
- `.claude/commands/F5.md` → LAYOUT CSS BINDING NOTEIKUMS — struktūras CSS no section_patterns jākopē verbatim; speciālists override tikai vizuālo (krāsas, fonti, padding, border-radius)
- `.claude/commands/CAPTURE.md` → GitHub URL Pipeline (SOLIS 2-A) — github.com URL → raw.githubusercontent.com konvertācija → HTML/CSS/README ielāde → @keyframes, :root tokens, grid patterns ekstrakcija

### Labots
- F5 layout binding problēma: iepriekš F5 ignorēja H[N]/F[N] layout atšķirības, ģenerēja vienu un to pašu grid struktūru visiem projektiem — tagad verbatim noteikums nodrošina ka H1 ≠ H2 ≠ H3 vizuāli

---

## v4.40.0 — 2026-03-13

### Jauns
- `brand/demo/index.html` → Sociālo tīklu demo lapa — "47 minūtēs uzbūvēta mājas lapa" · FORMA Fitness demo projekts ar mini rendered site, process steps, output faili, stats, CTA
- `brand/aios-saas.html` → Clean SaaS layout — gaišs, stat cards, 3-col feature grid, quality progress bars
- `brand/aios-editorial.html` → Warm editorial layout — tavas brand krāsas, split sekcijas, pull quote, alternating splits
- `brand/aios-bold.html` → Bold layout — "11" kā 38vw fona elements, krāsu bloki, fāzu grid
- `brand/gallery.html` → 4 variantu galerija ar scaled iframe preview

---

## v4.39.0 — 2026-03-13

### Jauns
- `brand/aios-landing.html` → AIOS.lv frontpage demo — dark tech stils, 7 sekcijas: Hero + Pipeline interaktīvs + 11 aģentu grid + Demo (blueprint.json → F1.md) + Quality gates + CTA

---

## v4.38.0 — 2026-03-13

### Jauns
- `library/design/motion_patterns/physics_interactions.md` → **PI1: Physics Typography** — Matter.js fiziku dzinējs, burti kā SVG path ķermeņi (friction=0.1, density=0.001, restitution=0.6), klikšķis izsit impulsu → burti lidinās un krīt (tiwis.fr/404)
- `library/design/motion_patterns/physics_interactions.md` → **PI2: Scatter on Click** — DOM elements bez Matter.js deps; JS fizikas aprēķins ar gravity/bounce/friction (PLAYFUL · NEO_BRUTALIST)

---

## v4.37.0 — 2026-03-13

### Jauns
- `library/design/styles/sport_local.md` → **Variant 1: Bicikli Fumić** — Oswald bold + dual vivid accents (zaļš + dzeltens) uz melna; lokāls sporta bizness (biciklifumic.hr)
- `library/design/layouts/local_business_hub.md` → **Local Business Hub** — "viss vienā lapā" layout: Nav → Hero → About → News → Services → Shop → Special → Media → Footer
- `library/design/color_systems/sport_dual_accent.md` → **Sport Dual Accent** — dual accent sistēma: Palette A (black+green+yellow), B (black+orange), C (navy+gold)
- `library/design/section_patterns/hero_patterns.md` → **H7: Asymmetric Split Slider** — 33/67 split, kreisais panels teksts, labais foto slideris ar vertikālu nav (biciklifumic.hr)

---

## v4.36.0 — 2026-03-13

### Jauns
- `library/design/motion_patterns/kinetic_typography.md` → **KT7: Alphabet Cycle Reveal** — katrs burts secīgi šķērso A→Z un "nofiksējas" pie pareizā (drinksom.eu)
- `library/design/motion_patterns/micro_interactions.md` → **#12 Scroll Progress Bar** — scroll-linked josla lapas augšā (drinksom.eu)
- `library/design/motion_patterns/micro_interactions.md` → **#13 Mouse 3D Product Tilt** — CSS perspective + rotateX/Y seko pelei ar lerp smoothing (drinksom.eu)
- `library/design/motion_patterns/dramatic_editorial.md` → **Gallery Scroll-Jack Zoom** — foto grid pins → centra attēls zoom uz fullscreen → nākamā sekcija (drinksom.eu)
- `library/design/styles/bold_wellness.md` → **Variant 3: SOM Light (Performance White)** — Variant 1 tāda pati enerģija baltā fona versijā, ar grain overlay + gallery zoom

### Izmainīts
- `kinetic_typography.md` speciālistu tabula: bold_wellness → KT7 + KT2 Overflow Clip

---

## v4.35.0 — 2026-03-13

### Jauns
- `library/ecommerce/tech/invoice_generation.md` — universāls rēķina PDF modulis
  - `invoice.config.js` (izrakstītāja rekvizīti + iestatījumi, rediģē vienreiz)
  - `generateInvoicePDF(recipient, items, price, invoice_number)` → `Promise<Buffer>`
  - PostgreSQL `invoice_seq` — atomic numurēšana
  - Adaptācijas piemēri: photographer, e-commerce, pakalpojumi, SaaS

### Izmainīts
- `library/ecommerce/store_types/photographer_booking.md` — inline rēķina kods aizstāts ar atsauci uz `tech/invoice_generation.md`; pievienots `buildRecipient()` + `buildItems()` kā projekta specifiskā adaptācija
- `library/ecommerce/HOW_TO_USE.md` — pievienots `invoice_generation.md` tech moduļu sadaļā; atjauninātas kombināciju shēmas

### Izlabots
- `photographer_booking.md` — laboti rakstības kļūdas ("fotoga" → "fotogrāfa", "Fotograa" → "Fotogrāfa"); labota Claude promta pozīciju numerācija (11 punkti)
Formāts: **Jauns** · **Izmainīts** · **Izlabots**

---

## v4.34.0 — 2026-03-13

### Izmainīts
- **library/ecommerce/store_types/photographer_booking.md** — Pievienots pilns rēķina auto-ģenerēšanas modulis:
  - `server/config/invoice.config.js` — fotoga rekvizīti + rēķina iestatījumi (prefix, start_number, due_days, vat_rate) atsevišķā failā
  - `server/utils/invoice-generator.js` — PDFKit server-side rēķins (izrakstītājs, klients, pakalpojumu tabula, PVN, bankas dati)
  - `invoice_seq` PostgreSQL sequence — atomic rēķina numurēšana, race-condition safe
  - Klienta rekvizītu lauki formā: uzņēmums, reģ. nr, PVN nr, adrese (optional)
  - POST /api/booking — nextval → PDF bufferis → e-pasta pielikums
  - bookings tabula paplašināta ar client_company, client_reg_nr, client_vat_nr, client_address, invoice_number

---

## v4.33.0 — 2026-03-13

### Jauns
- **library/ecommerce/store_types/photographer_booking.md** — Pilns sesiju booking modulis:
  - Sesiju konfigurators (tips, ilgums, atrašanās vieta, papildinājumi)
  - Reāllaikā cenu kalkulators (frontend JS, PRICING objekts ar server-side validāciju)
  - Flatpickr kalendārs ar bloķētajiem datumiem + laika nišu sistēma no DB
  - jsPDF piedāvājums klientam (pārlūkā, pirms nosūtīšanas, bez servera)
  - POST /api/booking → DB + e-pasts fotografam + apstiprinājums klientam
  - Admin endpoints: apstiprināt/atcelt pieteikumus, bloķēt datumus
  - DB shēma: bookings + blocked_dates
  - Integrācija ar photographer_gallery.md (booking_ref → gallery)
  - Claude promts koda ģenerēšanai

### Izmainīts
- **library/ecommerce/HOW_TO_USE.md** — Pievienots photographer_booking store tips + 3 kombinācijas (booking only / booking+gallery / gallery only)

---

## v4.32.0 — 2026-03-13

### Izmainīts — Arhitekturālā reorganizācija

**Aģenti:**
- `agents/F3_5_language_qa.md` → `agents/copy/F3_5_language_qa.md` (orphan fails integrēts copy departamentā)
- `registry/agents.json` — atjaunināts ceļš uz F3_5_language_qa.md

**Design bibliotēka konsolidēta:**
- `prompts/specialists/` → `library/design/specialists/` (CSS speciālistu faili pieder design knowledge, nevis execution prompts)
- `ingestion/analyze_design.md` + `ingestion/quick_capture.md` → `library/design/` (ingestion/ mape dzēsta)
- Atsauces atjauninātas: `prompts/F5_design.txt`, `.claude/commands/F5.md`, `library/design/specialists/_TEMPLATE.md`

**Docs sadalīts pēc funkcijas:**
- `docs/engine/` (jauna mape) ← `blueprint_engine.md`, `execution_engine.md`, `validation_system.md`, `system_flow.svg`
- `library/tech/` ← `docs/hosting_architecture.md`, `docs/seo_automation.md`
- `library/email/` ← `docs/email_marketing.md`
- `pricing/` ← `docs/pricing.md`
- `docs/` saglabā: `START.md`, `COMMANDS.md`, `AGENTS.md`, `VARIABLES.md`, `blueprint_data_schema.json`, `pricing_schema.json`
- Atsauces atjauninātas: `SATURS.md`, `docs/VARIABLES.md`, `.claude/commands/PRICE.md`, `.claude/commands/EXTRACT.md`, `docs/blueprint_data_schema.json`

---

## v4.31.0 — 2026-03-13

### Jauns
- **library/strategy/HOW_TO_USE.md** — F1 konversijas stratēģijas bibliotēkas iestrāde (positioning, messaging, conversion, audiences)
- **library/ux/HOW_TO_USE.md** — F2 UX arhitektūras bibliotēkas iestrāde (navigation, flows, IA, mobile)
- **library/copy/HOW_TO_USE.md** — F3 tekstu bibliotēkas iestrāde (headlines, voice, sections, seo)
- **library/tech/HOW_TO_USE.md** — F4 tehnoloģiju bibliotēkas iestrāde (stacks, seo, hosting, performance)
- **library/email/HOW_TO_USE.md** — F7 e-pasta bibliotēkas iestrāde (sequences, templates, subject lines, providers)
- **library/integration/HOW_TO_USE.md** — F8 integrāciju bibliotēkas iestrāde (apis, third_party, data_sync, monitoring)
- **library/saas/HOW_TO_USE.md** — F9 SaaS bibliotēkas iestrāde (pricing, onboarding, retention, growth)
- **library/mobile/HOW_TO_USE.md** — F10 mobile bibliotēkas iestrāde (pwa, ui_patterns, performance, app_store)

### Izmainīts
- **library/HOW_TO_USE.md** — Atjaunināts master index ar visām 11 bibliotēkām un to statusu (Aktīva / Iestrāde)

---

## v4.30.0 — 2026-03-13

### Jauns
- **library/** — Vienota bibliotēku mape izveidota; visas bibliotēkas apvienotas zem viena saknes:
  - `library/design/` — bijusī `design_library/` (pārvietota)
  - `library/ecommerce/` — bijusī `ecommerce_library/` (pārvietota)
  - `library/legal/` — JAUNA juridiskā bibliotēka
- **library/HOW_TO_USE.md** — Master index ar visu bibliotēku struktūru un aģentu mapingu
- **library/legal/HOW_TO_USE.md** — Juridiskās bibliotēkas index ar atlases loģiku
- **library/legal/contracts/service_agreement.md** — Pakalpojumu līguma veidne (LV/ES)
- **library/legal/contracts/retainer_agreement.md** — Uzturēšanas abonementa veidne
- **library/legal/contracts/ecommerce_addendum.md** — E-commerce atbildību pielikums
- **library/legal/policies/privacy_policy.md** — GDPR Privātuma politika, klientam publicēšanai
- **library/legal/policies/terms_of_service.md** — Lietošanas noteikumi, klientam publicēšanai
- **library/legal/policies/return_policy.md** — 14 dienu atgriešanas politika (ES obligāts)
- **library/legal/policies/cookie_policy.md** — Sīkdatņu politika (analytics/marketing gadījumam)
- **library/legal/compliance/gdpr_checklist.md** — GDPR izpildes saraksts pirms publicēšanas
- **library/legal/compliance/eu_ecommerce.md** — ES e-commerce direktīvu prasību kopsavilkums
- **agents/legal/legal-specialist.md** — Juridiskais aģents; moduļu atlase pēc blueprint, ģenerē `[slug]/legal/` dokumentus

### Izmainīts
- Visas atsauces uz `design_library/` → `library/design/` (13 faili)
- Visas atsauces uz `ecommerce_library/` → `library/ecommerce/` (13 faili)
- **MEMORY.md** — Atjaunināts ar jauno library/ struktūru un ceļiem

---

## v4.29.0 — 2026-03-13

### Izmainīts
- **prompts/HANDOFF_guide.txt** — Pievienota jauna sadaļa "KLIENTA NODOŠANAS DOKUMENTS": pilna struktūra klientam paredzētajam `[slug]-client-handoff.md` — apsveikums, ko saņem, maksājumu skaidrojums (vienkārši), atbildību tabula, kontu saraksts, ikdienas pienākumi, atbalsta kontakti, 2 nedēļu kontrolsaraksts. Noteikumi: nekad neiekļaut API atslēgas, paroles, drošības implementācijas detaļas.
- **.claude/commands/HANDOFF.md** — Atjaunināts lai ģenerē 2 dokumentus: (1) `[slug]-setup-guide.md` izstrādātājam (esošs); (2) `[slug]-client-handoff.md` JAUNS — klientam paredzēts. Nodošanas pakotne skaidri sadalīta: "klientam nodot" vs "paturēt pie sevis".

---

## v4.28.0 — 2026-03-13

### Jauns
- **ecommerce_library/CLIENT_BRIEF.md** — Klientam paredzēts e-commerce skaidrojums (nav tehnisku detaļu): maksājumu drošības paskaidrojums vienkāršā valodā, klientu atbildības saraksts, ko iekļaut/izslēgt no PROPOSAL PDF, nodošanas instrukcija klientam (Stripe/Montonio/Omniva dashboard skaidrojums)

### Izmainīts
- **ecommerce_library/SECURITY.md** — Pievienota iekšējā atzīme galvenē: "IEKŠĒJS FAILS — neklientam nerādīt"
- **ecommerce_library/OPERATIONS.md** — Pievienota iekšējā atzīme galvenē ar atsauci uz CLIENT_BRIEF.md
- **ecommerce_library/HOW_TO_USE.md** — Failu struktūra papildināta ar [KLIENTAM]/[IEKŠĒJS] atzīmēm; CLIENT_BRIEF.md pievienots sarakstā
- **.claude/commands/PROPOSAL.md** — Pievienota `e2) payment_systems` sadaļa: ja `ecommerce: true`, automātiski iekļauj CLIENT_BRIEF.md saturu proposal; norādīts ko iekļaut/izslēgt no what_is_included/what_is_excluded; skaidrs aizliegums: SECURITY.md saturu, API atslēgas un servera datus neklientam nerādīt

---

## v4.27.0 — 2026-03-13

### Izmainīts
- **ecommerce_library/OPERATIONS.md** — Pievienota sadaļa "§8 Atbildības sadale": kas par ko atbild (Stripe/Montonio = maksājumi, Omniva/DPD = piegāde, klients = produkts, izstrādātājs = kods). Drošo piegādātāju saraksts ar ISO/PCI sertificētiem pakalpojumiem. Līguma klauzulas ko iekļaut ar klientu. Princips: ja pakalpojumam ir ISO/PCI/SOC2 sertifikāts — viņi uzņemas atbildību savā jomā.

---

## v4.26.0 — 2026-03-13

### Jauns
- **ecommerce_library/SECURITY.md** — Drošības rokasgrāmats: (1) Godīgs salīdzinājums ar spraudņiem; (2) PCI DSS — kāpēc Stripe/Montonio atrisina kartes risku; (3) OWASP Top 10 ar konkrētu kodu: SQL injection (parameterized queries), XSS (escape + CSP), CSRF tokens, mass assignment, insecure file upload (Sharp pārapstrāde); (4) Admin drošība: bcrypt, rate limiting, session hardening; (5) API atslēgu drošība + .env noteikumi; (6) Helmet.js + HTTPS headeri; (7) GDPR minimums; (8) Pilns pirms-publicēšanas checklist (kods + infrastruktūra + maksājumi + monitoring)

### Izmainīts
- **ecommerce_library/HOW_TO_USE.md** — Pievienota SECURITY.md atsauce kā "OBLIGĀTS pirms izstrādes", atjaunināta failu struktūra

---

## v4.25.0 — 2026-03-13

### Jauns
- **ecommerce_library/OPERATIONS.md** — Operatīvais rokasgrāmats: (1) Ko nozīmē "API uzturēšana" — atslēgas vs breaking changes; (2) 3 biznesa modeļi (tu uzturi / klients īpašnieks / hibrīds ar ieteikumu); (3) Centralizēta konfigurācijas pārvaldība (Ploi.io/Forge); (4) Webhook uzraudzība (Uptime Robot); (5) Klientu onboarding process (Montonio/Stripe/S3 soļi); (6) Atbildes matrica kas par ko atbildīgs; (7) Ieteikums jaunam biznesam pēc klientu skaita fāzēm

### Izmainīts
- **ecommerce_library/HOW_TO_USE.md** — Paplašināts ar katras mapes detalizētu skaidrojumu, atsauce uz OPERATIONS.md, uzlabota kombināciju shēma

---

## v4.24.0 — 2026-03-13

### Jauns
- **ecommerce_library/** — Jauna moduļu bibliotēka blakus `design_library/`. F6 atlasa tikai nepieciešamos moduļus pēc store_type.
  - `store_types/photographer_gallery.md` — Gallery selection UI, watermark flow, S3 dual-bucket, selection sharing (share cart kā URL), DB shēma
  - `store_types/digital_marketplace.md` — PDF/templates/kursi/licences, versiju sistēma, bundle upsell, multi-format ZIP
  - `store_types/physical_products.md` — Varianti/SKU, inventāra rezervācija, Omniva/DPD piegāde, atgriešana, VAT
  - `tech/storage_and_protection.md` — AWS S3 + DO Spaces, PHP Imagick + Node Sharp watermark, CloudFront/Bunny CDN, IAM policy
  - `tech/payment_integration.md` — Montonio (LV bankas, JWT), Stripe (kartes + Apple Pay), webhook verifikācija, subscription, refund
  - `tech/secure_delivery.md` — Download token, S3 signed URL (5 min), ZIP on-the-fly, lejupielādes limits/derīgums, e-pasta piegāde
  - `tech/automation_cleanup.md` — Webhook ķēde, Cron Jobs (4 job tipi), e-pasta lifecycle trigeri, retry loģika, admin notifikācijas

### Izmainīts
- **agents/ecommerce/ecommerce-specialist.md** — Pievienota `## Module Library` sadaļa ar atsaucēm uz `ecommerce_library/` un atlases loģiku pēc store_type

---

## v4.23.0 — 2026-03-13

### Jauns
- **design_library/styles/bold_wellness.md** — Jauns stils: drosmīgs wellness/supplement zīmols. Variant 1: SOM Power (#FF3A1F oranžsarkans, #0E0F11 melns, Druk Heavy display, ABCDiatype mono body). Variant 2: Clinical White (balts, zinātniski, trust-focused). Source: drink.som (Next.js + Tailwind).
- **design_library/layouts/scroll_storytelling.md** — Jauns layout: produkts atklājas caur scroll. Pilna struktūra: Preloader → Nav → Hero (160vh parallax) → Sticky Expand (220vh, scale 0.08→1) → Benefits (blur-fade-up) → Product Detail (2-col) → Social Proof → CTA → Footer. Ietver JS init kodu.
- **design_library/motion_patterns/preloader_patterns.md** — Jauns motion fails: 3 preloader varianti. PL1: Digit Slot Machine (0-9 vertikāls ritinājums + clip-path progress bar). PL2: Sequential Logo Reveal (stagger opacity+slide). PL3: Clip-Path Progress Bar (minimāls). Speciālistu kartēšana + rules.

### Izmainīts
- **design_library/motion_patterns/dramatic_editorial.md** — Pievienoti 2 jauni pattern: (1) Blur-Fade-Up Text Reveal (opacity+blur+translateY vienlaicīgi, avots: drink.som); (2) Scroll-Scale Zoom / Sticky Expand (`scale(0.08→1)` uz scroll, pilns JS). Papildināti Rules.
- **design_library/motion_patterns/kinetic_typography.md** — KT2 papildināts ar "Overflow Clip Slide-Up" variantu (katrs vārds `overflow:hidden` konteinerā, `translateY(110%→0)`, bez opacity). Speciālistu tabulā pievienots bold_wellness.

---

## v4.22.0 — 2026-03-11

### Jauns
- **design_library/styles/dark_magazine.md** — Jauns stils: tumšs redakcionāls žurnāls ar monofontu body, melnu fonu un zelta akcentu (#c3a25c). Source: south-by-locals.wanderlustmagazine.com. Variant 1: Travel Mono.
- **design_library/layouts/magazine_feed.md** — Jauns layout: hero + kurēts masonry feed ar type-tagged items (gallery/artifact/testimonial/local/stamp). 12-kolonnu variable grid ar negatīviem margins. Ietver HTML + CSS kodu.

### Izmainīts
- **design_library/motion_patterns/dramatic_editorial.md** — Pievienoti 3 jauni motion pattern: (1) Logo Emerge (scale+opacity hero intro, ar/bez audio gate); (2) CSS Scroll-Driven Animations (`animation-timeline: scroll()`) ar feed-item reveal un hero parallax; (3) CSS View Transitions API (`document.startViewTransition`, `::view-transition-*`) lapas pārejām. Pievienots `dark_magazine` pie "Use with".
- **design_library/styles/dark_magazine.md** — Papildināts ar: Awwwards kategoriju tagiem, audio onboarding gate detaļām, article reader modal (drop cap + 2-col + audio player), profile cards ar audio indikatoru; hero tips labots uz H7 (vintage poster collage, ne viena foto).
- **design_library/layouts/magazine_feed.md** — Pievienots Audio Gate (solis 0), ARTICLE READER overlay sekcija ar drop cap CSS, hero sekcija precizēta uz vintage poster collage + logo emerge.

---

## v4.21.0 — 2026-03-11

### Izmainīts
- **.claude/commands/CAPTURE.md** — Pilnīgi pārrakstīts: komanda tagad vispirms skenē VISU bibliotēku ar Glob, tad analizē pret VISĀM kategorijām (styles + layouts + section_patterns + color_systems + motion_patterns + jauna kategorija). Dinamiska — pielāgojas bibliotēkas augšanai.
- **ingestion/analyze_design.md** — Pievienots "Pirms analīzes: Glob" noteikums; paplašināta ar color_systems un motion_patterns analīzi (§3.5); fiksētais stilu saraksts aizstāts ar dinamisko; paziņojuma formāts paplašināts ar 7 rindām.

---

## v4.20.0 — 2026-03-11

### Jauns
- **design_library/styles/vibrant_directory.md** — Jauns stils: krāsains, multi-accent direktoriju/platformu dizains. Source: The South by Locals (Awwwards). Ietver: Inter Tight font, 5-krāsu kategoriju sistēmu, listing card HTML/CSS, marquee efektu, category strip komponentu.
- **design_library/layouts/directory_platform.md** — Jauns layout: Platforma/direktorija lapas struktūra ar search hero, marquee, category strips, editorial story, community sekcijām. Ietver pilnu CSS + HTML kodu.

---

## v4.19.0 — 2026-03-11

### Jauns
- **brand/anime-demo.html** — Pilns Anime.js v4.3.6 animāciju demo (Q_MOTION = cinematic): AJ3 Hero Timeline, AJ6 splitText, AJ2 Stagger Grid, AJ7 Counter, AJ5 ScrollObserver, AJ4 Spring Buttons, Neural Network Canvas + debug panel ar reāllaika aktivitātes statusu. Projekts: NOVA.

---

## v4.18.0 — 2026-03-11

### Izmainīts
- **agents/design/motion_agent.md** — Anime.js v4.3.6 integrēts kā pilntiesīgs motion variants: §3.5 lēmumu matrica (Q_MOTION → Anime.js pattern izvēle), CDN iekļaušanas instrukcija, atjaunināti aizliegumi (GSAP aizliegts, Anime.js atļauts nosacīti)
- **prompts/F5_design.txt** — §6 Motion Design System papildināts ar Anime.js lēmumu tabulu, §7 Animation Spec paplašināts ar CDN atsauci

---

## v4.17.0 — 2026-03-11

### Jauns
- **design_library/motion_patterns/anime_js.md** — Pilna Anime.js v4 patterns bibliotēka: AJ1 Fade+Slide · AJ2 Stagger Grid · AJ3 Hero Timeline · AJ4 Spring Button · AJ5 ScrollObserver · AJ6 splitText · AJ7 Counter · AJ8 Draggable. CDN import, izmantošanas vadlīnijas, salīdzinājums ar vanilla CSS.

---

## v4.16.0 — 2026-03-11

### Izmainīts
- **brand/index.html** — Validācijas bloks izlaužas ārpus konteinera (`margin: 0 -28px`) — vizuāli AIOS paraksts
- **brand/index.html** — Pievienots `.val-seal` cirkulārais zīmogs ar AIOS trijstūri, "8/10" rādītāju un dashed inner ring
- **brand/index.html** — `/CHECK` tags pārvietots uz savu rindu (`flex-basis: 100%`), nosaukums palielināts uz 22px

---

## v4.15.0 — 2026-03-11

### Jauns
- **design_library/layouts/bento_grid.md** — Jauns BG1 Bento Grid layout pattern ar pilnu CSS, HTML struktūru, izmantošanas noteikumiem
- **brand/index.html** — Bento Grid "Pilns risinājums" sekcijā: 6-kolonnu asimetriskais režģis (4+2, 3+3, 6, 6 izkārtojums)
- **brand/index.html** — Space Grotesk fonts (Google Fonts) virsrakstiem `.hero h1`, `.sec-h2`, `.posms-name`
- **brand/index.html** — Glassmorphism posmu kartītes ar `backdrop-filter: blur(10px)` un tilt hover efektu
- **brand/index.html** — Smalka shēmas punktu tekstūra `.process-grid::before` (radial-gradient 22px)
- **brand/index.html** — Validācijas bloks kā "Seal of Quality": melns, `scale(1.02)`, platāks par pārējiem

---

## v4.14.0 — 2026-03-11

### Jauns
- **brand/index.html** — Neural Network Canvas hero fonā: 55 mezgli ar savienojuma līnijām, peles tuvumā kļūst zili (Apple blue akcents), `prefers-reduced-motion` aizsargs
- **brand/index.html** — Magnetic Button uz `.btn-p` (strength 0.25), no design_library §9
- **brand/index.html** — Scroll Reveal uz step-card, why-card, svc-row, sec-h2, sec-desc (IntersectionObserver, translateY 14px)

---

## v4.13.0 — 2026-03-11

### Izmainīts
- **guide.html** — pilnīga pārrakstīšana jaunajai chip-select anketai (vecais: 9 sadaļas, 40+ jautājumi; jaunais: 8 soļi, chip-select)
- Nav pills atjaunināti: 0, A, B, C, D, E, EC, LG (pievienots LG ar zaļo stilu)
- Hero meta: "8 soļi", "Chip-select — tikai klikšķini", "~5 minūtes"
- Katram chip variantam (Q_TYPE, Q_VIBE, Q_MOTION, Q_CONTENT, Q_EXTRAS, Q_TRANSACTIONS, Q_PAYMENTS, Q_LOGISTICS) — detalizēts skaidrojums ar piemēriem
- EC sadaļā: Q_TRANSACTIONS un Q_PAYMENTS jaunas options (Stripe, Banklink, PayPal, Apple Pay)
- LG — jauna sadaļa ar 5 loģistikas opcijām un zaļo tematiku
- Pievienots `.guide-letter.lg` (zaļš gradient) un `.guide-option-badge.green` CSS

---

## v4.12.0 — 2026-03-11

### Jauns
- **Adaptīvā chip filtrēšana** — anketas Q_VIBE un Q_MOTION chips mainās balstoties uz iepriekš atlasītajām vērtībām
- `CHIP_HINTS` konstante — definē recommend/less mapings (Q_TYPE→Q_VIBE, Q_VIBE→Q_MOTION)
- `getChipRelevance(questionId)` — aprēķina ieteicamos un mazāk relevanto chips set'us
- `refreshChipContainer(questionId)` — pārrender tikai chip grid bez pilnas sadaļas zīmēšanas

### Izmainīts
- `toggleChip()` — bug fix: single-select chip-visual izmantoja `.chips-wrap` (vecais); tagad atpazīst `.chips-visual` arī
- `toggleChip()` — Q_TYPE izvēle triggerē Q_VIBE refresh; Q_VIBE izvēle triggerē Q_MOTION refresh
- `renderVisualChips()` — izmanto `chip-visual--recommended` (zelta bordere) un `chip-visual--less` (57% caurspīdīgs) klases
- `renderQuestion()` — chip-visual tips tīts `<div id="chips-container-{id}">` DOM hookam
- `style.css` — pievienoti `.chip-visual--recommended`, `.chip-visual--less`, `.chip-visual-hint` stili

---

## v4.11.0 — 2026-03-11
### Anketa pārveidota uz Visual Chip-Select UI

**Izmainīts `app/app.js`:**
- `BASE_SECTIONS` pilnīgi aizstāts: 6 sadaļas ar teksta laukiem → 7 vienkārši chip-select soļi
- Jauni soļi: Identity (S0) · Tips (S1) · Vibe (S2) · Motion (S5) · Saturs (S6) · Extras (S7)
- Dinamiski soļi: E-Commerce (S3, aktivizējas ja Q_TYPE includes 'ecommerce') + Loģistika (S4, ja ecommerce vai business_site)
- Jaunās konstantes: `EC_TRANS_SECTION` (aizstāj veco `EC_SECTION`) + `LOGISTICS_SECTION` (aizstāj `REDESIGN_SECTION`)
- Jauna funkcija `renderVisualChips()` — renders grid ar ikonām + label + desc
- Jauns jautājumu tips `chip-visual` — pievienots `renderQuestion()` switch blokā
- `rebuildSections()` atjaunināts: `Q_TYPE` array loģika, dinamiskie soļi ar `insertAt` indeksu
- `buildBlueprint()` mapings: `Q_name/Q_client/Q_TYPE/Q_VIBE/Q_MOTION/Q_CONTENT/Q_EXTRAS/Q_TRANSACTIONS/Q_PAYMENTS/Q_LOGISTICS` → blueprint lauki

**Izmainīts `app/style.css`:**
- Jauns `.chips-visual` CSS grid (`auto-fill, minmax(152px, 1fr)`, gap 10px)
- Jauns `.chip-visual` kartes stils (min-height 92px, flex column, icon + label + desc)
- `.chip-visual.selected` — brand border + bg + inset shadow
- Mobils: 2-kolonnu grid, samazināts padding

---

## v4.10.0 — 2026-03-11
### Integrated Organic Luxury & Fluid Motion patterns from 1001 Luxury project

**Jauns `design_library/color_systems/tropical_luxury.md`:**
- Palette A: Warm Sand (#F5F5DC) ar Vibrant Sun (#FFD700) un Earthy Terracotta (#C4622D)
- Palette B: Deep Tropical Green (#08261F) — dark mode, hero
- Section-based color shifting loģika: sand → tropical → sun → tropical secība
- CSS klases: `.section--sand`, `.section--tropical`, `.section--sun`

**Jauns `design_library/layouts/photographic_storyteller.md`:**
- 8 sekciju struktūra: floating nav → fullbleed hero → activities strip → story panel → immersive quote → gallery flow → CTA → footer
- Activities: door-hanger hover paneļi no labās puses (translateX animācija)
- Story Panel: asimetrisks split ar vertikālu nobīdi (-80px)
- Gallery Flow: masonry/brīvs izkārtojums (nav vienādas CSS grid šūnas)

**Jauns `design_library/motion_patterns/organic_fluidity.md`:**
- Font Weight Animation: Fraunces variable font 'wght' seko kursora attālumam (minWeight 300 → maxWeight 800)
- Organic Shape Button: CSS border-radius ar 8 vērtībām + `organic-breathe` keyframe
- Door Transition: 2 paneļu scaleX(0/1) lapas pāreja ar `data-door` atribūtu
- Activities Hover Panel: door-hanger CSS pattern ar absolute positioning

**Izmainīts `design_library/styles/luxury_editorial.md`:**
- Pievienots Variant 3: Tropical Resort (1001 Luxury iespaidots)
- Fraunces Variable font (optical size 9..144, wght 100..900)
- Custom "Explore" kursors uz attēliem ar smooth lag follow (0.12 lerp)
- Integrācija ar tropical_luxury.md + photographic_storyteller.md + organic_fluidity.md

---

## v4.9.0 — 2026-03-11
### Motion Library — Tech Micro-Interactions papildinājumi

**Izmainīts `design_library/motion_patterns/micro_interactions.md`:**
- 9. Magnetic Button — kursors "pievelk" pogu (strength 0.3, vanilla JS mousemove), aizliegts CONVERSION + NEO_BRUTALIST
- 10. Border Scan — apmales gaismas impulss apstaigā elementu uz hover (CSS `@property` + conic-gradient, Chrome 85+)
- 11. Progress Shimmer — progress bar ar gaismas pulsu (aktīvs process; atšķiras no Skeleton)

**Izmainīts `design_library/motion_patterns/subtle_functional.md`:**
- Staggered Scale Reveal — bērnelementi parādās secīgi ar translateY + scale (stagger 0.1s, IntersectionObserver)

**Izmainīts `design_library/motion_patterns/dramatic_editorial.md`:**
- Grid Parallax — fona punktu/līniju grid pārvietojas lēnāk nekā saturs (speed 0.15, dot + line grid CSS varianti)

**Izmainīts `design_library/motion_patterns/kinetic_typography.md`:**
- Speciālistu tabula: pievienota NEO_BRUTALIST rinda (KT6 typewriter; aizliegti KT1, KT4, KT5)
- Terminal Typing = KT6 — jau bija bibliotēkā

---

## v4.8.0 — 2026-03-11
### Anketas pārstrukturēšana — 10 sadaļas → 6 sadaļas

**Izmainīts `app/app.js` — BASE_SECTIONS:**
- 10 sadaļas samazinātas līdz 6: Identitāte · Produkts un mērķis · Auditorija · Dizains · Saturs · Tehniskie
- ~35 jautājumi → ~20 jautājumi (optimizēts klients aizpildīšanas laiks)
- Q1 mainīts no `checkbox` (13 nišas opcijas) uz `radio` (6 universālas opcijas)
- Q2 vienkāršots no 10 opcijām uz 5 opcijām
- Dizaina sadaļa pārcelta no 8. pozīcijas uz 3. (ātrāka iegūšana)
- Noņemtas pārāk tehniskas opcijas (hosting arhitektūra, headless CMS, Schema.org tipi)
- Noņemta e-pasts mārketinga sadaļa (I) pilnībā
- SEO samazināts līdz 2 jautājumiem (no 6)
- Katra sadaļa saņem `notes_` textarea — klients var brīvi pievienot kontekstu
- `SECTION_NOTES` auto-vākšana blueprint.json — nav manuālas kartēšanas vajadzības

**Izlabots `app/app.js` — rebuildSections():**
- E-komercijas sadaļas aktivizācija pielāgota Q1 `radio` tipam
- Iepriekš: `isArr(val('Q1')) && val('Q1').includes('fizisks_produkts')`
- Tagad: `val('Q1') === 'fizisks_produkts'`

---

## v4.7.0 — 2026-03-11
### Neo-Brutalist speciālists + Micro-Interactions motion bibliotēka

**Jauns `prompts/specialists/NEO_BRUTALIST.md`:**
- 10. dizaina speciālists (iepriekš bija 9)
- Stils: melnas robežas, solid offset shadows (4px 4px 0 #000), massive bold type, 0px border-radius
- CSS Tokens ar Space Grotesk 800w, DM Mono, accent #FFD000
- Hover press efekts: `translate(4px,4px)` + shadow removal — simulē fizisku nospiešanu
- Atlases triggers: `tone ∈ (bold/edgy/anti-design)` vai Gen-Z auditorija

**Jauns `design_library/styles/neo_brutalist.md`:**
- V1: Classic Brutal Yellow — balts fons, melnas robežas, #FFD000 akcents
- V2: Dark Brutal — #0A0A0A fons, baltas robežas, electric pink/lime akcents

**Jauns `design_library/motion_patterns/micro_interactions.md`:**
- 8 konkrētas micro-interaction kategorijas ar gatavu CSS/JS kodu
- Button press (standard + Neo-Brutalist solid shadow press)
- Form input focus (ar TECH_DARK glow variantu)
- Form submit success/error states + shake animācija
- Toast/notification (ar `prefers-reduced-motion` atbalstu)
- Link hover underline (slide-in no kreisās; instant SWISS_GRID variantam)
- Checkbox + Toggle switch ar spring ease
- Skeleton loading shimmer
- Intensity tabula pēc speciālista (10 speciālisti)

**Izmainīts `agents/design/motion_agent.md`:**
- Pievienots `micro_interactions.md` bibliotēkas sarakstam
- NEO_BRUTALIST pievienots motion principu tabulai (80–150ms, spring, press efekts)
- NEO_BRUTALIST pievienots stila filozofijas kartēšanai
- Piezīme: micro_interactions.md konsultēt VIENMĒR (visiem speciālistiem)

**Izmainīts `agents/design/chief_agent.md`:**
- NEO_BRUTALIST pievienots stila atlases loģikai

---

## v4.6.0 — 2026-03-11
### Design Intelligence arhitektūras upgrade — Stils/Layout/Sections atdalīšana

**Jauns `design_library/section_patterns/` (5 faili):**
- `hero_patterns.md` — H1–H6 (6 hero varianti ar HTML skeleton)
- `feature_sections.md` — F1–F6 (6 feature sekciju varianti)
- `testimonial_patterns.md` — T1–T5 (5 atsauksmju sekciju varianti)
- `cta_sections.md` — C1–C6 (6 CTA sekciju varianti)
- `faq_patterns.md` — Q1–Q5 (5 FAQ sekciju varianti)

**Jauns `design_library/layouts/` — pilnas lapas struktūras:**
- `saas_standard.md` — SaaS standarta 10-sekciju struktūra
- `conversion_landing.md` — konversijām optimizēta, CTA ×4
- `editorial_story.md` — editorial/luksuss, vizuāls dominē
- `product_showcase.md` — produkta demo fokusēts

**Izmainīts `design_library/styles/` (visi 5 faili):**
- Noņemta Layout sekcija no katra varianta
- Katrs variants tagad satur: Visual Identity, Hero Visual Style, Colors, Typography, Animations, UI Characteristics
- Stili tagad nosaka TIKAI vizuālo identitāti, ne sekciju secību

**Izmainīts `agents/design/chief_agent.md`:**
- 3 neatkarīgi soļi: SOLIS 1 (stils) → SOLIS 2 (layout) → SOLIS 3 (section patterns)
- DESIGN_DECISION output ar pilnu atlases pamatojumu
- AIZLIEGTS atkārtot identisku pattern kombināciju

**Izmainīts `agents/design/layout_agent.md`:**
- Saņem DESIGN_DECISION ar H/F/T/C/Q kodiem
- Nolasa sekciju pattern HTML skeleton no section_patterns/
- data-pattern atribūts katrai sekcijai

**Izmainīts `ingestion/analyze_design.md`:**
- 6 soļi (iepriekš 4)
- SOLIS 1 = tikai vizuālā identitāte (→ stils)
- SOLIS 2 = tikai sekciju secība (→ layout)
- SOLIS 3 = sekciju pattern kartēšana (H/F/T/C/Q kodi)

**Izmainīts `.claude/commands/CAPTURE.md`:**
- 3 kategoriju saglabāšanas loģika (stils + layout + section patterns)

**Izmainīts `.claude/commands/F5.md`:**
- DESIGN INTELLIGENCE tagad 8 soļi ar chief_agent 3-soļu procesu
- HTML ģenerēšana balstās uz DESIGN_DECISION (ne tikai specialists/)

---

## v4.5.2 — 2026-03-06
### /QUICK-AUDIT — Ātrā mājaslapas analīze bez anketas

**Jauns `.claude/commands/QUICK-AUDIT.md`:**
- Jaunā komanda: `/QUICK-AUDIT [url]` vai `/QUICK-AUDIT [url] — paturēt: [ko]`
- Auto-detektē nozari, segmentu, valodu, uzņēmumu, konversiju no esošās lapas
- Ģenerē pilnu 6-sadaļu auditu (UX, dizains, tehniski, redesign virziens)
- Auto-izveido `blueprint.json` ar `REDESIGN_CONTEXT._active: true` un `project_mode: redesign`
- Auto-izveido `audit.md` — F1–F5 aģenti to lasa kā papildu kontekstu
- Globāls symlink `~/.claude/commands/QUICK-AUDIT.md`

**Izmainīts `CLAUDE.md`:**
- CMD sadaļā pievienots `/AUDIT→AUDIT.md | /QUICK-AUDIT→QUICK-AUDIT.md`

---

## v4.5.1 — 2026-03-06
### Latviešu valodas audits — UI tekstu labojumi

**Izlabots `app/app.js`:**
- `bezbez peļņas` → `bezpeļņas` (x2 — typo)
- `1000€+` → `1 000 €+` (tipogrāfija — skaitļu formatējums)
- `Nav uzticamības / proof` → `Nav uzticamības / pierādījumu` (angļu vārds → latviski)
- `S4 ģenerē / S4 sniedz` → `F4 ģenerē / F4 sniedz` (novecojusi F-fāžu nomenklatūra)
- `labs automātiskai` → `labs automatizācijai` (nepilnīgs teikums)
- `mājas lapas` (x3) → `mājaslapas` (divi vārdi → viens saskaņā ar LVA normu)

**Izlabots `app/guide.html`:**
- `Mājas lapas` / `mājas lapas` → `Mājaslapas` / `mājaslapas` (visas formas — ~20 vietas)
- `mājas lapu` → `mājaslapu`, `mājas lapā` → `mājaslapā`, `mājas lapai` → `mājaslapai`
- `guide_hero_title` + `cta_title` + `<title>` + JS title tulkojums — visi laboti

**Saglabāts:**
- `<code>mājas lapa</code>` (Q0a sliktā slug piemēra illustration — intentionāls)

---

## v4.5.0 — 2026-03-06
### F3.5 Language QA Editor — jauns aģents valodas kvalitātes kontrolei

**Jauns:**
- `agents/F3_5_language_qa.md` — Language QA Editor aģenta definīcija
- `prompts/F3_5_language_qa.txt` — izpildes prompts: LVA + ISO Typography + Plain Language + AI kļūdu pārbaude
- `.claude/commands/F3_5.md` — `/F3_5` slash komanda
- `~/.claude/commands/F3_5.md` — globālais symlink

**Izmainīts:**
- `registry/agents.json` — F3.5 reģistrēts starp F3 un F4 (11 aģenti kopā)
- `CLAUDE.md` — FLOW: F3→**F3.5**→F4→F5
- `.claude/VARS.md` — F3.5 standarti + F3_5_Q kritēriji + striktāks vārts (PASS ≥9/10)

**Kā darbojas:**
- Always: true — darbojas pēc katras F3 fāzes automātiski
- Pārbauda latviešu diakritiku, gramatiku, tipogrāfiju, UX skaidrību, AI kļūdu patterns
- Striktāks quality gate: ≥9/10 (FAIL <7/10 bloķē F4)
- Izvade: F3_5.md + atjaunina public/index.html ar koriģētu tekstu

---

## v4.4.2 — 2026-03-06
### Anketas dizaina pārbūve — brand identity
**Izmainīts:**
- `app/style.css` — 7 dizaina uzlabojumi:
  1. Tokeni: `--blue #007AFF` → `--brand #3D5C3A` (meža zaļš, personīgā zīmola akcents)
  2. Progress josla: 3px → 4px, solid brand krāsa
  3. Tumšā sānjosla: `#141414` fons, rounded right corner, balti teksti un brand aktīvie stāvokļi
  4. Sadaļu virsraksti: 28px → 34px, weight 700 → 800, tighter tracking
  5. Radio/Chip izvēlēts: brand zaļš apmale + fons (vietā melns)
  6. Textarea fokuss: brand zaļa apmale + zaļš glow
  7. q-hint: brand krāsas kreisā apmale + zaļš fons tints

---

## v4.4.1 — 2026-03-06
### SATURS.md — ātrās navigācijas fails

#### Jauns
- **`SATURS.md`** — visu failu ātrā navigācija: sākums, komandas, mainīgie, aģenti, tehnika, anketa, engine, projekta instance

---

## v4.4.0 — 2026-03-06
### Docs reorganizācija — skaidra mapes struktūra

#### Jauns
- **`docs/START.md`** — uzstādīšana, pirmie soļi, darba flow, git, ātrās komandas
- **`docs/COMMANDS.md`** — visu slash komandu saraksts ar trigger un izvadi
- **`docs/VARIABLES.md`** — kurus failus drīkst mainīt, cenas, PHASE_RESOURCES, quality vārti
- **`docs/AGENTS.md`** — kā uzlabot aģentus: agents/ vs prompts/ atšķirība, piemēri, /NEW-DEPT

#### Dzēsts (dublikāti un neizmantots)
- **`docs/setup/`** — visa mape (8 faili ar novecojušiem S1-S5 atsaucēm → aizstāts ar 4 jauniem)
- **`frameworks/`** — visa mape (`landing_framework.md` + `ecommerce_framework.md` — neizmantots)
- **`claude.md`** — dublikāts CLAUDE.md

#### Izmainīts
- **`CLAUDE.md`** — pievienota Docs sadaļa ar 4 jaunajiem docs failiem

---

## v4.3.0 — 2026-03-06
### Redesign workflow — anketa + /AUDIT komanda

#### Jauns
- **`app/app.js` — Q0e** — "Projekta veids": Jauns projekts / Esošā pārveidošana
- **`app/app.js` — REDESIGN_SECTION** — kondicionāla sekcija (Q0e = redesign): RD1 URL · RD2 problēmas · RD3 ko paturēt · RD4 ko mainīt · RD5 platforma
- **`docs/blueprint_data_schema.json` — REDESIGN_CONTEXT** — jauns bloks: _active, existing_url, problems, keep, change_priority, existing_platform
- **`.claude/commands/AUDIT.md`** — /AUDIT komanda: analizē esošo lapu, ģenerē 6-sadaļu auditu (UX, dizains, tehnika, prioritātes, F-fāžu saistība), saglabā audit.md
- **`~/.claude/commands/AUDIT.md`** — globālais symlink

#### Izmainīts
- **`app/app.js`** — buildBlueprint() + rebuildSections() + EN_T atjaunināti
- **`.claude/commands/EXTRACT.md`** — REDESIGN_CONTEXT apstrāde + AUDIT trigger + WORKFLOW.md redesign paziņojums

---

## v4.2.0 — 2026-03-06
### F5 Design Prompt — Dynamic Design Selection + Layout Composition

#### Izmainīts
- **`prompts/F5_design.txt`** — pilna pārrakstīšana:
  - **Dynamic Design Selection** — obligāts pirmais solis: izvēlas vienu no 4 vizuālajiem virzieniem (Premium / SaaS / Editorial / Conversion) pirms CSS ģenerēšanas
  - **Layout Composition Rules** — sekciju kombinēšanas loģika, novērš automātisku "Hero → Features → Pricing" struktūru
  - **Section Layout Patterns** — 5 atļautie layout tipi (Split / Stacked Editorial / Comparison / Proof / Deep Feature)
  - **Section Rhythm** — aizliegts vienāds atkārtojums, definēts dinamiskais ritms
  - **Whitespace Strategy** — spacing pielāgojas price_point un auditorijai
  - **Hero Design Rules** — centered hero aizliegts, 3 alternatīvie layout piemēri
  - **Visual Priority Rules** — Primary / Secondary / Supporting klasifikācija
  - **Design Anti-Patterns** — explicit aizliegumu saraksts
  - **AI Template Aizliegumi** — paplašināts ar konkrētiem pattern piemēriem

---

## v4.1.0 — 2026-03-06
### F6–F10 Slash Command faili + globālie symlinks

#### Jauns
- **`.claude/commands/F6.md`** — E-Commerce Conversion Specialist komanda (trigger: ECOMMERCE_CONFIG._active = true)
- **`.claude/commands/F7.md`** — Email Funnel Specialist komanda (trigger: EMAIL_CONFIG.platform ≠ nav)
- **`.claude/commands/F8.md`** — Integration Architect komanda (trigger: existing_systems ≠ "")
- **`.claude/commands/F9.md`** — SaaS Product Strategist komanda (trigger: PROJECT_TYPE = saas_platforma)
- **`.claude/commands/F10.md`** — App Flow Architect komanda (trigger: PROJECT_TYPE = mobile_app)
- **`~/.claude/commands/F6–F10.md`** — globālie symlinks — `/F6`–`/F10` komandas tagad pieejamas no jebkura projekta

#### Izmainīts
- **`README.md`** — pilna pārrakstīšana: AI_OS uzstādīšana, projektu veidošana, realizācijas varianti (hosting, serveris, e-pasti, maksājumi, piegāde, savienojums)
- **`.claude/commands/EXTRACT.md`** — WORKFLOW.md ģenerēšana katrā projektā; `$HOME` (nevis `$BASE`) kļūdu novēršana
- **`memory/agents.md`** — jauns kompakts F1–F10 aģentu references fails (ielādē reizi sesijā, nav jāpārlasa agents/ mapes faili)

---

## v4.0.0 — 2026-03-02
### Enterprise Agent System — Internal Architecture Refactor

#### BREAKING (internal — ārējā uzvedība nemainās)
- **S1–S5 komandas dzēstas** — `.claude/commands/S[1-5].md` noņemts
- **S1–S5 promti dzēsti** — `prompts/S[1-5]_*.txt` noņemts
- **CLAUDE.md** — atjaunināts uz v4.0 ar jauno engine arhitektūras aprakstu

#### Jauns
- **`core/normalize.js`** — Blueprint normalizer: fills defaults, coerces types, sets capability flags (_active, email_marketing, requires_integration)
- **`core/analysis.js`** — Capability analyzer: reads normalized blueprint → returns flags object
- **`core/activation_engine.js`** — Deterministic activation: queries registry/agents.json → builds ordered activation_map. Agents cannot self-activate.
- **`core/orchestrator.js`** — Main controller: normalize → analyze → activate → write activation_map.json → update PHASE_PLAN. CLI: `node core/orchestrator.js [slug]`
- **`core/validation_engine.js`** — Quality gate enforcer: PASS≥8 · WARN 6-7 · FAIL<6 (blocks progression)
- **`registry/agents.json`** — Agent registry v4.0.0: 10 agents (F1–F10) with full schemas — expertise_model, triggers, input/output schema, constraints, risk_awareness
- **`agents/strategy/conversion-strategist.md`** — Full enterprise agent definition: Identity · Expertise Model · Constraints · Trigger · Input/Output Schema · Execution Protocol · Risk Awareness · Quality Criteria
- **`agents/ux/ux-architect.md`** — F2 agent definition
- **`agents/copy/copywriter.md`** — F3 agent definition
- **`agents/tech/tech-architect.md`** — F4 agent definition
- **`agents/design/ui-designer.md`** — F5 agent definition
- **`agents/ecommerce/ecommerce-specialist.md`** — F6 agent definition
- **`agents/email/email-specialist.md`** — F7 agent definition
- **`agents/integration/integration-architect.md`** — F8 agent definition
- **`agents/saas/saas-strategist.md`** — F9 agent definition
- **`agents/mobile/app-architect.md`** — F10 agent definition

#### Engine plūsma (jaunā)
```
blueprint.json → normalize → analysis → activation_engine → activation_map.json
→ orchestrator (F1→FN) → [QUALITY → DEBUG → Director] → F[N].md
→ validation_engine (gate check) → next phase
```

#### Izdzēstais (legacy)
- `prompts/S1_strategy.txt` `S2_structure.txt` `S3_copy.txt` `S4_tech.txt` `S5_design.txt`
- `.claude/commands/S1.md` `S2.md` `S3.md` `S4.md` `S5.md`

#### Performance
- Token patēriņš samazināts: aģenti lasa tikai savus inputus no activation_map (nevis pilnu blueprint)
- Orchestrator deterministisks: secību nosaka registry, ne teksta parsing

---

## v3.7.0 — 2026-03-02
### Strukturēta projekta mapju hierarhija

#### Izmainīts
- **`EXTRACT.md`** — 3. solis tagad izveido pilnu projekta struktūru: `public/` (frontend) + `server/` (backend) ar apakšmapēm
- **`F2.md`** — `preview.html` → `public/index.html`; pievienots `<script src="script.js">` tags
- **`F3.md`** — atjaunina `public/index.html` (nevis `preview.html`)
- **`F4.md`** — atjaunina `public/index.html` (nevis `preview.html`)
- **`F5.md`** — `style.css` → `public/style.css`; pievienots `public/script.js` ģenerēšana (smooth scroll, mobile nav, form handler)

#### Projekta struktūra
```
[slug]/
├── blueprint.json, F1-F5.md, proposal.*   ← Engine faili
├── public/                                 ← → Hosting public_html
│   ├── index.html, style.css, script.js
│   └── assets/images/ + fonts/
└── server/                                 ← → Servera kods
    ├── api/      ← Form endpoints
    ├── admin/    ← Admin panelis
    ├── data/     ← JSON krātuve
    └── uploads/  ← Failu pielikumi
```

---

## v3.6.0 — 2026-03-02
### HTML Preview Pipeline — vizuāls progress pa posmiem

#### Izmainīts
- **`F2.md`** — SAVE blokam pievienots HTML WIREFRAME solis: ģenerē `preview.html` — semantisks HTML5 skelets ar visām sekcijām no F2 arhitektūras un [PLACEHOLDER] tekstu
- **`F3.md`** — SAVE blokam pievienots HTML KOPIJA solis: nolasa `preview.html` → aizvieto visus [PLACEHOLDER] ar reālu kopiju no F3 izvades
- **`F4.md`** — SAVE blokam pievienots HTML SEO/META solis: pievieno `preview.html` <head> sadaļā meta tagus, OG, Twitter Card, Schema.org JSON-LD, canonical, preconnect
- **`F5.md`** — SAVE blokam pievienots HTML PILNS DIZAINS solis: ģenerē `style.css` ar pilnu dizaina sistēmu (CSS custom properties, typography, layout, responsive, animācijas) + pievieno `<link>` preview.html

#### Workflow
F2 → preview.html (struktūra) → F3 → +kopija → F4 → +SEO → F5 → +style.css = gatava lapa
Katru posmu var atvērt browser un redzēt progresu reāllaikā.

---

## v3.5.0 — 2026-03-02
### Globālā komandu instalācija — darbs no jebkuras mapes

#### Jauns
- **`~/.claude/commands/`** — visas AI_OS_2.0 komandas symlinkotas globāli → pieejamas jebkurā VS Code projektā
- **`~/.claude/agents/`** — QUALITY + DEBUG aģenti globāli
- **`~/.claude/VARS.md`** — engine mainīgie globāli

#### Workflow izmaiņas
- Agrāk: vienmēr jāstrādā no `AI_OS_2.0/` VS Code mapes
- Tagad: atver jebkuru projekta mapi → /F1, /AUTO u.c. darbojas uzreiz
- Vienas reizes uzstādīšana — nav atkārtojama katram projektam

---

## v3.4.0 — 2026-03-02
### Requirements Router — automātiska prasību sadalīšana fāzēs

#### Izmainīts
- **`EXTRACT.md`** — pievienots REQUIREMENTS ROUTER solis: pēc PHASE_PLAN ģenerēšanas automātiski skenē visus brīvteksta laukus (core_problem, core_outcome, EC11 custom_requirements, SECTION_NOTES, design_exclusions utt.) → klasificē pēc satura → ieraksta `PHASE_RESOURCES.F[N].extra_requirements` · gala paziņojumā rāda kopsavilkumu par routing rezultātu

#### Routing loģika
| Saturs | → Fāze |
|--------|--------|
| stratēģija, pozicionēšana, piedāvājums, klients | F1 |
| struktūra, lapas, navigācija, UX, flow | F2 |
| teksts, copy, tonis, vēstījums, saturs | F3 |
| tehnoloģija, platforma, SEO, API, drošums | F4 |
| dizains, krāsas, fonts, brends, vizuāls | F5 |
| veikals, checkout, produkts, piegāde | F6 |
| e-pasts, Klaviyo, automation, mārketings | F7 |

---

## v3.3.0 — 2026-03-02
### /AUTO — Pilna pipeline vienā komandā

#### Jauns
- **`.claude/commands/AUTO.md`** — izpilda visu PHASE_PLAN.phases secībā bez direktora apstiprinājumiem: F[1..N] → PRICE → PROPOSAL → PDF → HANDOFF → kopsavilkums

#### Izmainīts
- **`CLAUDE.md`** — `/AUTO` pievienots CMD; FLOW sadalīts MANUAL/AUTO variantos

---

## v3.2.0 — 2026-03-02
### /HANDOFF — Projekta nodošanas instrukcija un setup guide

#### Jauns
- **`.claude/commands/HANDOFF.md`** — jauna komanda: lasa blueprint + F4/F6 → ģenerē pilnu uzstādīšanas instrukciju → saglabā `[slug]-setup-guide.md`
- **`prompts/HANDOFF_guide.txt`** — Technical Deployment Specialist: 10 sadaļas ar verifikāciju katram solim — Priekšnosacījumi · Hosting&Domain · Platform · Plugins · Integrāciju konfigurācija (API URL + admin ceļš) · Produktu katalogs · SEO · Analītika&Pikseļi · Testi · Go-Live čeklists

#### Izmainīts
- **`FINAL.md`** — Solis 4: nodošanas pakotnes paziņojums + atsauce uz `/HANDOFF`
- **`CLAUDE.md`** — `/HANDOFF` pievienots CMD + FLOW: `→FINAL→HANDOFF`

#### Nodošanas pakotne
```
[slug]-proposal.pdf       → KLIENTAM (piedāvājums + cenas)
[slug]-proposal-final.pdf → ja scope mainījās (/FINAL)
[slug]-final.md           → dev handoff dokuments
[slug]-setup-guide.md     → TEVI (hosting → instalācija → go-live)
```

---

## v3.1.0 — 2026-03-02
### Low-token multi-agent arhitektūra — kompresēts engine

#### Jauns
- **`.claude/VARS.md`** — centralizēts mainīgo fails: kompāniju standarti, quality kritēriji, tehniskie slieksni, auto-fāžu trigeri · maini šeit → ietekmē visas F-fāzes
- **`.claude/agents/QUALITY.md`** — vienots Quality aģents (1× definēts, referenciāls no visām F-fāzēm; iepriekš inline 5×)
- **`.claude/agents/DEBUG.md`** — vienots Debug aģents (1× definēts; iepriekš inline 5×)
- **`.claude/commands/BOOT.md`** — sesijas projekta ielādētājs · kešo blueprint kontekstu · F1–F5 NEatkārto blueprint lasīšanu

#### Izmainīts
- **`CLAUDE.md`** — 122 rindas → 18 rindas (kompresēts engine routing; detaļas → `.claude/VARS.md` + `docs/`)
- **`.claude/commands/F1.md`–`F5.md`** — ~100 rindas → ~30 rindas katrs (Quality/Debug inline → agents/ reference)

#### Arhitektūra
4 slāņi: `CLAUDE.md` (routing) · `VARS.md` (mainīgie) · `agents/` (Quality+Debug) · `commands/` (F-fāzes)
Token ietaupījums: −104 rindas katrā ziņojumā (CLAUDE.md) · −350 rindas per sesiju (F-komandas) · bez blueprint dubultlasīšanas

---

## v3.0.0 — 2026-03-02
### AI_OS Studio v3.0 — F-fāžu aģentūra ar auto-orkestrāciju un kvalitātes vārtiem

#### Jauns
- **F1.md – F5.md** (`.claude/commands/`) — pilna F-fāžu aģentūra nomaina S1–S5; katras fāzes iekšā 8 soļi: BRIEF → izpilde → QUALITY AĢENTS → DEBUG AĢENTS → DIREKTORA APSTIPRINĀŠANA → saglabāšana
- **QUALITY AĢENTS** (katrā F-fāzē automātiski) — fāzei specifiska 5-kritēriju novērtēšana pēc top-kompāniju standartiem (McKinsey, Nielsen Norman, Ogilvy, Google Search Central, Apple Design Awards)
- **DEBUG AĢENTS** (katrā F-fāzē automātiski) — minimālas, mērķtiecīgas korekcijas pēc Quality ieteikumiem; katram labojumam `[FIXED]` logs ar pamatojumu
- **DIREKTORA APSTIPRINĀŠANAS VĀRTI** — pēc katras F-fāzes direktors redz pilno izvadi + Quality Score + Debug korekcijas; atbild ar `ok` / `labo: [teksts]` / `atkārtot`
- **`NEW-DEPT.md`** (`.claude/commands/`) — dinamiska jaunas F[N] nodaļas pievienošana: izveido komandu, promtu, papildina anketu, atjaunina PHASE_PLAN
- **`prompts/F1_strategy.txt`** — Conversion Strategist (McKinsey + David Ogilvy + Jeff Bezos customer obsession + Ries & Trout positioning + JTBD + Blue Ocean)
- **`prompts/F2_structure.txt`** — UX Architect (Apple HIG + Nielsen Norman 10 Heuristics + Morville IA + Progressive Disclosure + Google Mobile-First)
- **`prompts/F3_copy.txt`** — Direct Response Copywriter (Joanna Wiebe VoC + PAS/AIDA formulas + Specificity Principle + Seth Godin Permission Marketing)
- **`prompts/F4_tech.txt`** — Tech Architect (Google Core Web Vitals LCP/INP/CLS + Vercel architecture + Schema.org JSON-LD + OWASP Top 10)
- **`prompts/F5_design.txt`** — UI Designer (Apple Design Awards + Linear.app tokens + Dieter Rams 10 Principi + WCAG 2.1 AA + 8-Point Grid + Stripe visual trust)
- **`docs/system_flow.svg`** — SVG vizualizācija visai sistēmas loģikai (1260×930px, dark theme, 5 zonas)

#### Izmainīts
- **`EXTRACT.md`** — paplašināts ar ORCHESTRATOR soli: analizē blueprint laikus → ģenerē `PHASE_PLAN[]` ar pamata + auto-pievienotām fāzēm → paziņo direktoram
- **`docs/blueprint_data_schema.json`** — versija 2.0 → 3.0; pievienots `PHASE_PLAN` lauks (`phases[]`, `auto_added{}`, `custom[]`, `current_phase`, `completed[]`); PHASE_RESOURCES sadaļas pārsauktas S1–S5 → F1–F5
- **`CLAUDE.md`** — pilnībā pārrakstīts kā v3.0: F-fāžu komandu tabula, auto-fāžu trigeru tabula, 8-soļu izpildes loģika, atjaunināta failu struktūra

#### Arhitektūra
```
QUESTIONNAIRE → /EXTRACT (Orchestrator) → PHASE_PLAN[]
  ↓ katrai F-fāzei:
  F[N] izpilde → Quality Aģents → Debug Aģents → Direktora OK
  → F[N].md saglabāts → nākamā fāze
```

Auto-fāžu trigeri: `ecommerce._active=true` (F6) · `email_marketing` (F7) · `existing_systems≠tukšs` (F8) · `PROJECT_TYPE=saas` (F9) · `PROJECT_TYPE=mobile_app` (F10)

---

## v2.23.0 — 2026-02-28
### Sadaļu papildu piezīmes + failu augšupielāde anketā

#### Jauns
- **Sadaļu piezīmes** (`app/app.js`) — katras anketas sadaļas apakšā pievienots "Papildu piezīmes" teksta lauks brīvā formātā; tiek saglabāts `SECTION_NOTES` objektā `blueprint.json`
- **Failu augšupielāde** — saziņas sadaļā pievienota augšupielādes zona (logo, brenda grāmata, saturs, references); atbalsta PNG, JPG, SVG, PDF, DOCX līdz 5 MB, max 5 faili; `CLIENT_FILES` saglabājas `blueprint.json`
- **`/api/upload` endpoint** (`server.js`) — POST ar base64 datiem → saglabā `~/Documents/Web/.uploads/`; `handleExtract` pārkopē failus uz projekta mapi un pievieno `projectPath`

#### Izmainīts
- **README.md** — noņemtas sadaļas kas dublē `docs/setup/`; pievienota atsauce

---

## v2.22.1 — 2026-02-28
### Dokumentācija un UI labojumi

#### Jauns
- **`docs/setup/`** — 7 MD faili: sākšana, komandas, engine pielāgošana, klientu hosting, platformas, e-pasts, produkta apraksts

#### Izmainīts
- **Success screen** — cenas displejs nomainīts uz tier etiķeti ("Projekts analizēts · Premium") — novērš sticker shock bez konteksta

---

## v2.22.0 — 2026-02-28
### Divpakāpju cenu sistēma — sākotnējais + galējais piedāvājums

#### Jauns
- **`SCOPE_FINAL` lauks** (`docs/blueprint_data_schema.json`) — izseko darba apjoma izmaiņas pēc sākotnējā piedāvājuma; satur `changes[]` masīvu ar `{ action, item, reason }` objektiem un `notes` teksta lauku
- **`calcFinal(blueprint)`** (`pricing/auto_price.js`) — pielieto SCOPE_FINAL.changes[] deltas uz sākotnējo PRICING_RESULT (pievieno/noņem addons), pārrēķina total ar esošajiem multiplikatoriem; atgriež PRICING_RESULT_FINAL ar `delta` lauku (starpība vs sākotnējo)
- **`/api/finalize` endpoint** (`app/server.js`) — POST `{ folderPath }` → nolasa blueprint.json → izsauc `calcFinal` → saglabā `PRICING_RESULT_FINAL` → ģenerē `[slug]-proposal-final.json` + PDF fonā; atgriež `{ total, delta, proposalFinalPath, pdfFinalPath }`

#### Izmainīts
- **`.claude/commands/FINAL.md`** — pievienots Solis 0 (scope pārskatīšana): Claude pārskata PHASE_RESOURCES.*.extra_requirements, jautā par scope izmaiņām, ja ir — aizpilda SCOPE_FINAL un izsauc /api/finalize; ja nav — galējais piedāvājums = sākotnējais

#### Rezultāts
Projekta mapē var būt divi piedāvājumi: `[slug]-proposal.json` (sākotnējais, nekad netiek mainīts) un `[slug]-proposal-final.json` (galējais pēc scope pārskatīšanas ar faktiskajām izmaksām un delta).

---

## v2.21.0 — 2026-02-28
### Auto PDF ģenerēšana serverī + Success Screen uzlabojumi

#### Jauns
- **`/api/generate-pdf` endpoint** (`server.js`) — POST `{ proposalPath }` → palaiž `node pricing/generate_pdf.js` kā child process → atgriež `{ success, pdfPath }`
- **`/api/open-file` endpoint** (`server.js`) — POST `{ filePath }` → atver failu ar macOS `open` komandu (Preview/Finder)
- **`generatePdfBackground(proposalPath)`** (`app.js`) — async funkcija: aktivizē `/api/generate-pdf` fonā pēc success screen parādīšanās; kad PDF gatavs → atjaunina pogas stāvokli uz "✅ Atvērt PDF"
- **`openPdf()`** (`app.js`) — atver ģenerēto PDF caur `/api/open-file`

#### Izmainīts
- **`handleExtract`** (`server.js`) — atgriež papildus laukus: `proposalPath`, `pdfPath`, `tier`, `total`
- **`showSuccess(data)`** (`app.js`) — rāda cenu + tier (zaļā krāsā, 28px), rāda `#success-file-actions` ar PDF un mapes pogām, triggerē `generatePdfBackground()`
- **`app/index.html`** success overlay — pievienoti `#success-price` un `#success-file-actions` (PDF poga + mapes poga)
- **`app/style.css`** — pievienoti stili `#success-price` (28px, zaļš) un `#success-file-actions` (flex row)

#### Rezultāts
Pēc anketas iesniegšanas: success screen uzreiz rāda aprēķināto cenu + tier. Fonā sākas PDF ģenerēšana (~4s). Kad PDF gatavs — kļūst aktīva "✅ Atvērt PDF" poga. "📁 Atvērt mapi" atver projekta mapi Finder.

---

## v2.20.0 — 2026-02-28
### Auto-pricing pēc blueprint izveides

#### Jauns
- **`pricing/auto_price.js`** — determinisks Node.js cenu aprēķina modulis bez npm dependency; eksportē `calcPrice(blueprint)` → PRICING_RESULT un `buildProposal(blueprint, pricing)` → proposal struktūra
- **`server.js` auto-flow** — `handleExtract` pēc `blueprint.json` saglabāšanas automātiski izpilda `calcPrice` + `buildProposal` → saglabā PRICING_RESULT blueprint.json iekšā un ģenerē `[slug]-proposal.json` blakus

#### Rezultāts
Pēc anketas aizpildīšanas projektā uzreiz parādās 2 faili: `blueprint.json` (ar `PRICING_RESULT`) un `[slug]-proposal.json`. PDF var ģenerēt nekavējoties: `node pricing/generate_pdf.js`.

---

## v2.19.0 — 2026-02-28
### Automated Pricing & Proposal System

#### Jauns
- **`docs/pricing_schema.json`** — mašīnlasāmas cenu konstantes (bāzes cenas, addoni, multiplikatori, maksājumu grafiks, derīguma termiņš); šo failu rediģē lietotājs lai mainītu cenu politiku
- **`docs/pricing_model.md`** — cenas politikas dokumentācija cilvēkam lasāmā formā ar formulas skaidrojumu, tieru aprakstiem un kad mainīt cenas
- **`pricing/scope_rules.md`** — sarežģītības punktu tabula ar blueprint.json lauku mapingiem; Claude izmanto izpildot `/PRICE`
- **`.claude/commands/PRICE.md`** — `/PRICE` slash komanda: nolasa blueprint.json → aprēķina complexity score → piemēro formulu no pricing_schema.json → izvada breakdown → saglabā PRICING_RESULT
- **`.claude/commands/PROPOSAL.md`** — `/PROPOSAL` slash komanda: nolasa PRICING_RESULT → ģenerē executive summary + scope → saglabā [slug]-proposal.json
- **`pricing/proposal_template.html`** — 6 lappušu PDF templāts (A4, print-ready): Cover, Pārskats, Darba apjoms (iekļauts/izslēgts), Tehniskie risinājumi, Cenu aprēķins, Noteikumi + paraksts
- **`pricing/generate_pdf.js`** — Node.js PDF ģenerators: nolasa proposal.json (+ blueprint.json papildatribūtiem), aizvieto `{{PLACEHOLDER}}` tokenus, renderē ar Puppeteer (headless Chrome), saglabā A4 PDF ar drukas krāsām
- **`pricing/README.md`** — pilna lietošanas instrukcija: /PRICE → /PROPOSAL → generate_pdf.js darba process, npm uzstādīšana, cenu maiņas kārtība

#### Loģika
Trīs slāņu cenu sistēma: Scope Engine (0–3=Basic, 4–6=Advanced, 7+=Premium) → Pricing Engine `(bāze + Σ addoni) × multiplikatori` → Proposal Generator (JSON + PDF). Claude aprēķina pēc formulas — neizdomā un nemaina cenas. Visa politika dzīvo `docs/pricing_schema.json`.

---

## v2.18.0 — 2026-02-28
### Liquid glass — tikai instrukcijas lapa (Apple UX pieeja)

#### Jauns
- **`guide.html` `#guide-section-nav`** — frosted glass (sticky, `backdrop-filter: blur(20px) saturate(180%)`, `top: 52px`) — nav pills paliek redzamas ritinot

#### Izmainīts
- **`style.css` `.q-card`** — atgriezts pie vienkārša stila (`var(--surface)`, `var(--shadow-sm)`); liquid glass noņemts no anketas kartītēm
- **`style.css` `#guide-overlay`** — noņemts `backdrop-filter: blur` (Apple UX: dim bez blur, jo guide panelis ir opaque); `background: rgba(0,0,0,0.48)`
- **`style.css` `#guide-frame-wrap`** — liquid glass efekts uz rāmja: `background: #FFFFFF`, dziļa ēna `0 48px 96px rgba(0,0,0,0.40)`, inset augšas specular, `::before` gradient rim bevel (145deg, balts → tumšs)
- **`style.css` `#guide-overlay-close`** — pielāgots gaišai paletei (balts panelis fons)
- **`guide.html` `body`** — `background: #FFFFFF` (tīri balta lapa overlay iekšā)
- **`guide.html` `#guide-hero`** — `background: #FFFFFF` ar subtilu radial gradient
- **`guide.html` `.guide-q`** — balts satura bloks: `#FFFFFF`, subtils border `rgba(0,0,0,0.06)`, glass shadow
- **`guide.html` `.guide-q-body`** — border-top `rgba(0,0,0,0.05)` vietā `var(--border-2)`
- **`guide.html` `.guide-option`** — viegli pelēks skaidrojuma bloks: `#F5F5F7`
- **`guide.html` `#guide-footer`** — `#FFFFFF`, border `rgba(0,0,0,0.06)`

#### Loģika
Liquid glass efekts ir uz `#guide-frame-wrap` rāmja (gradient rim + specular + dziļa ēna).
Guide lapas saturs ir tīri balts — lasāms pret tumšo `rgba(0,0,0,0.48)` dima fonu.
Blur fona aiz guide nav — tā nav vajadzīga, jo panelis ir pilnīgi necaurspīdīgs.

---

## v2.17.0 — 2026-02-28
### Ceļveža overlay (liquid glass)

#### Jauns
- **`style.css` `#guide-overlay`** — pilnekrāna fixed overlay ar `backdrop-filter: blur(14px) saturate(160%)` (liquid glass efekts), 40px padding, `opacity/pointer-events` pārslēgšana, z-index 500
- **`style.css` `#guide-frame-wrap`** — nepārredzams noapaļots panelis (border-radius 20px), box-shadow, scale+translateY ieejas animācija
- **`style.css` `#guide-overlay-close`** — absolūti pozicionēta aizvēršanas poga augšā pa labi
- **`index.html` guide overlay HTML** — div ar iframe pirms `</body>`; klikšķis uz fona aizvēr overlay
- **`app.js` `openGuideOverlay(sectionId)`** — iestata `iframe.src = 'guide.html#sX'`, pievieno `.open` klasi, bloķē body scroll
- **`app.js` `closeGuideOverlay()`** — noņem `.open`, atjauno scroll, tīra iframe src pēc animācijas (260ms timeout)

#### Izmainīts
- **`app.js` `renderQuestion`** — ceļveža poga: `<a href="..." target="_blank">` → `<button onclick="openGuideOverlay('sX')">`
- **`index.html` ESC handler** — Escape pirmkārt aizver guide overlay (ja atvērts), tikai tad — modālus
- Mobilais responsive: `#guide-overlay` padding 16px, border-radius 14px zem 700px

---

## v2.16.0 — 2026-02-28
### Pilna LV/EN divvalodība — anketa un ceļvedis

#### Jauns
- **`app.js` EN_T** — pilns angļu tulkojumu objekts: 13 sadaļas, 50+ jautājumi, 100+ atbilžu varianti, qopts per-jautājumu overrides, groups (EC2/EC3), review lauki
- **`app.js` i18n helpers** — `getLang()`, `tSec()`, `tQ()`, `tOpt()`, `tGroup()` ar LV fallback
- **`guide.html` CSS** — `html.lang-en .lv-only` / `html.lang-lv .en-only` mehānisms
- **`guide.html` EN tulkojumi** — visas 11 sadaļu virsraksti un apraksti, 20+ jautājumu zīmes un "kāpēc" teksti, naviācijas pills, hero meta, dividers, callouts, footer CTA

#### Izmainīts
- **`app.js` render funkcijas** — `renderSidebar`, `renderQuestionsSection`, `renderQuestion`, `renderChips`, `renderGroupedChips`, `renderRadioList`, `renderReview` → izmanto i18n helperi
- **`app.js` renderSection()** — pievienots `'refresh'` virziens (bez animācijas) valodas pārslēgšanai
- **`index.html` setLangApp()** — pēc valodas maiņas re-render `renderSidebar()`, `renderSection('refresh')`, `renderNavButtons()`
- **`guide.html` setLangGuide()** — pievienots `className` toggle + `data-en` atribūtu apstrāde + lapas title maiņa
- **`guide.html` .ghead-inner** — `max-width: 1080px` → `760px` (atbilst satura platumam)
- **`guide.html` .guide-footer-inner** — `max-width: 1080px` → `760px`

#### Izlabots
- **`app.js` guide btn** — `href="/guide.html#sX"` → `href="guide.html#sX"` (relatīvs ceļš), `target="_self"` → `target="_blank"`

---

## v2.15.0 — 2026-02-27
### Ceļvedis — sadaļa I (E-pasta Mārketings)

#### Jauns
- **`guide.html` sadaļa I** — pilns E-pasta Mārketinga ceļvedis ar 6 jautājumiem:
  - I1: Vai plānots e-pasta mārketings? (pilna automatizācija / newsletter / transakciju) + atšķirību skaidrojums
  - I2: E-pasta platformas salīdzinājums (Brevo, Mailchimp, Klaviyo, ActiveCampaign, Omnisend) ar cenu un limitu norādi
  - I3: Automatizācijas scenāriju skaidrojums (welcome, pamestais grozs, pēc pirkuma, lead nurturing, reaktivācija)
  - I4: Personalizācijas līmeņi (pamata / vidēja / augsta ar dinamisko saturu)
  - I5: Esošais e-pasta saraksts + GDPR brīdinājums
  - I6: Integrācijas ar CRM, e-komerciju, formām, analītiku

#### Izmainīts
- **`guide.html` sekciju nav** — pievienots "I — E-pasts" pills starp H un EC
- **Skaitļi hero sadaļā** — "8 sadaļas" → "9 sadaļas", "35+ jautājumi" → "40+ jautājumi"

---

## v2.14.0 — 2026-02-27
### Konsistents header/footer + LV/EN visu lapu + RU noņemts

#### Jauns
- **LV/EN valodu pārslēgšana** — visu trīs lapu galvenē (landing, anketa, ceļvedis); kopīgs `localStorage` atslēga `'lang'`
- **`guide.html`** — pilnīgi pārveidots header un footer: landing.html stils (frosted glass, tāds pats augstums 52px, logo + LV/EN + nav pogas)
- **`guide.html`** — pievienots `<footer>` ar navigāciju uz Galvenā / Anketa / FAQ
- **`app/style.css`** — pievienoti `--blue: #007AFF` un `--blue-light` kā CSS mainīgie

#### Izmainīts
- **`app/index.html`** header — logo pārvietots **kreisajā** (kā galvenajā lapā), centrs: lapas nosaukums + solis, labā: LV/EN + "Galvenā" poga (pill stils)
- **`app/index.html`** — noņemts `header-back`, vietā `header-home` pill pogas ar hover efektu
- **`landing.html`** — noņemta `RU` valodas poga un viss `ru: {...}` tulkojumu bloks
- **`guide.html`** hero — noņemts zils gradients → atbilst sistēmas fona stilam; CTA sekcija no zila gradienta uz tumšu toni
- **`app/app.js`** — `renderNavButtons()` un `showSuccess()` respektē aktuālo valodu

#### Izlabots
- `var(--blue)` un `var(--blue-light)` vairs nav nedefinēti mainīgie — definēti gan `style.css`, gan `guide.html` `<style>` blokā

---

## v2.13.0 — 2026-02-27
### Pre-execution BRIEF visās fāzēs S1–S5

#### Jauns
- **BRIEF solis** katrā fāzē pirms pilnās izvades ģenerēšanas
- Katrs BRIEF parāda: projekta datus, izvēlēto pieeju, uzmanības punktus
- **Apstiprinājuma punkts** — `jā` vai korekcijas pirms pilnās ģenerēšanas
- S1: pozicionēšana · S2: arhitektūra · S3: tonis+proof · S4: steks+hostings · S5: vizuālais virziens

---

## v2.12.0 — 2026-02-27
### Hint apraksti visiem anketas jautājumiem

#### Jauns
- Pievienoti `hint` apraksti visiem trūkstošajiem jautājumiem (Q0b, Q0d, Q2–Q9, Q11–Q26, EC1, EC4–EC6, EC9, EC10)
- Katrs hint īsi izskaidro, **kāpēc** jautājums ir svarīgs un **uz ko tas ietekmē**
- Konsistenta `hint` klātbūtne visās anketas sadaļās (0, A–I, EC)

---

## v2.11.0 — 2026-02-27
### UX uzlabojumi — ceļvedis, "?" poga, stāvokļa saglabāšana

#### Jauns
- **`?` poga** pie katra jautājuma — aizved uz `guide.html#{sadaļa}` (Apple HIG stils, apaļa, zila)
- **Atbilžu sub teksti** — `chip-sub` klase `renderChips` — īss skaidrojums redzams zem katras atbildes
- **localStorage stāvokļa saglabāšana** — anketa saglabā progresu; atgriežoties no ceļveža, visi aizpildītie lauki saglabājas
- **`guide.html` izcēlums** — URL hash sadaļa tiek izcelta ar zilu kreiso robežu un fona gradientu
- **`guide.html` atpakaļ poga** — "← Turpināt anketu" redzama galvenē, ja eksistē saglabāts stāvoklis

#### Izmainīts
- `renderQuestion` — jauns `.q-label-row` wrapperis ar `guideBtn` blakus `q-label`
- `renderChips` — pievienots `${o.sub}` ar klasi `.chip-sub`
- `style.css` — pievienoti `.q-label-row`, `.q-guide-btn`, `.chip-sub` stili

---

## v2.10.0 — 2026-02-27
### .claude/settings.json — Pilnas atļaujas autonomai izpildei

#### Jauns
- **`.claude/settings.json`** — automātiskās atļaujas visiem rīkiem bez apstiprinājuma
  (Read, Write, Edit, Glob, Grep, WebFetch, WebSearch, Bash git/node/ls/mkdir/cp/open)

---

## v2.9.0 — 2026-02-26
### E-pasta Mārketinga sadaļa

#### Jauns
- **Anketa sadaļa I** — E-pasta Mārketings (Q_EM1–Q_EM6)
  - Q_EM1: Vai plānots e-pasta mārketings? (pilna automatizācija / newsletter / transakciju)
  - Q_EM2: Platformas izvēle (Brevo, Mailchimp, Klaviyo, ActiveCampaign, Omnisend)
  - Q_EM3: Automatizāciju scenāriji (welcome, pamestais grozs, reaktivācija, lead nurturing, pēcpirkuma, newsletter, transakciju)
  - Q_EM4: Personalizācijas līmenis (pamata / vidēja / augsta ar dinamisku saturu)
  - Q_EM5: E-pasta saraksta stāvoklis (no nulles → virs 5000)
  - Q_EM6: Integrācijas (CRM, e-komercija, SMS, analytics)
- **`docs/email_marketing.md`** — pilna metodika
  - Platformu salīdzinājuma tabula ar cenām un limitiem
  - 5 automatizāciju secību shēmas ar laiku (welcome, pamestais grozs, lead nurturing, reaktivācija, pēcpirkums)
  - Personalizācijas metodika (tokens, segmentācija, dinamisks saturs ar Liquid/Jinja)
  - Tehniskie uzstādīšanas varianti (Brevo API kods, Klaviyo Shopify, Mailchimp HTML forma)
  - DNS ieraksti deliverability uzlabošanai (SPF, DKIM, DMARC)
- **`EMAIL_CONFIG`** bloks `buildBlueprint()` — saglabājas blueprint.json

#### Izmainīts
- **`prompts/S4_tech.txt`** — sadaļa 9: e-pasta uzstādīšana pēc EMAIL_CONFIG datiem
  (platformas ieteikums, automatizāciju shēma, personalizācija, DNS ieraksti)

---

## v2.8.0 — 2026-02-26
### Anti-spam, koda aizsardzība, nekomercīlie projektu tipi

#### Jauns
- **Anti-spam aizsardzība** — honeypot lauks + laika pārbaude (< 8 sek = bots bloķēts)
- **`Q1`** — jauni projektu tipi: sporta klubs/komanda, organizācija/NGO, pasākumu vieta/iestāde, informatīva mājaslapa
- **`Q2`** — jauni ienākumu modeļi: biedru maksas/reģistrācija, sponsorēšana/ziedojumi, nav ieņēmumu modeļa
- **`Q14`** — jaunas konversiju darbības: kļūt par biedru, spēļu grafiks, rezultāti, sazināties

#### Izmainīts
- **`netlify.toml`** — build komanda: terser minifikācija app.js automātiski pie deploy
- **`app/index.html`** — honeypot input lauks (neredzams lietotājam)

---

## v2.7.0 — 2026-02-26
### EmailJS fallback, slash commands, README režīmi

#### Jauns
- **`.claude/commands/`** — 7 komandu faili: `/EXTRACT` `/S1` `/S2` `/S3` `/S4` `/S5` `/CHECK` `/FINAL`
  Darbojas automātiski jebkurā jaunā Claude Code sesijā
- **EmailJS fallback** `app.js` — publicētajā versijā JSON lejupielādējas + nosūtās uz e-pastu
- **`EMAILJS_CONFIG`** bloks ar service/template/public key konfigurāciju

#### Izmainīts
- **`README.md`** — Lokālais vs Publicētais režīms ar praktisku darba procesu + Netlify deploy soļi + slash komandu tabula
- **`app/index.html`** — EmailJS SDK scripts
- **`app/app.js`** — `_HOW_TO_USE` bloks katrā blueprint.json (tika noņemts v2.7.1 dēļ privātuma)

#### Izlabots
- **Privātuma korekcijas** — noņemti iekšējie ceļi, Claude pieminēšana, "S4 fāze" teksti no klienta redzamajām vietām

---

## v2.6.0 — 2026-02-25
### Klienta Ceļvedis + Jauni Anketas Jautājumi

#### Jauns
- **`app/guide.html`** — interaktīvs izglītojošs ceļvedis pirms anketas aizpildīšanas
  - Sticky frosted-glass header ar brandu un "Sākt anketu →" pogu
  - Hero sadaļa ar gradienta fonu, statistika (10 sadaļas, 26+ jautājumi, 5 fāzes)
  - Sticky navigācijas pills (0, A–H, EC) ar smooth scroll
  - 10 sadaļas ar `<details>/<summary>` atvēramiem jautājumu skaidrojumiem
  - Visi tehniskie termini skaidroti latviskā valodā (SEO, CMS, VPS, cPanel, BNPL, banklink, API, schema.org, funnel, USP utt.)
  - `.guide-callout` info un brīdinājumu bloki
  - EC sadaļa: maksājumu veidi (banklink skaidrojums, BNPL), piegādes opcijas, checkout
  - Apakšas CTA un footer ar saiti uz anketu
- **`Q19b`** — Vai jums jau ir domēns? (jauns lauks `domain_status` tehniskajā sadaļā)
- **`Q21b`** — Kādas lapas vajadzīgas? (jauns checkbox lauks `required_pages` satura sadaļā)
- **`Q25b`** — Ko nevēlaties redzēt mājaslapā? (jauns checkbox lauks `design_avoid` dizaina sadaļā)
- **Sidebar guide poga** `index.html` — "Pirms sākt — izlasi ceļvedi" saite uz guide.html

#### Izmainīts
- **`app/style.css`** — pievienots `.sidebar-guide-link` stils (zils fons, hover efekts)
- **`app/index.html`** — sidebar footer papildināts ar guide saites pogu

---

## v2.5.0 — 2026-02-25
### SEO Automatizācija + Hostinga sadaļa + Dokumentācija

#### Jauns
- **Sadaļa H — SEO & Atrodamība** anketā (app.js)
  - Q_SEO1: Ģeogrāfiskais mērķis (Latvija / Baltija / ES / Globāli)
  - Q_SEO2: Lokālais SEO (fiziska adrese → LocalBusiness schema)
  - Q_SEO3: Atslēgvārdi (tekstlauks; ja tukšs — S4 ģenerē automātiski)
  - Q_SEO4: Satura mārketings (blog / case studies / FAQ lapas)
  - Q_SEO5: Attēlu SEO (pilna automatizācija / formula / manuāli)
  - Q_SEO6: Schema.org tipi (checkbox — Organization, Product, FAQ, Breadcrumb, Article, Service)
- **Sadaļa E paplašinājums** — 4 jauni hostinga/admin jautājumi
  - Q18b: Kas pārvaldīs saturu?
  - Q18c: Admin paneļa tips (WordPress / pašu veidots / Headless CMS / nav)
  - Q18d: Hostinga tips (cPanel / VPS / Cloud / Hibrīds)
  - Q18e: Arhitektūras sadalījums (monolīts / Frontend→cPanel+Admin→VPS / viss VPS / headless)
- **`SEO_CONFIG` bloks** blueprint.json struktūrā — automātiski aizpildās no anketas
- **`docs/seo_automation.md`** — personīgais SEO ceļvedis:
  - Attēlu failu nosaukumu formula + piemēri
  - Alt tekstu formula + piemēri
  - Node.js middleware kods automātiskai attēlu pārsaukšanai (sharp + slugify)
  - WordPress alt tekstu automatizācija (PHP)
  - Atslēgvārdu ģenerēšanas loģika (primārie, long-tail, lokālie)
  - Schema.org — kad ko lietot + gatavi JSON-LD piemēri
  - Lokālais SEO solis pa solim (Google Business Profile, NAP)
- **`docs/hosting_architecture.md`** — personīgais hostinga ceļvedis:
  - Opcija A: WordPress uz cPanel (Softaculous, soli pa solim)
  - Opcija B: Pašu admin uz VPS — Hetzner uzstādīšana, Nginx config, CORS, JWT
  - Opcija C: Headless CMS (Sanity/Strapi)
  - Blueprint sadalījuma loģika (ko S4 ģenerē pēc Q18c + Q18d kombinācijām)
  - Ātrā lēmumu tabula + hostinga cenu salīdzinājums
- **README.md** — pievienota "Ātrā palaišana" sadaļa augšā ar `node server.js` instrukcijām

#### Izmainīts
- **S4_tech.txt** — pilnīgi pārstrādāts, tagad iekļauj:
  - Automātisko SEO struktūras ģenerēšanu katrai lapai (URL + H1 + title + meta)
  - Attēlu SEO middleware koda ģenerēšanu (atkarīgs no `admin_type`)
  - Atslēgvārdu ģenerēšanu, ja `keywords` lauks ir tukšs
  - Gatavus Schema.org JSON-LD blokus
  - Hostinga arhitektūras sadaļu (balstoties uz Q18c + Q18d + Q18e)
  - `SEO_CONFIG` un `TECH_REQUIREMENTS` jauno lauku iekļaušana INPUT sadaļā

#### Izlabots
- `toggleChip()` — noņemts neizmantotais `triggers` parametrs (lint brīdinājums)

---

## v2.4.0 — 2026-02-25
### Frontend Aplikācija (Blueprint Wizard)

#### Jauns
- **`app/` mape** — pilnīga lokālā web aplikācija Blueprint anketas aizpildīšanai
- **`app/server.js`** — pure Node.js HTTP serveris (bez npm dependency)
  - Port 3000, lokāls (127.0.0.1)
  - `POST /api/extract` — izveido `~/Documents/Web/[slug]/blueprint.json`
  - `POST /api/open-folder` — atver mapi Finder (macOS `open`)
  - `POST /api/open-cursor` — atver projektu Cursor/VS Code
  - Static file serving no `__dirname`
- **`app/index.html`** — minimāls HTML apvalks
  - Sidebar (`#sidebar-nav`), progress bar (`#progress-fill`), viewport, nav-bar
  - Success overlay ar mapes ceļu un "Atvērt mapē" pogu
- **`app/style.css`** — Apple HIG inspirēts dizains
  - Design tokens: `--blue: #0071E3`, `--bg: #F5F5F7`, `--text: #1D1D1F`
  - Frosted glass sidebar (`backdrop-filter: blur(24px) saturate(180%)`)
  - Chip komponentes (pill-shaped, blue fill atzīmēts)
  - Radio rows (card-style ar animētu dot)
  - Slide animācijas (`slideIn` / `slideInBack` / `slideOut`)
  - Success overlay ar `popIn` animāciju
  - `.btn-generate` ar gradient + hover lift efektu
  - Responsive (sidebar slēpjas < 700px)
- **`app/app.js`** — pilna formas loģika
  - `BASE_SECTIONS` — 8 sadaļas (0, A–G) ar visiem jautājumiem Q0a–Q26
  - `EC_SECTION` — e-komercijas sadaļa ar grupētiem chip jautājumiem (EC1–EC11)
  - `REVIEW_SECTION` — pārskats + "Ģenerēt Blueprint" poga
  - `state` objekts (step, answers, ecActive, sections, lastResult, direction)
  - `slugify()` — teksts → URL-draudzīgs slug (ar latviešu diakritiku apstrādi)
  - `rebuildSections()` — dinamiski pievieno EC_SECTION, ja Q1 = fizisks_produkts
  - `buildBlueprint()` — konstruē pilnu blueprint.json no `state.answers`
  - `render()` — pilna UI atkārtota renderēšana ar sidebar, progress, section, nav
  - `toggleChip()` / `selectRadio()` — multi-select un single-select loģika
  - `generate()` — POST uz `/api/extract`, rāda veiksmes overlay
  - `openFolder()` / `startNew()` — palīgfunkcijas

---

## v2.3.0 — 2026-02-24
### Projekta Vienkāršošana — Viens fails

#### Jauns
- **`PHASE_RESOURCES` bloks** blueprint.json struktūrā
  - GLOBAL (resources[], notes)
  - S1–S5 (resources[], extra_requirements)
  - Claude nolasa automātiski katras fāzes sākumā
- **`docs/blueprint_data_schema.json`** — pilna JSON shēma ar metadatiem
  - `_description`, `_options`, `_type` uz katra lauka
  - `PROJECT_META` bloks (name, slug, client, locale, date_created, system_version)
  - `ECOMMERCE_CONFIG` ar pilnu EC sadaļas struktūru

#### Izmainīts
- **claude.md** — pārrakstīts: `/EXTRACT` izveido TIKAI `blueprint.json`, bez papildu failiem
- **execution_engine.md** — "viena projekts = viens fails" princips; fāžu izvades parādās sarunā
- **README.md** — vienkāršota arhitektūras skaidrošana; divi slāņi (AI_OS_2.0 + projekts)

#### Dzēsts
- `templates/` mape un visi 5 template faili — aizstāti ar PHASE_RESOURCES bloku

---

## v2.2.0 — 2026-02-24
### E-komercijas Sadaļa + Projektu Izolācija

#### Jauns
- **EC sadaļa anketā** (kondicionāla — aktivizējas ja Q1 = fizisks_produkts)
  - EC1: Produktu kataloga struktūra + skaits
  - EC2: Maksājumu veidi (Visa/MC, Google/Apple Pay, Swedbank/SEB/Luminor/Citadele/Paysera banklinks, Klarna, Inbank, PayPal)
  - EC3: Piegādes veidi (Omniva, DPD, Tet pakomāti; DPD/Venipak/DHL/FedEx kurjers; pickup) + ģeogrāfija
  - EC4: Checkout process (one-page / multi-step / express)
  - EC5: Lietotāju konti (nav / brīvprātīgi / obligāti / B2B)
  - EC6: Inventāra pārvaldība (manuāla / automātiska / ERP / dropshipping / print-on-demand)
  - EC9_email: E-pasta mārketinga platforma (Klaviyo / Mailchimp / Brevo)
  - EC10: Papildu funkcijas (kuponi, dāvanu kartes, lojalitāte, upsell, atsauksmes, wishlist utt.)
  - EC11: Brīvais lauks papildu prasībām
- **Projektu izolācija** — `/EXTRACT` izveido `~/Documents/Web/[slug]/` mapi
- **S4 e-komercijas API sadaļa** — maksājumu gateway lēmumu tabula, piegādes API saraksts, mārketinga pikseļi

#### Izmainīts
- Q1 (produkta tips) — pievienots `badge: 'E-komercija'` EC triggeriem
- S4_tech.txt — paplašināts ar EC API integrāciju detaļām

---

## v2.1.0 — 2026-02-24
### Anketas Pārstrukturizācija + Fāžu Tabula

#### Jauns
- **Atbilžu varianti** pie katra jautājuma (checkbox/radio) + "Cits" brīvais lauks
- **Q0 sadaļa** — projekta nosaukums (→ slug), klients, valoda
- **Fāžu tabula** blueprint_engine.md — komanda / AI loma / inputs / outputs
- **README.md** — izveidots ar sistēmas aprakstu, fāžu tabulu, validācijas dimensijām
- **Resursu lauki** katrā fāzē (URL saites un extra_requirements)

#### Izmainīts
- **blueprint_engine.md** — pilnīgi pārrakstīts: Q0–Q26 ar predefinētām atbildēm
- **S1–S5 prompti** — pārstrukturēti: LOMA / UZDEVUMS / INPUT / IZVADE / NOTEIKUMI / RESOURCES / APSTIPRINĀJUMS
- **docs/execution_engine.md** — pievienota fāžu secības diagramma un noteikumi

---

## v2.0.0 — 2026-02-23
### Sākotnējā versija

#### Struktūra
- `claude.md` — komandu routing (/EXTRACT, /S1–/S5, /CHECK, /FINAL)
- `docs/blueprint_engine.md` — klienta anketa
- `docs/execution_engine.md` — izpildes loģika
- `docs/validation_system.md` — /CHECK kritēriji (7 dimensijas, min 8/10)
- `frameworks/landing_framework.md` — landing page ietvars
- `frameworks/ecommerce_framework.md` — e-komercijas ietvars
- `prompts/S1_strategy.txt` — Senior Conversion Strategist
- `prompts/S2_structure.txt` — UX Architect
- `prompts/S3_copy.txt` — Direct Response Copywriter
- `prompts/S4_tech.txt` — Technical SEO + Web Architect
- `prompts/S5_design.txt` — Senior UI Designer

---

*Šo failu papildina Claude automātiski pie katra būtiska sistēmas atjauninājuma.*
*Formāts: `## v[X.Y.Z] — [DATUMS]` ar apakšsadaļām Jauns / Izmainīts / Izlabots / Dzēsts*
