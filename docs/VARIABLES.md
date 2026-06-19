# VARIABLES — Mainīgo rediģēšana

Šeit ir visi faili ko drīkst mainīt bez riska sabojāt engine loģiku.

---

## Ko DRĪKST mainīt brīvi

```
AI_OS_2.0/
├── .claude/VARS.md              ← standarti, quality kritēriji, trigeri
├── prompts/F1_strategy.txt      ← F1 aģenta izpildes prompts
├── prompts/F2_structure.txt     ← F2 aģenta izpildes prompts
├── prompts/F3_copy.txt          ← F3 aģenta izpildes prompts
├── prompts/F4_tech.txt          ← F4 aģenta izpildes prompts
├── prompts/F5_design.txt        ← F5 aģenta izpildes prompts
├── docs/pricing_schema.json     ← cenas, addoni, multiplikatori
├── pricing/pricing.md              ← cenu politikas apraksts
├── docs/engine/blueprint_engine.md     ← anketas jautājumu definīcijas
└── .claude/commands/            ← slash komandu loģika
```

## Ko mainīt AR PIESARDZĪBU

```
├── pricing/auto_price.js        ← cenu aprēķina loģika (pārbaudi rezultātu)
├── app/app.js                   ← anketas jautājumi un blueprint builder
└── registry/agents.json        ← aģentu reģistrs (trigeri, secība)
```

## Ko NEDRĪKST mainīt

```
├── core/                        ← engine (normalize, analysis, activation, orchestrator)
└── app/server.js               ← tikai ja zini ko dari
```

---

## .claude/VARS.md — Centrālie mainīgie

Galvenais fails kur definēti **visi standarti**, quality kritēriji un trigeri.

**Ko satur:**
- F1–F10 kompāniju standarti (McKinsey, Apple HIG, Stripe, utt.)
- Quality kritēriji katrai fāzei (`F1_Q`, `F2_Q`... `F10_Q`)
- Tehniskie slieksni (CWV, WCAG, grid)
- Auto-fāžu trigeri

**Kā mainīt:**
```bash
code ~/Documents/Web/AI_OS_2.0/.claude/VARS.md
```

Piemērs — mainīt F1 standartu:
```markdown
# Pirms:
F1_STANDARDS: McKinsey · Ogilvy · Amazon

# Pēc:
F1_STANDARDS: McKinsey · Ogilvy · Amazon · MECLABS
```

---

## docs/pricing_schema.json — Cenas

```json
{
  "base_prices": {
    "Basic":    800,
    "Advanced": 1400,
    "Premium":  2200
  },
  "addons": {
    "ecommerce_module": 600,
    "user_account_system": 350
  },
  "multipliers": {
    "design_luksusa_premium": 1.30,
    "rush_1_month": 1.10
  }
}
```

Pēc saglabāšanas nākamais `/PRICE` vai anketas iesniegšana izmanto jaunās vērtības.
Esošie `blueprint.json` ar `PRICING_RESULT` **netiek** automātiski pārrēķināti.

---

## blueprint.json — PHASE_RESOURCES (per projekts)

Katram projektam var pievienot papildu kontekstu:

```json
"PHASE_RESOURCES": {
  "F1": {
    "extra_requirements": "Uzsvērt vietējo ražošanu. B2B tonis."
  },
  "F3": {
    "extra_requirements": "Teksti latviski. Vidēja garuma."
  },
  "F5": {
    "extra_requirements": "Brends: zaļš + balts. Inspirācija: linear.app"
  }
}
```

Šie lauki automātiski nonāk attiecīgās fāzes aģentam.

---

## Kā mainīt cenu tieru robežas

`pricing/auto_price.js`, meklē rindu:
```js
const tier = score <= 3 ? 'Basic' : score <= 6 ? 'Advanced' : 'Premium';
```

Mainīt `3` un `6` pēc vajadzības.

---

## Kā mainīt quality vārtus

`.claude/VARS.md` → sadaļa `QUALITY_GATES`:
```
PASS: ≥8/10
WARN: 6–7/10
FAIL: <6/10  ← bloķē nākamo fāzi
```

→ Aģentu definīcijas: `docs/AGENTS.md`
→ Komandu saraksts: `docs/COMMANDS.md`
