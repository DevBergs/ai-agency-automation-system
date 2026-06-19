/QUICK-AUDIT [url] — Ātrā mājaslapas analīze + redesign priekšlikums

SINTAKSE:
  /QUICK-AUDIT https://example.lv
  /QUICK-AUDIT https://example.lv — paturēt: logo, krāsas, saturs

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 1 — PARSĒ IEVADI

Izvelk no komandas:
  URL     ← obligāts (pirmais arguments)
  KEEP    ← pēc "paturēt:" (nav obligāts — ja nav, auto-nosaka no lapas)

Slug no domēna:
  https://example.lv → "example"
  https://www.klienta-firma.lv → "klienta-firma"
  (noņem www., protokolu, .lv/.com/.eu, speciālzīmes → lowercase-slug)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 2 — LASA ESOŠO MĀJASLAP

WebFetch [URL]:
  Analizē redzamo saturu — tekstu, struktūru, vizuālo stilu (cik pieejams).

Auto-detektē (ja iespējams):
  NOZARE       ← no pakalpojumu aprakstiem, nosaukuma, satura
  SEGMENTS     ← B2B vai B2C, mērķauditorija
  VALODA       ← LV / EN / cita
  UZŅĒMUMS     ← nosaukums no lapas
  PAKALPOJUMS  ← galvenais piedāvājums
  PLATFORMA    ← WordPress / custom / Wix / utt. (ja redzams)
  KONVERSIJA   ← galvenā darbība ko lapa grib (zvanīt, pieteikties, pirkt...)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 3 — BRIEF (direktora apstiprinājums)

---
QUICK-AUDIT — Analīzes apskats
URL:       [url]
Uzņēmums:  [auto-detektēts]
Nozare:    [auto-detektēts]
Segments:  [B2B/B2C — auto]
Valoda:    [LV/EN — auto]
Ko paturēt: [no ievades VAI "auto-nosaka no audita"]
Slug:      [auto] → ~/Documents/Web/[slug]/
→ ok = turpinu | labo:[x] = laboju
---

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 4 — AUDITS

Pēc direktora "ok" — analizē esošo mājaslap pēc 6 dimensijām.

Standarti: Google Lighthouse · Core Web Vitals · Nielsen Norman Heuristics ·
           Baymard UX Research · Plain Language UX

## 1. Pirmā Iespaida Analīze (0–10 sek.)
- Value proposition skaidrība
- Hero sekcijas efektivitāte
- Galvenais CTA — pamanāmība un teksts
- Vizuālā hierarhija

## 2. UX & Konversijas Audits
- Funnel loģika — vai lapa ved caur lēmumu procesu
- CTA izvietojums un formulējums
- Proof elementi — testimonials, skaitļi, sertifikāti
- Mobilā versija — kritiskās problēmas

## 3. Dizaina Novērtējums
- Modernums (skala: 2020 → 2026 standarts)
- Vizuālā konsistence
- Brenda identitātes stiprums
- Top 3 dizaina problēmas

## 4. Tehniskie Atradumi
- Ātrums — redzamās CWV problēmas
- SEO pamatelementi — title, meta, headings
- Mobilā pielāgošanās
- HTTPS / drošība

## 5. Ko Saglabāt / Ko Mainīt
| Elements | Statuss | Iemesls |
|---------|---------|---------|
| [elements] | Saglabāt / Mainīt / Pārveidot | [pamatojums] |

## 6. Mūsdienu Redesign Virziens
Balstoties uz nozari — piedāvā konkrētu dizaina virzienu:
- Ieteicamā vizuālā stila virziens (piem. "Minimāls B2B tech", "Silts lokāls bizness")
- 3 galvenās izmaiņas kas dos lielāko efektu
- Ko F1–F5 fāzes darīs ar šo projektu

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 5 — QUALITY + DEBUG

→ QUALITY · .claude/agents/QUALITY.md
  Kritēriji: Analīzes Dziļums · Atradumu Pamatotība · Prioritizācija · Redesign Virziens

→ DEBUG · .claude/agents/DEBUG.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 6 — PREZENTĀCIJA

━━━ QUICK-AUDIT — GATAVS ━━━━━━━━━━━━
[izvade pēc debug — 6 sadaļas]
── QUALITY ──────────────────────────
[tabula /10] · Vidējais: x.x/10
── DEBUG ────────────────────────────
[log vai "Nav korekciju vajadzīgs"]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ok→SAVE | labo:[x]→REVISE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SOLIS 7 — SAVE (pēc "ok")

1. Izveido ~/Documents/Web/[slug]/ mapi

2. Izveido ~/Documents/Web/[slug]/blueprint.json:
{
  "slug": "[slug]",
  "project_mode": "redesign",
  "BUSINESS": {
    "name": "[auto-detektēts]",
    "industry": "[auto-detektēts]",
    "description": "[no audita]"
  },
  "TARGET_PROFILE": {
    "language": "[LV/EN]",
    "segment": "[B2B/B2C]",
    "core_problem": "[no audita — galvenā problēma]"
  },
  "CONVERSION": {
    "conversion_action": "[no audita]"
  },
  "REDESIGN_CONTEXT": {
    "_active": true,
    "existing_url": "[url]",
    "existing_platform": "[auto vai 'nezināms']",
    "keep": "[no ievades VAI auto-detektēts]",
    "change_priority": "[no audita — top 3]",
    "problems": "[no audita]"
  },
  "PHASE_PLAN": {
    "phases": ["F1","F2","F3","F3.5","F4","F5"],
    "auto_added": {},
    "custom": []
  },
  "completed": ["QUICK-AUDIT"],
  "current_phase": "F1"
}

3. Write ~/Documents/Web/[slug]/audit.md (pilns audit teksts)

PAZIŅO:
✅ ~/Documents/Web/[slug]/ izveidots
✅ blueprint.json ar redesign kontekstu
✅ audit.md saglabāts
→ Nākamā: /F1 (F1–F5 aģenti automātiski izmanto audit.md kā kontekstu)
