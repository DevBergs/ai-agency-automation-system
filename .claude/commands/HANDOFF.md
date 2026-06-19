/HANDOFF — Projekta nodošanas instrukcija

IF blueprint nav nolasīts → Glob ~/Documents/Web/*/blueprint.json, nolasi

NOLASI (ja eksistē):
- ~/Documents/Web/[slug]/F4.md  (tech arhitektūra — galvenais)
- ~/Documents/Web/[slug]/F6.md  (e-commerce specifika, ja ir)
- ~/Documents/Web/[slug]/F1.md  (stratēģija — kontekstam)

NOLASI: AI_OS_2.0/prompts/HANDOFF_guide.txt

ĢENERĒ: pilnu uzstādīšanas instrukciju pēc HANDOFF_guide.txt
ar blueprint + F4/F6 kontekstu

SAGLABĀ (2 dokumenti):

1. Write ~/Documents/Web/[slug]/[slug]-setup-guide.md
   [tehniskā instrukcija — izstrādātājam, sadaļas 1–10]

2. Write ~/Documents/Web/[slug]/[slug]-client-handoff.md
   [klienta dokuments — no HANDOFF_guide.txt "KLIENTA NODOŠANAS DOKUMENTS" sadaļas]
   Valoda: vienkārša, bez tehniski terminiem
   NEIEKĻAUT: API atslēgas, paroles, drošības implementācija, servera info

PDF (opcija):
Markdown faili atvērami VS Code → Cmd+Shift+P → "Export PDF"
vai: pandoc [slug]-client-handoff.md -o [slug]-client-handoff.pdf

PAZIŅO:
━━━ HANDOFF GATAVS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ [slug]-setup-guide.md       → TEVI (tehniskā instrukcija)
✅ [slug]-client-handoff.md    → KLIENTAM (atbildības, sistēma, konti)

NODOŠANAS PAKOTNE — klientam nodot:
📄 [slug]-proposal.pdf         → piedāvājums + cenas
📄 [slug]-client-handoff.md    → sistēmas skaidrojums + atbildības
[📄 [slug]-proposal-final.pdf  → ja scope mainījās pēc /FINAL]

PATURĒT pie sevis (neklientam):
📄 [slug]-setup-guide.md       → tehniskā instrukcija
📄 blueprint.json              → projekta dati

Ja scope mainījās pēc darba sākšanas → /FINAL (ģenerē jaunu piedāvājumu + PDF)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
