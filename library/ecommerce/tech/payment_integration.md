# Tech: Payment Integration

**Latvijas tirgus prioritāte:** Montonio (vietējās bankas + BNPL) > Stripe (kartes + Apple/Google Pay)
**Princips:** Maksājums vienmēr apstrādāts server-side. Webhook = vienīgais avots patiesībai.

---

## Gatevay izvēle

| Vajadzība | Risinājums |
|-----------|------------|
| Latvijas bankas (SEB, Swedbank, Citadele...) | Montonio |
| Visa/Mastercard kartes | Montonio vai Stripe |
| Apple Pay / Google Pay | Stripe Payment Request Button |
| BNPL (Pērc tagad, maksā vēlāk) | Montonio Financing |
| Subscription / atkārtoti maksājumi | Stripe Billing |
| Starptautisks (ārpus LV/EU) | Stripe |
| Abi vienlaicīgi | Montonio (bankas) + Stripe (kartes) — 2 checkout tabs |

---

## Montonio integrācija

### Setup
```
1. Reģistrācija: partner.montonio.com
2. Iegūt: ACCESS_KEY + SECRET_KEY (sandbox un production)
3. Webhook URL: https://yourdomain.com/webhook/montonio
4. Whitelist: Montonio IP adreses (skatīt docs)
```

### Checkout pieprasījums (Node.js)
```js
const jwt = require('jsonwebtoken');

async function createMontonioOrder(order) {
  const payload = {
    accessKey:      process.env.MONTONIO_ACCESS_KEY,
    merchantReferenceId: order.id,
    returnUrl:      `https://yourdomain.com/payment/return`,
    notificationUrl:`https://yourdomain.com/webhook/montonio`,
    currency:       'EUR',
    grandTotal:     order.total,
    lineItems: order.items.map(item => ({
      name:         item.title,
      quantity:     item.quantity,
      finalPrice:   item.price,
      currency:     'EUR',
    })),
    billingAddress: {
      firstName: order.customer.first_name,
      lastName:  order.customer.last_name,
      email:     order.customer.email,
    },
    payment: {
      method:   'paymentInitiation', // bankas pārskaitījums
      currency: 'EUR',
      amount:   order.total,
    }
  };

  const token = jwt.sign(payload, process.env.MONTONIO_SECRET_KEY, {
    algorithm: 'HS256', expiresIn: '10m'
  });

  const res = await fetch('https://api.montonio.com/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: token })
  });

  const data = await res.json();
  return data.paymentUrl; // → redirect klientu uz šo URL
}
```

### Webhook apstrāde
```js
app.post('/webhook/montonio', express.text({ type: '*/*' }), async (req, res) => {
  try {
    // Verifikācija
    const decoded = jwt.verify(req.body, process.env.MONTONIO_SECRET_KEY, {
      algorithms: ['HS256']
    });

    const orderId = decoded.merchantReferenceId;
    const status  = decoded.paymentStatus; // 'PAID' | 'CANCELLED' | 'PENDING'

    if (status === 'PAID') {
      await db.orders.update({ id: orderId }, {
        status:     'paid',
        payment_id: decoded.paymentId,
        paid_at:    new Date(),
      });

      // Aktivizēt piegādi
      await deliveryService.activate(orderId);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error('Montonio webhook error:', err.message);
    res.sendStatus(400);
  }
});
```

**Claude prompt:**
> "Create a Montonio API integration for Node.js/Express: (1) a checkout function that builds a JWT payload with order details and returns the Montonio payment URL, (2) a webhook handler that verifies the JWT signature, updates order status to 'paid' in the database, and triggers a delivery activation function."

---

## Stripe integrācija

### Kartes + Apple Pay + Google Pay
```js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// 1. Izveidot Payment Intent
app.post('/api/create-payment-intent', async (req, res) => {
  const { orderId } = req.body;
  const order = await db.orders.findById(orderId);

  const intent = await stripe.paymentIntents.create({
    amount:   Math.round(order.total * 100), // centi
    currency: 'eur',
    metadata: { order_id: orderId },
    automatic_payment_methods: { enabled: true }, // Apple Pay + Google Pay automātiski
  });

  res.json({ clientSecret: intent.client_secret });
});
```

```html
<!-- Frontend: Stripe Payment Element (viss vienā) -->
<div id="payment-element"></div>
<button id="submit-payment">Maksāt</button>

<script>
const stripe = Stripe('pk_live_...');
const elements = stripe.elements({ clientSecret });
const paymentElement = elements.create('payment'); // Apple Pay + kartes + SEPA
paymentElement.mount('#payment-element');
</script>
```

### Stripe Webhook
```js
app.post('/webhook/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature'];

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body, sig, process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.sendStatus(400);
    }

    if (event.type === 'payment_intent.succeeded') {
      const orderId = event.data.object.metadata.order_id;
      await db.orders.update({ id: orderId }, { status: 'paid' });
      await deliveryService.activate(orderId);
    }

    res.sendStatus(200);
  }
);
```

---

## Abonements / Subscription (Stripe Billing)

```js
// Izveidot subscription
const subscription = await stripe.subscriptions.create({
  customer: customerId,
  items: [{ price: 'price_XXXX' }], // cenas ID no Stripe Dashboard
  payment_behavior: 'default_incomplete',
  payment_settings: { save_default_payment_method: 'on_subscription' },
  expand: ['latest_invoice.payment_intent'],
});

// Webhook: subscription.updated → aktīvs/beidzies
// invoice.payment_succeeded → piešķirt piekļuvi nākamajam periodam
// invoice.payment_failed → paziņojums + grace period 3 dienas
```

---

## Latvijas banku saraksts (Montonio)

```
SEB | Swedbank | Citadele | Luminor | OP Banka | Signet Bank | INDEXO
```

Montonio automātiski rāda VISAS pieejamās bankas — nav manuāli jākonfigurē katra.

---

## Refund apstrāde

```js
async function processRefund(orderId, amount = null) {
  const order = await db.orders.findById(orderId);

  if (order.payment_provider === 'stripe') {
    await stripe.refunds.create({
      payment_intent: order.payment_id,
      amount: amount ? Math.round(amount * 100) : undefined, // null = pilns refunds
    });
  }
  // Montonio: caur Montonio Dashboard vai API (skatīt docs)

  await db.orders.update({ id: orderId }, { status: 'refunded' });
  await emailService.sendRefundConfirmation(order.customer_email, order);
}
```

---

## Drošības noteikumi

```
✓  Stripe/Montonio secret keys: TIKAI server-side, environment variables
✓  Webhook: vienmēr verificēt signatūru pirms apstrādes
✓  Summa: vienmēr aprēķināt server-side no DB — nekad uzticēties klienta sūtītajai summai
✓  Idempotency: webhook var atnākt vairākas reizes → pārbaudīt ja order jau 'paid'
✓  HTTPS: obligāts abiem gatewayiem
✗  NEKAD: glabāt kartes numurus savā DB
✗  NEKAD: apstrādāt maksājumu tikai pēc returnUrl — tikai pēc webhook
```

---

## Constraint checklist

- [ ] Stripe keys: `.env` failā, `.gitignore` iekļauts
- [ ] Webhook endpoint: reģistrēts Stripe/Montonio dashboard
- [ ] Summas aprēķins: server-side no DB, ne no POST body
- [ ] Idempotency: `if (order.status === 'paid') return res.sendStatus(200)`
- [ ] Refund politika: automātisks e-pasts klientam
- [ ] Test mode: vienmēr testēt ar sandbox pirms production
