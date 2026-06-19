# Veikala tips: Digital Marketplace

**Kad:** Pārdod digitālos produktus — PDF, Notion templates, Figma faili, presets, kursi, SVG, koda bibliotēkas, licences
**Galvenā problēma:** Lejupielāde pieejama tikai pēc apmaksas, faili netiek izplatīti bez maksas
**Atkarīgie tech moduļi:** payment_integration + secure_delivery + automation_cleanup

---

## Produktu veidi

| Tips | Piemēri | Piegāde |
|------|---------|---------|
| Faili | PDF guide, Figma template, SVG pack, Notion template | Signed URL |
| Presets | Lightroom presets (.xmp), LUTs (.cube) | Signed URL (.zip) |
| Kursi | Video lekcijas, audio, materiāli | Slēgta portāla sadaļa |
| Licences | Software licence key, API credits, SaaS access | E-pasts + portāls |
| Datu bāzes | Adrešu saraksti, font packs, stock foto paketes | Signed URL |

---

## Biznesa loģika

```
Klients izvēlas produktu →
  Redzama bezmaksas preview (1 lapa, ūdenszīme, demo video) →
  Add to cart → Checkout →
  [webhook: payment successful] →
    ≤ fiziski produkti → skatīt physical_products.md
    ≤ digitāli → ģenerēt signed download URL → sūtīt e-pastu
```

---

## Licencēšanas loģika

### Vienkāršā (personālā / komerciālā)
```
Personal licence:  1 projekts, nav tālākpārdošanas tiesību, €9
Commercial:        neierobežoti projekti, €29
Extended:          tālākpārdošana produktā, €99+
```

### Subscription (piemēram, monthly preset packs)
```
Free tier:    1 preset pack/mēnesī
Pro tier:     visi pack + early access, €12/mēnesī
Stripe Subscriptions → automātiska iekasēšana → portāla piekļuve
```

**Claude prompt:**
> "Create a licence tier selection UI with 3 options (Personal/Commercial/Extended), where selecting a tier dynamically updates the price and a one-line licence summary. On checkout, save the selected licence type to the order record."

---

## Produkta lapas struktūra

```
/products/[slug]
  ├── Hero: produkta attēls/video preview
  ├── Apraksts: ko saņem (file format, dimensions, includes)
  ├── Preview: 1-2 demo lapas ar watermark (PDF) vai screenshot
  ├── Licence selector (personal/commercial/extended)
  ├── CTA: [Pirkt €XX] — liels, viens klikšķis
  ├── Social proof: N pircēji, ★★★★★ vērtējumi
  └── FAQ: "Kādā formātā?", "Vai varu atjaunināt?"
```

---

## Produkta versiju sistēma

Digitāli produkti mainās — klients kas nopirka v1 grib v2.

```sql
product_versions (
  id, product_id FK, version VARCHAR(10), -- '2.0', '2.1'
  file_s3_key,
  changelog TEXT,
  released_at TIMESTAMP
)

-- Klients ar aktīvu licenci saņem jaunāko versiju automātiski
-- (ja ne subscription → tikai v kurā pirka)
```

**Claude prompt:**
> "Create a version update notification system: when a new product version is released, find all orders for that product with 'lifetime' licence type, and send them an email with a new signed download URL for the latest version."

---

## Produkta bundle

Saistītu produktu pakete ar atlaidi.

```html
<!-- Bundle upsell produkta lapā -->
<div class="bundle-offer">
  <p>Šis produkts + [XYZ Pack] par <del>€38</del> <strong>€24</strong></p>
  <button onclick="addBundle()">Pievienot paketi</button>
</div>
```

---

## Multi-format piegāde

Viens produkts → vairāki formāti atkarībā no pirkuma.

```js
// Pēc apmaksas:
const formats = order.product.available_formats; // ['pdf', 'epub', 'notion']
// Ģenerē vienu signed URL uz .zip ar visiem formātiem
// VAI atsevišķas signed URLs katram formātam
```

---

## DB shēma (minimāla)

```sql
products (
  id, slug, title, description,
  price_personal DECIMAL, price_commercial DECIMAL, price_extended DECIMAL,
  preview_url,        -- demo attēls vai PDF lapa
  current_version VARCHAR(10),
  category VARCHAR(50),
  download_count INT DEFAULT 0
)

orders (
  id, customer_email, product_id FK,
  licence_type ENUM('personal','commercial','extended','subscription'),
  amount_paid DECIMAL,
  status ENUM('pending','paid','refunded'),
  payment_id,
  download_token VARCHAR(64) UNIQUE,
  download_count INT DEFAULT 0,
  download_limit INT DEFAULT 10, -- digitāliem: lielāks limits
  created_at TIMESTAMP
)
```

---

## Constraint checklist

- [ ] Preview: PDF = tikai 1-2 lapas ar watermark, video = max 30s clip
- [ ] Faili glabājas S3 privātajā bucket — nav tiešu publisku URL
- [ ] Pēc apmaksas: e-pasts ar lejupielādes saiti ≤ 60 sekundes
- [ ] Lejupielādes limits: 10× personālajai, neierobežots komerciālajai
- [ ] Licence key: ģenerē automātiski un saglabā orders tabulā
- [ ] Versiju atjauninājumi: informē pircējus ar jaunu saiti
