/AUDIT — Existing Website Analyst

IF blueprint nav nolasīts → Glob ~/Documents/Web/*/blueprint.json, nolasi
IF REDESIGN_CONTEXT._active = false → "Šis projekts nav redesign — /AUDIT nav nepieciešams"

BRIEF:
---
AUDIT — Esošās lapas analīze
Projekts: [slug] · URL: [REDESIGN_CONTEXT.existing_url]
Problēmas: [REDESIGN_CONTEXT.problems]
Ko paturēt: [REDESIGN_CONTEXT.keep]
Platforma: [REDESIGN_CONTEXT.existing_platform]
→ ok = sāku analīzi | izlaid = turpini bez audit
---

EXEC: Analizē esošo mājaslap pēc [REDESIGN_CONTEXT.existing_url]

Standarti: Google Lighthouse · Core Web Vitals · Nielsen Norman Heuristics · OWASP Top 10 · Baymard UX Research
Ierobežojumi:
- Analīze balstīta uz publiski pieejamo informāciju
- Nedrīkst piekļūt admin panelim vai privātajiem datiem
- Objektivitāte — novērtē pēc standartiem, ne subjektīvi

OUTPUT struktūra (6 sadaļas):

## 1. Pirmā Iespaida Analīze (Above the fold)
- Value proposition skaidrība (0–10 sek. tests)
- Hero sekcijas efektivitāte
- Galvenais CTA — pamanāmība un skaidrība
- Vizuālā hierarhija

## 2. UX & Konversijas Audits
- Funnel loģika — vai lapa ved lietotāju caur lēmumu procesu
- CTA izvietojums un teksts
- Proof elementi — kur, ko, cik pārliecinoši
- Navigācija — sarežģītība, pieejamība
- Mobilā versija — kritiskās problēmas

## 3. Dizaina Novērtējums
- Vizuālā konsistence (krāsas, fonts, spacing)
- Modernums vs novecojums
- Brenda identitāte — vai atpazīstams un unikāls
- Problēmas ko F5 jālabo

## 4. Tehniskie Atradumi
- Ātrums — redzamās CWV problēmas (lielas bildes, bloķējoši resursi)
- SEO — title/meta, heading struktūra, URL loģika
- Mobilā pielāgošanās — viewport, touch targets
- Drošība — HTTP vs HTTPS, mixēts saturs

## 5. Ko Saglabāt / Ko Mainīt
Balstoties uz REDESIGN_CONTEXT.keep un change_priority:

| Elements | Statuss | Iemesls |
|---------|---------|---------|
| [elements] | Saglabāt / Mainīt / Pārveidot | [pamatojums] |

## 6. F-Fāžu Prioritātes
Ko katra F-fāze ņem vērā no šī audita:
- F1 (Stratēģija): [ko mainīt pozicionēšanā]
- F2 (UX): [struktūras izmaiņas]
- F3 (Copy): [vēstījuma problēmas]
- F4 (Tech): [tehniskie uzdevumi]
- F5 (Dizains): [vizuālās prioritātes]

→ QUALITY · .claude/agents/QUALITY.md · kritēriji:
  Analīzes Dziļums · Atradumu Pamatotība · F-Fāžu Saistība · Prioritizācija

→ DEBUG · .claude/agents/DEBUG.md

PREZENTĒ:
━━━ AUDIT — GATAVS ━━━━━━━━━━━━━━━━━━━
[izvade pēc debug]
── QUALITY ────────────────────────────
[tabula /10] · Vidējais: x.x/10
── DEBUG ──────────────────────────────
[log vai "Nav korekciju vajadzīgs"]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ok→SAVE | labo:[x]→REVISE

SAVE:
Write ~/Documents/Web/[slug]/audit.md
blueprint.json → completed+=[AUDIT]
✅ audit.md saglabāts → nākamā: /F1
  (F1–F5 aģenti automātiski ielādēs audit.md kā papildu kontekstu)
