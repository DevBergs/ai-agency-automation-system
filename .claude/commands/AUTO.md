/AUTO — Pilna pipeline izpilde bez apstiprinājumu vārtiem

⚠ AUTO MODE: Visas F-fāzes + PRICE + PROPOSAL + HANDOFF izpildās secīgi.
   Quality/Debug aģenti darbojas, bet direktors neapstiprina starp fāzēm.
   Paredzēts: testēšanai vai kad blueprint datos pilnībā uzticies.

---

1. Glob ~/Documents/Web/*/blueprint.json → nolasi
   Ekstrahē: slug, PHASE_PLAN.phases, PROJECT_TYPE

2. Paziņo:
   ⚡ AUTO MODE — [slug]
   Fāzes: [phases.join(" → ")]
   Sākam...

---

3. KATRAI fāzei [F[n]] no PHASE_PLAN.phases secībā:

   a) Nolasi: AI_OS_2.0/prompts/F[n]_*.txt
   b) Nolasi iepriekšējo fāžu F[1..n-1].md (ja eksistē projektā)
   c) EXEC: promts ar pilnu blueprint + iepriekšējo fāžu kontekstu
   d) → QUALITY · .claude/agents/QUALITY.md · F[n] kritēriji no VARS.md
   e) → DEBUG  · .claude/agents/DEBUG.md
   f) Write ~/Documents/Web/[slug]/F[n].md [izvade pēc debug]
   g) blueprint.json → completed+=[F[n]] · current_phase=F[n+1]
   h) Paziņo: ✓ F[n] saglabāts [Quality vidējais: x.x/10]

---

4. /PRICE loģika (pēc visām F-fāzēm):
   Nolasi pricing_schema.json + pricing.md → aprēķini → saglabā PRICING_RESULT

5. /PROPOSAL loģika:
   Ģenerē [slug]-proposal.json

6. PDF:
   node pricing/generate_pdf.js ~/Documents/Web/[slug]/[slug]-proposal.json

7. /HANDOFF loģika:
   Nolasi HANDOFF_guide.txt → ģenerē setup guide → Write [slug]-setup-guide.md

---

8. KOPSAVILKUMS:
━━━ AUTO PIPELINE PABEIGTS ━━━━━━━━━━━━━━━━━━━━
✅ [slug] — [PROJECT_TYPE]

FĀZES:
[katrai F[n]: ✓ F[n] — [loma] · Quality: x.x/10]

NODOŠANAS PAKOTNE:
📁 ~/Documents/Web/[slug]/
  ├── blueprint.json          ✓
  [├── F1.md – F[N].md        ✓ katra fāze]
  ├── [slug]-proposal.json    ✓
  ├── [slug]-proposal.pdf     ✓ → KLIENTAM
  └── [slug]-setup-guide.md  ✓ → TEVI

💰 Cena: [total] € · Termiņš: [deadline]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Raksti /F[n] lai pārskatītu vai labotu jebkuru fāzi.
