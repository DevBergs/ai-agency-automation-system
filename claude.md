# AI_OS ENGINE v4.0

## CMD
/EXTRACT→EXTRACT.md | /BOOT→BOOT.md | /F[n]→F[n].md | /NEW-DEPT→NEW-DEPT.md
/CHECK→CHECK.md | /FINAL→FINAL.md | /PRICE→PRICE.md | /PROPOSAL→PROPOSAL.md | /HANDOFF→HANDOFF.md | /AUTO→AUTO.md
/AUDIT→AUDIT.md | /QUICK-AUDIT→QUICK-AUDIT.md | /CAPTURE→CAPTURE.md | /APPSTORE→APPSTORE.md | /LANG-CHECK→LANG-CHECK.md

## FLOW
MANUAL:  EXTRACT → (orchestrator auto-runs) → F1→F2→F3→F3.5→F4→F5→[Fx auto] → PRICE→PROPOSAL→FINAL→HANDOFF
AUTO:    EXTRACT → AUTO (viss vienā komandā, bez apstiprinājumiem)
iOS:     EXTRACT → F1→F2[screens]→F3→F3.5→F4[iOS]→F10→F11→F12 → PRICE→PROPOSAL→FINAL→HANDOFF+APPSTORE

## ENGINE ARCHITECTURE
```
blueprint.json
  → core/normalize.js       (fills defaults, sets flags)
  → core/analysis.js        (reads capability flags)
  → core/activation_engine.js (queries registry/agents.json → builds activation_map.json)
  → orchestrator.js         (executes agents in activation_map order)
  → core/validation_engine.js (enforces quality gates per phase)
```

## AGENT SYSTEM
- Registry:   `registry/agents.json`  — 13 agents defined (F1–F3.5–F4–F10–F11–F12)
- Definitions: `agents/[dept]/[id].md` — expertise model, constraints, schemas
- Prompts:    `prompts/F[n]_*.txt`    — execution prompts (read at phase start)
- Quality:    `.claude/agents/QUALITY.md` + `.claude/agents/DEBUG.md`
- Variables:  `.claude/VARS.md`

## DOCS
Sistēmas ceļvedis (viss vienā): `GUIDE.md` ← SĀKT ŠEIT

## BUG PREVENTION
**OBLIGĀTI** pirms katra jauna projekta un deploy:
→ `.claude/agents/BUG_PATTERNS.md` — 12 zināmās kļūdas + pre-flight checklist
Jauna kļūda/fix → VIENMĒR pievienot BUG_PATTERNS.md + CHANGELOG.md

## RULES
1. `AI_OS_2.0/` readonly during project execution
2. Projekts: `~/Documents/Web/[slug]/` (web) vai `~/Documents/App/[slug]/` (ios_app/mobile_app) — blueprint.json · F[n].md · activation_map.json · public/ · server/
3. Aģenti NEDRĪKST lasīt pilnu blueprint patstāvīgi — tikai orkestrators aktivizē
4. Fāžu secība obligāta — activation_map.json nosaka secību
5. Quality gate FAIL (<6/10) bloķē nākamo fāzi · F3.5 FAIL (<7/10) bloķē F4
6. Direktors apstiprina pēc katras F-fāzes (MANUAL mode)
7. Valoda: latviski

## ⚡ DIZAINA RADIKALITĀTE — OBLIGĀTS NOTEIKUMS (F5 + jebkurš HTML/CSS darbs)
Pirms JEBKURA dizaina lēmuma: "Vai šis izskatās kā template ko esmu redzējis tūkstoš reižu?"
Ja JĀ → STOP. Domā ārpus kastes. Esi radošs, pat traks.
AKTĪVI APSVĒRT: horizontāls scroll · pielāgots kursors · tipogrāfija kā primārais vizuāls ·
grain tekstūra · ghosted monograms · drag galerija · elementi ārpus grid · lapa kā viena virsma ·
scroll-triggered negaidīti efekti · milzīgi skaitļi/teksts kā fons · sticky sekcijas kas mainās
AIZLIEGTS KĀ NOKLUSĒJUMS: split hero · 3-col feature grid · alternating sections · standarta nav
Sīkāk: agents/design/chief_agent.md + prompts/F5_design.txt + memory/feedback_design_uniqueness.md

## DOCS
Engine: `core/` · Registry: `registry/agents.json` · Agents: `agents/`
Commands: `.claude/commands/` · Standards: `.claude/VARS.md`
Docs: `docs/START.md` · `docs/COMMANDS.md` · `docs/VARIABLES.md` · `docs/AGENTS.md`
