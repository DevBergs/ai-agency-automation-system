# Pricing & Proposal System — AI_OS 2.0

> Skaitliskās vērtības (cenas, koeficienti) glabājas `docs/pricing_schema.json` — rediģē tur, nevis šeit.
> Claude nolasa šo failu izpildot `/PRICE`. Katra tabula ir precīzs noteikums.

---

## Ātrā sākšana

```
/PRICE    → aprēķina cenu, saglabā PRICING_RESULT blueprint.json
/PROPOSAL → ģenerē [slug]-proposal.json
node pricing/generate_pdf.js ~/Documents/Web/[slug]/[slug]-proposal.json
```

---

## Principi

1. **Claude neizdomā cenas** — tikai piemēro formulu no `pricing_schema.json`
2. **Tu kontrolē cenu politiku** — maini `pricing_schema.json` kad tirgus mainās
3. **Nav subjektivitātes** — visi faktori ir definēti un dokumentēti
4. **Pārskatāmība klientam** — katrs EUR ir pamatots ar konkrētu pozīciju

---

## Cenu modelis

### Formula

```
Total = (Bāzes cena + Σ Addoni) × Dizaina koeficients × Steigas koeficients × Platformas koeficients
```

### Trīs sarežģītības līmeņi

| Līmenis | Score | Bāze | Apraksts |
|---------|-------|------|----------|
| **Basic** | 0–3 pts | 800 € | Landing page, WordPress/Webflow, standarta dizains, bez integrācijām |
| **Advanced** | 4–6 pts | 1400 € | Multi-page, e-commerce vai blog, vairākas valodas vai integrācijas |
| **Premium** | 7+ pts | 2200 € | SaaS, liels e-commerce, Next.js, daudzas integrācijas, premium dizains |

### Addoni

| Pakalpojums | Cena |
|-------------|------|
| E-commerce modulis (katalogs, grozs, maksājumi) | 600 € |
| Blog modulis | 250 € |
| Papildu valoda (katrai) | 300 € |
| Custom animācijas | 200 € |
| API integrācija (katra) | 150 € |
| Satura rakstīšana | 250 € |
| SEO uzstādīšana | 200 € |
| Lapa virs 5 sadaļām (katra papildu) | 120 € |
| Lietotāju kontu sistēma | 350 € |
| Custom admin panelis | 450 € |

### Koeficienti (multiplikatori)

| Situācija | Koeficients |
|-----------|-------------|
| Premium/luksusa dizains | ×1.30 |
| Radošs/eksperimentāls dizains | ×1.15 |
| Steiga: 1–2 nedēļas | ×1.25 |
| Steiga: 1 mēnesis | ×1.10 |
| Platforma: Next.js/React | ×1.20 |
| Platforma: Shopify | ×1.10 |
| Nav steigas (atlaide) | ×0.95 |

> Koeficienti tiek **reizināti kopā**. Piemērs: premium dizains + steiga = ×1.30 × ×1.25 = ×1.625

### Maksājumu grafiks un noteikumi

- **50% avansā** — pirms darbu sākšanas
- **50% pēc nodošanas** — pēc projekta noslēguma
- **Derīgums:** 30 dienas no nosūtīšanas datuma
- **Revīzijas:** 2 iekļautas; papildu izmaiņas 80 €/h

---

## Scope Engine — sarežģītības aprēķins

### Sarežģītības faktori

| # | Faktors | Blueprint lauks | Nosacījums | Punkti |
|---|---------|----------------|------------|--------|
| 1 | Lielāks projekts (SaaS, kurss, platforma) | `PROJECT_TYPE` | = `saas_platforma` vai `apmacibas_kurss` | +2 |
| 2 | Custom platforma (Next.js/React) | `TECH_REQUIREMENTS.platform` | = `nextjs_react` | +2 |
| 3 | E-commerce aktīvs | `ECOMMERCE_CONFIG._active` | = `true` | +3 |
| 4 | Daudz EC funkcijas (>3) | `ECOMMERCE_CONFIG.features` | masīvs ar >3 elementiem | +2 |
| 5 | Vairākas valodas | `PROJECT_META.locale` | satur vairāk par 1 valodu | +2 |
| 6 | Esošo sistēmu integrācijas | `TECH_REQUIREMENTS.existing_systems` | nav tukšs | +2 |
| 7 | Premium vizuālais stils | `DESIGN_DIRECTION.style` | = `luksusa_premium` | +1 |
| 8 | Radošs/eksperimentāls stils | `DESIGN_DIRECTION.style` | = `radoss_eksperimentals` | +1 |
| 9 | Nav gatava brenda | `DESIGN_DIRECTION.brand_assets` | = `nav` | +1 |
| 10 | Shopify platforma | `TECH_REQUIREMENTS.platform` | = `shopify` | +1 |

**Maksimālais teorētiskais score: 17 punkti**

### Addon noteikšana (automātiska no blueprint)

