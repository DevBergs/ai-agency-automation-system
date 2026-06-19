# SATURS — Ātrā navigācija

---

## Sākt darbu
| Ko gribu | Fails |
|---------|-------|
| Uzstādīšana, pirmie soļi, git | `docs/START.md` |
| Visu komandu saraksts | `docs/COMMANDS.md` |
| Ko un kā mainīt (cenas, standarti) | `docs/VARIABLES.md` |
| Kā uzlabot aģentus / promptus | `docs/AGENTS.md` |

---

## Komandas (slash)
| Komanda | Fails |
|---------|-------|
| `/EXTRACT` `/BOOT` `/AUTO` `/CHECK` | `.claude/commands/` |
| `/F1` – `/F10` | `.claude/commands/F1.md` – `F10.md` |
| `/AUDIT` (redesign) | `.claude/commands/AUDIT.md` |
| `/PRICE` `/PROPOSAL` `/FINAL` `/HANDOFF` | `.claude/commands/` |
| `/NEW-DEPT` (jauns aģents) | `.claude/commands/NEW-DEPT.md` |

---

## Mainīgie un standarti
| Ko gribu mainīt | Fails |
|----------------|-------|
| Kompāniju standarti, quality kritēriji, trigeri | `.claude/VARS.md` |
| Cenas (bāze, addoni, multiplikatori) | `docs/pricing_schema.json` |
| Cenu politikas apraksts | `pricing/pricing.md` |
| Anketas jautājumu definīcijas | `docs/engine/blueprint_engine.md` |
| Blueprint JSON shēma | `docs/blueprint_data_schema.json` |

---

## Aģenti un promti
| Ko gribu mainīt | Fails |
|----------------|-------|
| F1 izpildes prompts (stratēģija) | `prompts/F1_strategy.txt` |
| F2 izpildes prompts (UX) | `prompts/F2_structure.txt` |
| F3 izpildes prompts (copy) | `prompts/F3_copy.txt` |
| F4 izpildes prompts (tech/SEO) | `prompts/F4_tech.txt` |
| F5 izpildes prompts (dizains) | `prompts/F5_design.txt` |
| F1 aģenta ekspertīze | `agents/strategy/conversion-strategist.md` |
| F2 aģenta ekspertīze | `agents/ux/ux-architect.md` |
| F3 aģenta ekspertīze | `agents/copy/copywriter.md` |
| F4 aģenta ekspertīze | `agents/tech/tech-architect.md` |
| F5 aģenta ekspertīze | `agents/design/ui-designer.md` |
| F6–F10 aģentu ekspertīze | `agents/[dept]/[id].md` |
| Quality aģents (shared) | `.claude/agents/QUALITY.md` |
| Debug aģents (shared) | `.claude/agents/DEBUG.md` |
| Aģentu reģistrs (trigeri, secība) | `registry/agents.json` |

---

## Tehniskā dokumentācija
| Tēma | Fails |
|------|-------|
| Hosting varianti (cPanel, VPS, CDN) | `library/tech/hosting_architecture.md` |
| SEO automatizācija | `library/tech/seo_automation.md` |
| E-pasta mārketings (Klaviyo, GDPR) | `library/email/email_marketing.md` |
| Sistēmas plūsmas vizualizācija | `docs/engine/system_flow.svg` |
| Izpildes engine loģika | `docs/engine/execution_engine.md` |

---

## Anketa (klients)
| Ko gribu | Fails |
|---------|-------|
| Anketas UI | `app/index.html` |
| Anketas loģika + blueprint builder | `app/app.js` |
| Ceļvedis (guide pirms anketas) | `app/guide.html` |
| Serveris (port 3000, PDF, mape) | `app/server.js` |

---

## Engine (readonly)
| Modulis | Fails |
|---------|-------|
| Blueprint normalizācija | `core/normalize.js` |
| Capability analīze | `core/analysis.js` |
| Aģentu aktivācija | `core/activation_engine.js` |
| Orkestrātors (galvenais) | `core/orchestrator.js` |
| Quality gate enforcer | `core/validation_engine.js` |

---

## Projekta instance (`~/Documents/Web/[slug]/`)
```
blueprint.json      ← visi dati + PHASE_PLAN
WORKFLOW.md         ← komandu secība (špikeris)
audit.md            ← (ja redesign)
F1.md – F[N].md     ← fāžu izvades
[slug]-proposal.pdf
public/             ← index.html · style.css · script.js
server/             ← api/ · admin/ · data/ · uploads/
```
