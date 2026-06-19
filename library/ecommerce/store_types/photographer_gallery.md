# Veikala tips: Photographer Gallery

**Kad:** Fotogs pārdod bildes klientiem — individuālas sesijas, kāzas, corporate, sporta pasākumi
**Galvenā problēma:** Klients redz bildes, bet drīkst lejupielādēt tikai pēc apmaksas
**Atkarīgie tech moduļi:** storage_and_protection + payment_integration + secure_delivery + automation_cleanup

---

## Biznesa loģika

```
Fotogs augšupielādē →
  [preview bildes ar watermark] → publiski redzamas
  [origināli bez watermark]     → privāts bucket, slēgts

Klients ienāk →
  Redz watermark galeriją →
  Izvēlas bildes →
  Maksā →
  [webhook] →
  Saņem signed URL uz oriģināliem (derīgs 48h vai N lejupielādes)
```

---

## Galerijas veidi

### G1: Pilna sesija (kāzas, portrets)
- Klients saņem privātu saiti uz SAVU galēriju (nav publiska)
- Kods: unikāls `gallery_token` = `sha256(client_email + session_id)`
- Visi fotogrāfi izvēlami, cena = fiksēta pakete (10/25/50/visi)

### G2: Atsevišķu bilžu pārdošana (events, sports)
- Publiska galerija, katra bilde ar ūdenszīmi
- Klients izvēlas vienu vai vairākas
- Cena = N × vienības cena (piem. €3.50/bilde)
- Live total kalkulators lapā

### G3: Printu veikals
- Klients izvēlas bildi + izmēru + drukas veidu
- Cena mainās pēc varianta (30×40, 50×70, canvas, fine art)
- Piegāde fiziska — skatīt physical_products.md

---

## Lapas struktūra

```
/gallery/[token]           ← privāta galerija (G1)
/photos/[event-slug]       ← publiska event galerija (G2)
/prints/[photo-slug]       ← printu pasūtīšana (G3)
/checkout                  ← apmaksa
/success?order=[id]        ← pēc apmaksas
```

---

## Galerijas UI komponenti

### Dinamiskais cenu kalkulators
```js
// Katrai bildei data-price="3.50" vai fiksēta paketes cena
const UNIT_PRICE = 3.50;
let selected = new Set();

document.querySelectorAll('.photo-item').forEach(item => {
  item.addEventListener('click', () => {
    const id = item.dataset.id;
    if (selected.has(id)) {
      selected.delete(id);
      item.classList.remove('is-selected');
    } else {
      selected.add(id);
      item.classList.add('is-selected');
    }
    updateTotal();
  });
});

function updateTotal() {
  const count = selected.size;
  const total = (count * UNIT_PRICE).toFixed(2);
  document.getElementById('selection-count').textContent = count;
  document.getElementById('selection-total').textContent = `€${total}`;
  document.getElementById('checkout-btn').disabled = count === 0;
}
```

**Claude prompt:**
> "Create a JavaScript gallery script that handles multiple image selection with visual checkmarks, calculates a live total price based on `data-price` attributes, shows a floating sticky cart summary, and passes selected IDs to a checkout form as hidden inputs."

### Floating Cart (sticky)
```html
<div class="floating-cart" id="floatingCart">
  <span><strong id="selection-count">0</strong> bildes izvēlētas</span>
  <span class="cart-total" id="selection-total">€0.00</span>
  <button id="checkout-btn" disabled>Maksāt →</button>
</div>
```

```css
.floating-cart {
  position: fixed;
  bottom: 24px; left: 50%; transform: translateX(-50%);
  background: #0a0a0a; color: #fff;
  padding: 16px 28px; border-radius: 40px;
  display: flex; align-items: center; gap: 20px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  transition: opacity 300ms ease, transform 300ms ease;
  z-index: 100;
}
.floating-cart:has(#checkout-btn:disabled) { opacity: 0.4; }
```

---

## Selection Sharing (Dalīšanās ar izvēli)

Klients grib nosūtīt izvēli partnerim/klientam pirms maksāšanas.

```
Klients izvēlas bildes → Nospiež "Saglabāt izvēli" →
  POST /api/share-selection { photo_ids: [...], gallery_token }
  → Saglabā DB: shares tabulā (id, photo_ids JSON, expires_at +72h)
  → Atgriež: /share/[unique_id]

Partneris atver /share/[unique_id] →
  Redz tās pašas izvēlētās bildes ar watermark →
  Var apstiprināt un doties uz checkout
```

```sql
CREATE TABLE shares (
  id         VARCHAR(16) PRIMARY KEY, -- nanoid()
  gallery_id INT NOT NULL,
  photo_ids  JSON NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP DEFAULT (NOW() + INTERVAL '72 hours')
);
```

**Claude prompt:**
> "Create a share-selection endpoint in Node.js/Express that saves selected photo IDs to a `shares` table with a 72-hour expiry, returns a short unique URL, and generates a read-only gallery view from that share token."

---

## Galerijas augšupielādes flow (fotogam)

```
Fotogs → Admin panelī augšupielādē RAW/high-res bildes →
  Server automātiski:
  1. Saglabā original → S3 privātajā bucket
  2. Ģenerē preview (resize 1200px, quality 70%) → watermark → S3 publiskajā bucket
  3. Saglabā DB: photos tabulā (original_key, preview_url, gallery_id)
```

**Claude prompt:**
> "Write a PHP class using Imagick to: (1) resize an uploaded image to max 1200px width, (2) apply a semi-transparent text watermark in the bottom-right corner, (3) save the preview to a public S3 bucket, and (4) save the original to a private S3 bucket using AWS SDK for PHP."

---

## DB shēma (minimāla)

```sql
galleries (
  id, slug, client_email, client_name,
  gallery_token VARCHAR(64) UNIQUE,
  expires_at TIMESTAMP, -- NULL = mūžīgi
  created_at TIMESTAMP
)

photos (
  id, gallery_id FK,
  original_s3_key,    -- privāts bucket
  preview_url,        -- publisks CDN URL
  price DECIMAL(8,2), -- NULL = paketes logika
  sort_order INT
)

orders (
  id, gallery_id FK,
  photo_ids JSON,
  total_amount DECIMAL(8,2),
  status ENUM('pending','paid','delivered','refunded'),
  payment_id, -- Montonio/Stripe ref
  download_token VARCHAR(64) UNIQUE,
  download_count INT DEFAULT 0,
  download_limit INT DEFAULT 5,
  download_expires_at TIMESTAMP
)
```

---

## Constraint checklist

- [ ] Preview bildes: max 1200px, quality ≤70%, watermark obligāts
- [ ] Origināli: private S3 bucket, NEKAD publiski pieejams URL
- [ ] Lejupielāde: tikai pēc veiksmīga webhook no payment gateway
- [ ] Signed URL: derīgs max 48h vai 5 lejupielādes (whichever first)
- [ ] Galerija bez aktīviem pasūtījumiem: dzēšana pēc `expires_at`
- [ ] Mobile: galerijai touch-friendly selection (tap = atzīmēt)
