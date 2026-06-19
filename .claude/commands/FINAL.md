Izpildi /FINAL gala izvadi.

**SOLIS 0 — Scope pārskatīšana:**
Lasi blueprint.json lauku `PHASE_RESOURCES.*.extra_requirements` visās fāzēs.
Jautā: "Vai projekta izpildes laikā mainījās darba apjoms? Tika pievienoti vai noņemti kādi pakalpojumi?"

- **Ja JĀ:** Aizpildi `SCOPE_FINAL.changes[]` ar objektiem `{ "action": "add"|"remove", "item": "[addon_key]", "reason": "..." }` un `SCOPE_FINAL.notes` ar kopsavilkumu. Saglabā blueprint.json. Pēc tam izsauc servera endpointu:
  ```
  POST http://localhost:3000/api/finalize
  { "folderPath": "~/Documents/Web/[slug]" }
  ```
  Serveris ģenerē `[slug]-proposal-final.json` + `[slug]-proposal-final.pdf` ar pārrēķinātu cenu. Paziņo lietotājam galējo summu un delta vs sākotnējo piedāvājumu.

- **Ja NĒ:** `SCOPE_FINAL` paliek tukšs. Galējais piedāvājums = sākotnējais `[slug]-proposal.json`. Nav nepieciešams izsaukt /api/finalize.

Pieejamās `item` vērtības (no `docs/pricing_schema.json` addons atslēgām):
`ecommerce_module`, `blog_module`, `multilingual_per_lang`, `custom_animations`, `integration_per_api`, `content_writing`, `seo_setup`, `page_beyond_5`, `user_account_system`, `admin_panel_custom`

---

**SOLIS 1 — atrodi blueprint.json automātiski:**
Izmanto Glob rīku ar pattern `~/Documents/Web/*/blueprint.json`. Lasi to.

**SOLIS 2 — jautā izvades formātu** (šis ir vienīgais jautājums):

Kādu formātu vēlies?
- **A) Full Build Prompt** — viens liels prompts dev vai AI aģentam
- **B) Developer Roadmap** — strukturēts uzdevumu saraksts ar prioritātēm
- **C) Client Presentation** — klientam lasāma prezentācijas versija
- **D) AI-ready script** — soli pa solim izpildāms skripts

**SOLIS 3 — ģenerē izvēlēto formātu** ar visu projekta kontekstu no S1–S5.

Pēc ģenerēšanas piedāvā saglabāt kā `~/Documents/Web/[slug]/[slug]-final.md`.

---

**SOLIS 4 — Pēc saglabāšanas:**

Paziņo nodošanas pakotni:
```
PROJEKTA NODOŠANAS PAKOTNE
──────────────────────────────────────────
📄 [slug]-proposal.pdf         → KLIENTAM (piedāvājums)
[📄 [slug]-proposal-final.pdf  → ja scope mainījās]
📄 [slug]-final.md             → DEV HANDOFF dokuments
──────────────────────────────────────────
Nākamais: /HANDOFF → ģenerē uzstādīšanas instrukciju
```
