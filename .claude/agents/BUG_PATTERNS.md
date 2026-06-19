# BUG_PATTERNS — Zināmo kļūdu aģents
> **LASĪT PIRMS KATRA JAUNA PROJEKTA UN PIRMS DEPLOY**
> Šis fails tiek papildināts automātiski kad tiek atrastas jaunas kļūdas.
> Pēdējā atjaunināšana: 2026-03-20

---

## 📋 PRE-FLIGHT CHECKLIST — jauns projekts

Pirms F5, pirms deploy, pirms jebkura lielāka darba — pārbaudi:

- [ ] `config.js` — `ENV = 'local'` lokāli, `ENV = 'production'` tikai deploy/aios/ mapē
- [ ] DB migrācija izpildīta PIRMS PHP failu augšupielādes
- [ ] `renderReview()` / forma — visi ID atbilst pašreizējai shēmai
- [ ] Forma tīra `localStorage` pēc iesniegšanas
- [ ] `selected` stāvoklis vizuāli atšķiras no `hover` un `recommended`
- [ ] Admin PDF poga → `download.php?type=pdf` (nevis `pdf.php` — prasa tokenu)
- [ ] Deploy: izmantot `build.sh` → ZIP → cPanel (nevis manuāli kopēt failus)
- [ ] Social media UTM parametri saites beigās (bez tiem IG/FB izskatās kā "tiešs")
- [ ] F5 dizains — pārbaudīts pret `feedback_design_uniqueness.md` PIRMS ģenerēšanas
- [ ] Tipogrāfija — pārbaudīta pret `feedback_typography_rules.md`
- [ ] E-pasta kods — pārbaudīts pret `feedback_email_implementation.md`

---

## 🐛 KĻŪDU KATALOGS

### [BUG-01] ENV paliek 'production' lokāli
**Simptoms:** Anketa sūta uz `/api/form.php` lokāli → 404, forma nestrādā lokāli
**Cēlonis:** `config.js` manuāli nomainīts uz `'production'` un aizmirsts atgriezt
**Risinājums:** `build.sh` automātiski nomaina `ENV='local'` → `'production'` tikai deploy/aios/ kopijā
**Atrasts:** v4.53.2
**Statuss:** ✅ ATRISINĀTS ar build.sh

---

### [BUG-02] DB kolonnas neeksistē — PHP klusi apēd kļūdu
**Simptoms:** `track.php` atgriež `{"ok":true}` bet dati netiek saglabāti; statistika tukša
**Cēlonis:** `catch (Exception $e) { ok(); }` — kļūda tiek ignorēta
**Risinājums:** VIENMĒR izpildīt SQL migrāciju phpMyAdmin PIRMS PHP failu augšupielādes
**Skar:** device, referrer, country, city, utm_source, utm_medium, utm_campaign kolonnas
**Atrasts:** v4.62.0
**Statuss:** ✅ SQL migrācija dokumentēta DEPLOY.md

---

### [BUG-03] renderReview() lasa vecās ID — forma rāda tukšus laukus
**Simptoms:** "Projekts: untitled", visi pārskata lauki tukši pie iesniegšanas
**Cēlonis:** ID shēma mainīta (Q0a→Q_name, Q1→Q_TYPE u.c.) bet `renderReview()` netika atjaunināts
**Risinājums:** Pie jebkuras anketas ID izmaiņas pārbaudīt: `renderReview()`, `setAnswer()`, `generate()`, `submitViaEmail()`
**Vecie ID:** Q0a, Q0b, Q0d, Q1, Q2, Q3, Q5, Q14, Q17, Q18, Q19, Q24
**Jaunie ID:** Q_name, Q_client, Q_TYPE, Q_VIBE, Q_MOTION, Q_CONTENT, Q_EXTRAS, Q_TRANSACTIONS
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS

---

### [BUG-04] localStorage netiek tīrīta pēc formas iesniegšanas
**Simptoms:** Lietotājs atgriežas anketā un redz daļēji aizpildītu formu no iepriekšējās sesijas
**Cēlonis:** `showSuccess()` neizsauca `localStorage.removeItem(LS_KEY)`
**Risinājums:** `showSuccess()` beigās:
```javascript
localStorage.removeItem(LS_KEY);
state.answers = {}; state.step = 0; state.ecActive = false;
```
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS

---

### [BUG-05] `.chip-visual.selected` vizuāli neatšķiras no hover
**Simptoms:** Izvēlētie chips izskatās tāpat kā hover stāvoklis — lietotājs nevar pateikt kas izvēlēts
**Cēlonis:** Abi izmantoja `brand-bg` fonu + `brand` border
**Risinājums:** `.chip-visual.selected` → pilns `var(--brand)` fill + balts teksts
```css
.chip-visual.selected { background: var(--brand); border-color: var(--brand); }
.chip-visual.selected .chip-visual-label { color: #fff; }
```
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS

