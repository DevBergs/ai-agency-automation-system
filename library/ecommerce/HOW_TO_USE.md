# E-Commerce Library

Moduļu bibliotēka e-komercijas projektiem. Tāds pats princips kā `design_library/` — F6 aģents atlasa tikai nepieciešamos moduļus, nevis lasa visu.

**Pirms sāc izstrādi:** lasi `SECURITY.md` — tas nosaka kā rakstīt kodu, ne tikai ko rakstīt.
**Pirms nodod klientam:** lasi `OPERATIONS.md` — biznesa modelis, API uzturēšana, onboarding.

---

## Failu struktūra un ko katrs satur

```
ecommerce_library/
├── HOW_TO_USE.md      ← šis fails
│
├── CLIENT_BRIEF.md    ← [KLIENTAM] teksts priekš PROPOSAL PDF un HANDOFF
├── SECURITY.md        ← [IEKŠĒJS] SQL injection, XSS, PCI, checklist — neklientam
├── OPERATIONS.md      ← [IEKŠĒJS] biznesa modelis, API uzturēšana, onboarding
│
├── store_types/       ← SĀKT ŠEIT — izvēlies veikala tipu
│   ├── photographer_gallery.md
│   ├── digital_marketplace.md
│   └── physical_products.md
└── tech/              ← ielādēt papildus pēc vajadzības
    ├── storage_and_protection.md
    ├── payment_integration.md
    ├── secure_delivery.md
    └── automation_cleanup.md
```

---

## OPERATIONS.md — Izlasi vispirms ja:
- Jautāsi: "Kā es uzturēšu API visiem klientiem?"
- Jautājums par biznesa modeli (tu uzturi vs klients īpašnieks)
- Kā notiek klienta onboarding (kontu reģistrācija, webhook setup)
- Ko darīt kad Stripe vai Montonio paziņo par izmaiņām
- Kā uzraudzīt vai webhook endpoints darbojas

---

## store_types/ — Veikala tipa moduļi

### `photographer_booking.md`
**Kad:** Fotogs pieņem sesiju pieteikumus mājaslapā
- Sesiju konfigurators: tips + ilgums + datums + laika niša + papildinājumi
- Reāllaikā cenu kalkulators (frontend JS, PRICING objekts)
- Flatpickr kalendārs ar bloķētajiem datumiem no DB
- PDF piedāvājums klientam (jsPDF, pārlūkā, bez servera)
- Pieteikums → DB + e-pasts fotografam + apstiprinājums klientam
- Admin: apstiprināt/atcelt + datumu bloķēšana
- **Ietver:** Claude promts koda ģenerēšanai

### `photographer_gallery.md`
**Kad:** Fotogs pārdod sesijas bildes klientiem (PĒC sesijas)
- Gallery selection UI ar live cenu kalkulatoru
- Dual S3 bucket: preview (watermark) + original (privāts)
- Selection sharing — klients nosūta izvēlētas bildes partnerim pirms maksāšanas
- DB shēma: galleries, photos, orders, shares
- **Ietver:** Claude promti koda ģenerēšanai

### `digital_marketplace.md`
**Kad:** Pārdod PDF, templates, kursus, Figma failus, presets, licences
- Licence tier sistēma (Personal / Commercial / Extended)
- Versiju pārvaldība (klients ar aktīvu licenci saņem updates)
- Bundle upsell
- Multi-format ZIP piegāde

### `physical_products.md`
**Kad:** Fiziskas preces ar piegādi
- Varianti (izmērs/krāsa) → SKU sistēma
- Inventāra rezervācija (15 min checkout timeout)
- Piegādes aprēķins: Omniva, DPD, LV pasts, bezmaksas slieksnis
- Atgriešanas process (ES 14 dienu likums)
- VAT / PVN notes

---

## tech/ — Tehniskie moduļi (ielādēt papildus)

### `storage_and_protection.md`
**Kad:** Jebkurš projekts ar failiem ko nedrīkst iegūt bez maksas
- AWS S3 vai DigitalOcean Spaces setup (bucket politika, IAM)
- Watermark: PHP Imagick + Node.js Sharp kods
- CloudFront vai Bunny CDN konfigurācija
- Drošības checklist

### `payment_integration.md`
**Kad:** Vienmēr — jebkurš e-commerce
- **Montonio:** Latvijas bankas (SEB, Swedbank, Citadele...) + BNPL
- **Stripe:** Visa/Mastercard + Apple Pay + Google Pay + Subscription
- Webhook verifikācija (JWT / HMAC)
- Refund apstrāde
- Drošības noteikumi (server-side amounts, idempotency)

### `secure_delivery.md`
**Kad:** Digitāli produkti vai aizsargāti faili
- Download token ģenerēšana (crypto.randomBytes)
- S3 Signed URL (5 min derīgums)
- ZIP on-the-fly no vairākiem S3 failiem
- Lejupielādes limits + laika ierobežojums
- E-pasta piegāde ≤ 60 sekundes pēc apmaksas

### `automation_cleanup.md`
**Kad:** Jebkurš projekts ar regulāru uzturēšanu
- Pilna webhook ķēde (payment → DB → piegāde → e-pasts)
- Cron Jobs: dzēšana, atceltie pasūtījumi, low stock alerts
- E-pasta lifecycle trigeri (paid/shipped/cancelled/refunded)
- Retry loģika (webhook palaists garām)
- Admin notifikācijas (Slack vai e-pasts)

### `invoice_generation.md`
**Kad:** Jebkurš projekts kur automātiski jāģenerē rēķins PDF
- `invoice.config.js` — izrakstītāja rekvizīti + rēķinu iestatījumi (rediģē vienreiz)
- Universāls `generateInvoicePDF(recipient, items, price, invoice_number)` → `Promise<Buffer>`
- PostgreSQL `invoice_seq` — atomic, race-condition safe numurēšana
- Pielāgošana: tikai `recipient` un `items` builder mainās katrā projektā
- **Piemēri:** photographer booking · e-commerce · pakalpojumi · SaaS

---

## Kombināciju shēmas

```
Fotogs (sesiju pieteikumi):
  photographer_booking + invoice_generation + automation_cleanup

Fotogs (sesiju pieteikumi + foto pārdošana):
  photographer_booking + photographer_gallery + storage_and_protection
  + payment_integration + invoice_generation + secure_delivery + automation_cleanup

Fotogs (tikai foto piegāde):
  photographer_gallery + storage_and_protection + payment_integration
  + secure_delivery + automation_cleanup

Digitālais tirgus:
  digital_marketplace + payment_integration + secure_delivery + automation_cleanup

Fizisks veikals:
  physical_products + payment_integration + automation_cleanup

Fotogs ar printiem (fizisks + digitāls):
  photographer_gallery + physical_products + storage_and_protection
  + payment_integration + secure_delivery + automation_cleanup
```

---

## F6 aģenta atlases loģika

```
blueprint.json → ECOMMERCE_CONFIG.store_type →

"photographer_booking" → photographer_booking + automation
"photographer"         → photographer_gallery + storage + payment + delivery + automation
"photographer_full"    → photographer_booking + photographer_gallery + storage + payment + delivery + automation
"digital"      → digital_marketplace + payment + delivery + automation
"physical"     → physical_products + payment + automation
"hybrid"       → physical + digital + payment + delivery + automation
```
