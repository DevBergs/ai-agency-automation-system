# Veikala tips: Physical Products

**Kad:** Fiziskas preces — drēbes, pārtikas produkti, mākslas darbi, printu pasūtīšana, kosmētika, amatniecība
**Galvenā problēma:** Inventārs, varianti (izmērs/krāsa), piegādes loģika, atgriešanas process
**Atkarīgie tech moduļi:** payment_integration

---

## Produktu varianti

### Standarta varianti
```
Apģērbs:   XS / S / M / L / XL / XXL × Krāsa
Apavi:     EU 36 / 37 / 38 ... × Krāsa
Printu:    A4 / A3 / 30×40 / 50×70 × Papīrs (matte/gloss/canvas)
Pārtika:   250g / 500g / 1kg × Garša
```

### DB struktūra variantiem
```sql
products (
  id, slug, title, description,
  base_price DECIMAL, -- no šī +
  category, weight_g INT, -- piegādes aprēķinam
  is_active BOOLEAN
)

product_variants (
  id, product_id FK,
  sku VARCHAR(50) UNIQUE,
  option1 VARCHAR(50), -- piem. "Izmērs: M"
  option2 VARCHAR(50), -- piem. "Krāsa: Melns"
  price_modifier DECIMAL DEFAULT 0, -- +/- no base_price
  stock_quantity INT,
  low_stock_threshold INT DEFAULT 3
)
```

---

## Inventāra pārvaldība

### Reāllaikā
```js
// Produkta lapā: kad izvēlas variantu → pārbaudīt stock
async function checkStock(variantId) {
  const res = await fetch(`/api/stock/${variantId}`);
  const { quantity } = await res.json();
  if (quantity === 0) {
    document.getElementById('add-cart-btn').disabled = true;
    document.getElementById('stock-msg').textContent = 'Nav noliktavā';
  } else if (quantity <= 3) {
    document.getElementById('stock-msg').textContent = `Atlikuši ${quantity}!`;
  }
}
```

### Rezervācija pie pasūtīšanas
```
Klients pievieno grozam →
  stock_reserved + 1 (nav galīga rezervācija)

Klients sāk checkout →
  stock_reserved + 1 (15 min rezervācija)
  Timer: ja 15 min nepabeidz → atbrīvo rezervāciju

Apmaksa veiksmīga →
  stock_quantity - 1
  stock_reserved - 1
  order.status = 'confirmed'
```

---

## Piegādes loģika

### Latvijas tirgus
```
Omniva pakomāts:    €2.50 (parcel machine, next day)
DPD kurjers:        €4.50 (home delivery, 1-2 dienas)
Latvijas pasts:     €1.80 (3-5 dienas, ekonomiskais)
Bezmaksas piegāde:  no €50 pasūtījuma summas
```

### Eiropas piegāde
```
DPD Europe:  €8-15 atkarībā no svara + galamērķa
DHL Express: €15-25 (2-3 darba dienas)
```

### Piegādes aprēķins
```js
function calculateShipping(items, country) {
  const totalWeight = items.reduce((sum, item) =>
    sum + (item.weight_g * item.quantity), 0);
  const totalValue  = items.reduce((sum, item) =>
    sum + (item.price * item.quantity), 0);

  if (country === 'LV') {
    if (totalValue >= 50) return { method: 'Bezmaksas', cost: 0 };
    if (totalWeight <= 2000) return { method: 'Omniva', cost: 2.50 };
    return { method: 'DPD', cost: 4.50 };
  }
  // EU
  return { method: 'DPD Europe', cost: totalWeight <= 2000 ? 8 : 12 };
}
```

**Claude prompt:**
> "Create a shipping calculator that accepts a cart array (items with weight_g and price), destination country code, and returns available shipping methods with prices. Include free shipping threshold logic for Latvia (€50+) and show the cheapest option by default."

---

## Checkout flow (fizisks)

```
1. Grozs → apskats
2. Piegādes info (vārds, adrese, vai Omniva pakomāts izvēle)
3. Piegādes metode + cena
4. Apmaksa (Montonio/Stripe)
5. Apstiprinājums + tracking
```

### Omniva pakomātu mape
```html
<!-- Omniva iFrame vai JS widget -->
<div id="omniva-map"></div>
<input type="hidden" id="selected-parcel" name="parcel_terminal_id">
```

```js
// Omniva publiskais API — pakomātu saraksts
fetch('https://www.omniva.ee/locations.json')
  .then(r => r.json())
  .then(terminals => {
    const lv = terminals.filter(t => t.A0_NAME === 'Latvia');
    // Renderēt sarakstu vai map
  });
```

---

## Pasūtījuma statusi

```
pending   → Gaidīts (grozā, apmaksa nesākta)
confirmed → Apmaksāts, gaida apstrādi
processing→ Komplektēts, gatavs sūtīšanai
shipped   → Izsūtīts (tracking numurs pievienots)
delivered → Piegādāts (auto pēc tracking confirm vai manuli)
cancelled → Atcelts (pirms sūtīšanas)
refunded  → Atmaksāts
```

### Tracking e-pasts
```
Trigger: order.status → 'shipped'
  Sūtīt e-pastu: "Tavs pasūtījums ir ceļā!"
  Saturs: tracking numurs + saite (DPD/Omniva tracking)
```

---

## Atgriešanas process

```
/returns → klients ievada order ID + e-pastu
  → DB pārbaude: vai pasūtījums ≤ 30 dienas un delivered?
  → Automātisks RMA numurs + instrukcija
  → Admin saņem paziņojumu

Prece saņemta atpakaļ → Admin apstiprina → refund Stripe/Montonio
```

**Politika lapā (obligāti):**
- Atgriešanas termiņš: 14 dienas (ES likums), ieteicams 30 dienas
- Nosacījumi: Neizmantots, oriģinālajā iepakojumā
- Piegādes izmaksas atgriešanai: Klienta vai uzņēmuma pusē

---

## DB papildinājumi

```sql
orders + (
  shipping_method VARCHAR(50),
  shipping_cost   DECIMAL,
  tracking_number VARCHAR(100),
  shipping_address JSON, -- { name, street, city, postal, country }
  parcel_terminal_id INT -- ja Omniva
)

returns (
  id, order_id FK, rma_number VARCHAR(20) UNIQUE,
  reason TEXT, status ENUM('requested','received','processed'),
  refund_amount DECIMAL, created_at TIMESTAMP
)
```

---

## Constraint checklist

- [ ] Varianti: katra kombinācija atsevišķs `sku` — inventārs pēc SKU
- [ ] Stock rezervācija: 15 min checkout timeout
- [ ] Piegādes cena: rādīt PIRMS checkout, ne pēdējā solī
- [ ] Omniva: pakomātu saraksts atjaunināts ≥1× nedēļā (cron)
- [ ] Tracking: automātisks e-pasts pie status='shipped'
- [ ] Atgriešana: 14 dienu politika obligāta (ES e-komercijas direktīva)
- [ ] VAT: Latvijā 21% PVN, EU B2C OSS reģistrācija ja >€10k/gadā
