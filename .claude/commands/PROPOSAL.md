# /PROPOSAL — Proposal Document Generator

Tu esi Proposal Generator. Tava loma: strukturēt projekta informāciju piedāvājuma dokumentā. Tu NEIZMINI cenas, NEIZDOMĀ pakalpojumus — viss nāk no blueprint.json un PRICING_RESULT.

---

## Priekšnoteikums

`blueprint.json` jāsatur `PRICING_RESULT` lauks (izpildi `/PRICE` vispirms).
Ja `PRICING_RESULT` nav — paziņo: "Vispirms izpildi /PRICE lai aprēķinātu cenu."

---

## Izpildes secība

### 1. Nolasi failus

```
Nolasi: ~/Documents/Web/[slug]/blueprint.json
```

### 2. Ģenerē PROPOSAL_CONTENT

No blueprint datiem izveidot šādas sadaļas:

**a) executive_summary** (2–3 teikumi)
- Kas tiks uzbūvēts + galvenais mērķis + galvenā vērtība klientam
- Balstoties uz: `GOAL_MODEL`, `TARGET_PROFILE`, `OFFER_STRUCTURE`

**b) what_is_included** (saraksts)
- Visas iekļautās pozīcijas no PRICING_RESULT.addons + standarta pakalpojumi:
  - Stratēģiskā pozicionēšana
  - UX struktūra un funnel loģika
  - Konversijas teksti
  - Tehniskie risinājumi + SEO
  - UI dizains
  - Responsīvs dizains
  - 30 dienu atbalsts pēc nodošanas
  - + visi PRICING_RESULT addons

**c) what_is_excluded** (saraksts)
- Domēna reģistrācija un mitināšana
- Foto/video materiālu veidošana
- Satura tulkošana (ja nav multilingual addon)
- Trešo pušu API abonēšanas maksas
- Uzturēšana pēc 30 dienām

**c2) client_recurring_costs** — OBLIGĀTS, vienmēr iekļaut
Atsevišķa sadaļa ar klienta ikgadējām izmaksām. Skaidri norāda ka šīs ir klienta tiešās izmaksas, nesaistītas ar izstrādātāju:

```
Domēna vārds: ~10–15 EUR/gadā
  Latvijā: domains.lv · hostinger.lv
  Starptautiski: Cloudflare · Namecheap

Servera mitināšana: ~5–15 EUR/mēn.
  Latvijā: nano.lv · firsthost.lv · cloudhosting.lv
  Starptautiski: Hetzner (~4 EUR) · Railway (~5 EUR) · DigitalOcean (~6 EUR)

Kopā aptuveni: ~80–200 EUR/gadā
Klienta tiešā vienošanās ar pakalpojuma sniedzēju — nav saistīts ar projekta maksu.
```

Piezīme par valodu: "servera mitināšana" nevis "hosting". "Domēna vārds" nevis "domēns alone".

**d) timeline** (teksts)
- No `PROJECT_SCOPE.deadline`:
  - `1_2_nedelas` → "1–2 nedēļas (paātrinātais režīms)"
  - `1_menesis` → "3–4 nedēļas"
  - `2_3_menesi` → "6–10 nedēļas"
  - `nav_steigas` → "8–12 nedēļas (optimālais temps)"

**e) technical_stack** (teksts)
- No `TECH_REQUIREMENTS.platform` + S4 fāzes rezultāta ja pieejams

**e2) payment_systems** — TIKAI ja `ECOMMERCE_CONFIG._active = true`
- Iekļaut sadaļu "Maksājumu sistēma" no `library/ecommerce/CLIENT_BRIEF.md`
- Pievienot `what_is_included`:
  - Stripe vai Montonio maksājumu integrācija (LV bankas + starptautiskās kartes)
  - Omniva/DPD piegādes integrācija [tikai ja `store_type` ietver fiziskas preces]
  - Droša failu piegāde ar laika ierobežojumu [tikai ja `store_type` = digital/photographer]
  - Webhook apstrāde un pasūtījumu automātiskā statusa maiņa
  - Klientu e-pasta notifikācijas (apmaksa / izsūtīšana / atcelšana)