---

### [BUG-06] Admin PDF poga → 403 (bez tokena)
**Simptoms:** Klikšķis uz "PDF" admin panelī → 403 Nav piekļuves
**Cēlonis:** `pdf.php` prasa 64-char tokenu; admin poga sūtīja uz `pdf.php` bez tokena
**Risinājums:** Admin PDF → `download.php?slug=...&type=pdf` (sesija = autentifikācija)
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS download.php

---

### [BUG-07] cPanel nevar augšupielādēt mapi tieši
**Simptoms:** Lietotājs augšupielādē failus pa vienam vai nepareizā mapē
**Cēlonis:** cPanel File Manager ļauj augšupielādēt tikai atsevišķus failus, ne mapes
**Risinājums:** `./deploy/build.sh` → `deploy/aios/` → `zip -r aios.zip aios/` → cPanel Upload + Extract
**Atrasts:** v4.62.0
**Statuss:** ✅ ATRISINĀTS ar build.sh

---

### [BUG-08] f-id kolonna pārplūst ar HTML failu nosaukumiem
**Simptoms:** Teksts pārklājas analytics funnel rindās — nosaukumi saplūst
**Cēlonis:** `.f-id { width: 28px }` bet `index.html` = 10 rakstzīmes → overflow
**Risinājums:** Funnel rindās izmantot cilvēklasāmus nosaukumus ("Frontpage"), nevis failu nosaukumus kā ID
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS

---

### [BUG-09] Instagram/Facebook trafiks izskatās kā "Tiešs"
**Simptoms:** Analytics rāda lielu "direct" daļu, sociālo tīklu apmeklējumi neredzami
**Cēlonis:** IG/FB mobilo appu in-app browser nesūta `Referer` HTTP header
**Risinājums:** Vienmēr izmantot UTM parametrus social media saitēs:
`?utm_source=instagram&utm_medium=bio&utm_campaign=marts26`
**Atrasts:** v4.62.0
**Statuss:** ✅ UTM tracking ieviests track.js + track.php

---

### [BUG-10] DEPLOY.md servera ceļš bija nepareizs
**Simptoms:** Failu augšupielāde nepareizā vietā → lapa nestrādā
**Cēlonis:** Dokumentācijā `/home2/karlsber/aios/` (nepareizs) → pareizs: `/home2/karlsber/public_html/aios/`
**Atrasts:** v4.62.0
**Statuss:** ✅ LABOTS DEPLOY.md

---

### [BUG-11] F5 ignorēja H[N]/F[N] layout atšķirības
**Simptoms:** Visi projekti izskatās vienādi — vienāda grid struktūra neatkarīgi no izvēlētā pattern
**Cēlonis:** F5 nepiemēroja section_patterns verbatim CSS, ģenerēja savu struktūru
**Risinājums:** LAYOUT CSS BINDING NOTEIKUMS — struktūras CSS no section_patterns JĀKOPĒ verbatim; speciālists override tikai vizuālo (krāsas, fonti, padding)
**Atrasts:** v4.41.0
**Statuss:** ✅ LABOTS F5.md

---

### [BUG-12] Demo lapas ar aizliegtiem anti-patterns
**Simptoms:** Demo lapas izmantoja `repeat(3,1fr)` ikonu grid un `rgba(255,255,255,0.95)+blur` nav
**Cēlonis:** Ģenerēšana bez pārbaudes pret anti-pattern noteikumiem
**Risinājums:** Pirms jebkuras HTML ģenerēšanas — pārbaudīt `chief_agent.md` ANTI-AI-TEMPLATE sarakstu
**Atrasts:** v4.50.8
**Statuss:** ✅ LABOTS demo + noteikumi chief_agent.md

---

## 🔴 JAUNA KĻŪDA — PROTOKOLS

Kad tiek atrasta jauna kļūda vai nepilnība:

1. **Pievieno ierakstu** šajā failā pēc tālāk esošā formāta:
```
### [BUG-XX] Īss apraksts
**Simptoms:** Ko redz lietotājs
**Cēlonis:** Kāpēc notiek
**Risinājums:** Kā labot (ar koda piemēru ja vajadzīgs)
**Atrasts:** vX.XX.X
**Statuss:** 🔴 ATVĒRTS / ✅ LABOTS
```
2. **Atjaunini** CHANGELOG.md ar `### Labots:` ierakstu
3. **Numuri** turpina secīgi (BUG-13, BUG-14...)

---

## 🏷️ STATUSI
- 🔴 ATVĒRTS — kļūda zināma, vēl nav labota
- 🟡 DAĻĒJI — workaround eksistē, pilns labojums nav
- ✅ LABOTS — fiksēts kodā

---

## 📊 STATISTIKA
Kopā reģistrētās kļūdas: **12**
Labotās: **12** (100%)
Atvertās: **0**