| Addon | Blueprint lauks | Nosacījums |
|-------|----------------|------------|
| `ecommerce_module` | `ECOMMERCE_CONFIG._active` | = `true` |
| `blog_module` | `PROJECT_TYPE` vai `CONTENT_STATUS` | satur `blog` vai `raksti` |
| `multilingual_per_lang` | `PROJECT_META.locale` | katrai papildu valodai (>1) |
| `custom_animations` | `DESIGN_DIRECTION.style` | = `radoss` vai `luksusa_premium` |
| `integration_per_api` | `TECH_REQUIREMENTS.existing_systems` | katrai integrācijai |
| `seo_setup` | `TECH_REQUIREMENTS.platform` | vienmēr iekļauts ja ir S4 fāze |
| `user_account_system` | `ECOMMERCE_CONFIG.user_accounts` | nav `nav` |
| `page_beyond_5` | `CONTENT_STATUS.sections` vai sekciju skaits | katra lapa/sekcija virs 5 |

### Multiplikatoru noteikšana

| Multiplikators | Blueprint lauks | Nosacījums |
|----------------|----------------|------------|
| `design_luksusa_premium` (×1.30) | `DESIGN_DIRECTION.style` | = `luksusa_premium` |
| `design_radoss` (×1.15) | `DESIGN_DIRECTION.style` | = `radoss_eksperimentals` |
| `rush_1_2_weeks` (×1.25) | `PROJECT_SCOPE.deadline` | = `1_2_nedelas` |
| `rush_1_month` (×1.10) | `PROJECT_SCOPE.deadline` | = `1_menesis` |
| `platform_nextjs` (×1.20) | `TECH_REQUIREMENTS.platform` | = `nextjs_react` |
| `platform_shopify` (×1.10) | `TECH_REQUIREMENTS.platform` | = `shopify` |
| `no_deadline_discount` (×0.95) | `PROJECT_SCOPE.deadline` | = `nav_steigas` |

> Visi aktīvie multiplikatori tiek reizināti kopā.

### Aprēķina piemērs

```
Blueprint: fizisks_produkts | shopify | luksusa_premium | 1_menesis | Mailchimp | 4 EC features

Scope:
  EC aktīvs:          +3
  EC features >3:     +2
  Premium dizains:    +1
  Shopify:            +1
  Integrācija:        +2
  ─────────────────────
  SCORE: 9 → PREMIUM

Cena:
  Bāze (Premium):    2200 €
  + E-commerce:       600 €
  + SEO setup:        200 €
  + Custom anim.:     200 €
  ─────────────────────
  Subtotal:          3200 €
  × Premium ×1.30 × Rush ×1.10 × Shopify ×1.10
  ─────────────────────
  TOTAL: 3200 × 1.43 = 5029 €
```

---

## Kas ir iekļauts / nav iekļauts

### Vienmēr iekļauts

- Stratēģiskā pozicionēšana (S1)
- UX struktūra un funnel loģika (S2)
- Konversijas teksti (S3)
- Tehniskie risinājumi + SEO struktūra (S4)
- UI dizains un vizuālā identitāte (S5)
- Responsīvs dizains (mobile + tablet + desktop)
- Pamata SEO uzstādīšana
- 30 dienu atbalsts pēc nodošanas

### Nav iekļauts (standartā)

- Domēna reģistrācija un hostings
- Foto un video materiālu veidošana
- Satura tulkošana
- Trešo pušu API abonēšanas maksas (Mailchimp, Klaviyo utt.)
- Regulāra uzturēšana pēc 30 dienām

---

## PDF ģenerēšana

### Uzstādīšana (vienreizēja)

```bash
cd /Users/aiviskarlsbergs/Documents/Web/AI_OS_2.0
npm install puppeteer
```

### Izvade

```bash
node pricing/generate_pdf.js ~/Documents/Web/[slug]/[slug]-proposal.json
```

Rezultāts: `~/Documents/Web/[slug]/[slug]-proposal.pdf`

- Pirmoreiz puppeteer lejupielādē headless Chrome (~170 MB) — normāli
- PDF renderēts A4, ar drukas krāsām
- Skripts automātiski papildina tech lauku datus ja `blueprint.json` atrodas blakus

---

## Faili

| Fails | Apraksts | Rediģējams |
|-------|----------|------------|
| `docs/pricing_schema.json` | Cenu konstantes (bāze, addoni, multiplikatori) | **Jā** |
| `docs/pricing.md` | Šis fails — viss pricing dokumentācijā vienuviet | Lasīt |
| `pricing/proposal_template.html` | PDF templāts (6 lapas, A4, print-ready) | **Jā** |
| `pricing/generate_pdf.js` | Node.js PDF ģenerators (puppeteer) | Nav |

---

## Kad mainīt cenas?

Rediģē `docs/pricing_schema.json` — reizi pusgadā vai ja:
- Mainās platformu licences (Shopify, Webflow)
- Mainās darba apjoms uz līmeni
- Tirgus feedback liecina par neprecizitāti
- Pievienojat jaunus pakalpojumus