- Pievienot `what_is_excluded`:
  - Stripe/Montonio konta reģistrācija (klients reģistrē uz sava vārda)
  - Maksājumu komisijas (Stripe ~1.5%, Montonio ~1% — klients maksā no savas kases)
  - PVN/VAT rēķinu programmatūra
  - Produktu foto un apraksti
- NEIEKĻAUT: SECURITY.md saturu, API atslēgas, servera datus, iekšējo tehnisko info

**f) terms** — no `pricing_schema.json`:
- revisions: 2
- validity_days: 30
- payment_schedule: 50/50

---

### 3. Saglabā [slug]-proposal.json

Saglabā blakus blueprint.json: `~/Documents/Web/[slug]/[slug]-proposal.json`

```json
{
  "PROJECT_META": {
    "name": "[projekta nosaukums]",
    "slug": "[slug]",
    "date": "[šodienas datums ISO formātā]",
    "validity_until": "[datums +30 dienas]"
  },
  "CLIENT_INFO": {
    "name": "[C1 lauks]",
    "email": "[C2 lauks]",
    "phone": "[C3 lauks]"
  },
  "SCOPE_ANALYSIS": {
    "complexity_factors": "[no PRICING_RESULT]",
    "complexity_score": "[no PRICING_RESULT]",
    "tier": "[no PRICING_RESULT]"
  },
  "PRICING_BREAKDOWN": {
    "base": "[no PRICING_RESULT]",
    "addons": "[no PRICING_RESULT]",
    "subtotal": "[no PRICING_RESULT]",
    "multipliers": "[no PRICING_RESULT]",
    "total": "[no PRICING_RESULT]",
    "payment_advance": "[no PRICING_RESULT]",
    "payment_on_delivery": "[no PRICING_RESULT]",
    "currency": "EUR"
  },
  "PROPOSAL_CONTENT": {
    "executive_summary": "[ģenerēts teksts]",
    "what_is_included": ["..."],
    "what_is_excluded": ["..."],
    "timeline": "[ģenerēts teksts]",
    "technical_stack": "[ģenerēts teksts]",
    "client_recurring_costs": {
      "domain": "~10–15 EUR/gadā",
      "domain_providers_lv": ["domains.lv", "hostinger.lv"],
      "domain_providers_int": ["Cloudflare", "Namecheap"],
      "hosting": "~5–15 EUR/mēn.",
      "hosting_providers_lv": ["nano.lv", "firsthost.lv", "cloudhosting.lv"],
      "hosting_providers_int": ["Hetzner (~4 EUR)", "Railway (~5 EUR)", "DigitalOcean (~6 EUR)"],
      "total_estimate": "~80–200 EUR/gadā",
      "note": "Klienta tiešā vienošanās ar pakalpojuma sniedzēju — nav saistīts ar projekta maksu."
    },
    "terms": {
      "revisions": 2,
      "validity_days": 30,
      "payment_schedule": "50% avansā / 50% pēc nodošanas"
    }
  }
}
```

---

### 4. Automātiski ģenerē PDF

Pēc JSON saglabāšanas — uzreiz izpildi Bash:
```
node /Users/aiviskarlsbergs/Documents/Web/AI_OS_2.0/pricing/generate_pdf.js \
  ~/Documents/Web/[slug]/[slug]-proposal.json
```

### 5. Izvadi apstiprinājumu sarunā

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PROPOSAL GATAVS — [Projekta nosaukums]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  📄 [slug]-proposal.json  ✅
  📄 [slug]-proposal.pdf   ✅
  💰 Summa: [XXXX] €
  📅 Derīgs līdz: [datums]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Stingri noteikumi

- ❌ NEDRĪKST izmainīt PRICING_RESULT vērtības
- ❌ NEDRĪKST pievienot pozīcijas ko lietotājs nav definējis
- ✅ TIKAI strukturē esošos datus piedāvājuma formātā
