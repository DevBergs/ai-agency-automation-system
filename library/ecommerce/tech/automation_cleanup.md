# Tech: Automation & Cleanup

**Princips:** Serverim jāprot pašam sevi uzturēt — novecojuši dati dzēšami automātiski, pasūtījuma statusi atjaunināmi bez manuālas iejaukšanās.

---

## Webhook flow (pilna ķēde)

```
Payment Provider → POST /webhook/[provider]
  ↓
  1. Verifikācija (JWT signature vai HMAC)
  ↓
  2. Idempotency check: if (order.status === 'paid') return 200
  ↓
  3. DB update: orders.status = 'paid'
  ↓
  4. Aktivizēt piegādi:
     if (digital)  → generateDownloadToken → sendEmail
     if (physical) → notifyFulfillment → createShippingLabel
  ↓
  5. Notifikācija: e-pasts klientam + admin Slack/e-pasts
  ↓
  return HTTP 200
```

**Svarīgi:** Webhook atbildei jābūt `200 OK` ≤ 5 sekundes. Garo darbu (e-pasti, zip) likt uz queue vai background job.

---

## Cron Jobs shēma

```
Izpilde: reizi dienā, 03:00 (mazāka slodze)

┌─────────────────────────────────────────────────────────┐
│ JOB 1: cleanup_expired_galleries                        │
│   SELECT WHERE galleries.expires_at < NOW()             │
│   DELETE photos from S3 (original + preview)            │
│   DELETE gallery + photos no DB                         │
├─────────────────────────────────────────────────────────┤
│ JOB 2: cleanup_expired_download_tokens                  │
│   UPDATE orders SET download_token = NULL               │
│   WHERE download_expires_at < NOW()                     │
├─────────────────────────────────────────────────────────┤
│ JOB 3: cancel_abandoned_orders                          │
│   UPDATE orders SET status = 'cancelled'                │
│   WHERE status = 'pending' AND created_at < NOW()-24h   │
├─────────────────────────────────────────────────────────┤
│ JOB 4: low_stock_alerts                                 │
│   SELECT variants WHERE stock_quantity <= low_stock_threshold│
│   Send admin e-mail/Slack                               │
└─────────────────────────────────────────────────────────┘
```

---

## Cron implementācija (Node.js — node-cron)

```js
const cron = require('node-cron');
const { S3Client, DeleteObjectCommand } = require('@aws-sdk/client-s3');

// Reizi dienā 03:00
cron.schedule('0 3 * * *', async () => {
  console.log('[CRON] Starting daily cleanup...');

  await cleanupExpiredGalleries();
  await cleanupExpiredTokens();
  await cancelAbandonedOrders();
  await checkLowStock();

  console.log('[CRON] Cleanup done.');
});

async function cleanupExpiredGalleries() {
  const expired = await db.galleries.findAll({
    where: { expires_at: { $lt: new Date() } }
  });

  for (const gallery of expired) {
    const photos = await db.photos.findAll({ where: { gallery_id: gallery.id } });

    for (const photo of photos) {
      // Dzēst abus S3 objektus
      await s3.send(new DeleteObjectCommand({
        Bucket: process.env.PRIVATE_BUCKET,
        Key:    photo.original_s3_key,
      }));
      await s3.send(new DeleteObjectCommand({
        Bucket: process.env.PUBLIC_BUCKET,
        Key:    photo.preview_s3_key,
      }));
    }

    // Dzēst DB ierakstus
    await db.photos.deleteAll({ where: { gallery_id: gallery.id } });
    await db.galleries.delete({ where: { id: gallery.id } });

    console.log(`[CRON] Deleted gallery ${gallery.id} (${photos.length} photos)`);
  }
}

async function cleanupExpiredTokens() {
  const updated = await db.orders.updateAll(
    { download_token: null, download_count: 0 },
    { where: { download_expires_at: { $lt: new Date() }, download_token: { $ne: null } } }
  );
  console.log(`[CRON] Cleared ${updated} expired download tokens`);
}

async function cancelAbandonedOrders() {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24h
  const updated = await db.orders.updateAll(
    { status: 'cancelled' },
    { where: { status: 'pending', created_at: { $lt: cutoff } } }
  );
  console.log(`[CRON] Cancelled ${updated} abandoned orders`);
}

async function checkLowStock() {
  const lowStock = await db.productVariants.findAll({
    where: { stock_quantity: { $lte: db.col('low_stock_threshold') } }
  });
  if (lowStock.length > 0) {
    await adminNotify(`Low stock alert: ${lowStock.length} variants need restocking`);
  }
}
```

**Claude prompt:**
> "Create a Node.js cron job using node-cron that runs daily at 3:00 AM: (1) deletes expired gallery records and their associated S3 objects (both private originals and public previews), (2) nullifies expired download tokens, (3) cancels orders pending for more than 24 hours. Add error handling so one failed job doesn't stop the others, and log each operation."

---

## PHP alternatīva (cPanel Cron)

```php
// /cron/cleanup.php — izpilda reizi dienā ar cPanel Cron Jobs
// * 3 * * * php /var/www/html/cron/cleanup.php

require_once '../vendor/autoload.php';
$db = new PDO(/* connection */);

// 1. Atrast beigušās galerijas
$stmt = $db->query("SELECT id FROM galleries WHERE expires_at < NOW()");
$expired = $stmt->fetchAll(PDO::FETCH_COLUMN);

foreach ($expired as $galleryId) {
    // Atrast fotogrāfijas
    $photos = $db->query("SELECT original_s3_key, preview_s3_key
                          FROM photos WHERE gallery_id = {$galleryId}")->fetchAll();

    // Dzēst no S3
    foreach ($photos as $photo) {
        deleteFromS3($photo['original_s3_key'], 'private-bucket');
        deleteFromS3($photo['preview_s3_key'], 'public-bucket');
    }

    // Dzēst no DB
    $db->exec("DELETE FROM photos WHERE gallery_id = {$galleryId}");
    $db->exec("DELETE FROM galleries WHERE id = {$galleryId}");
}

echo date('Y-m-d H:i:s') . " — Cleanup done. Deleted: " . count($expired) . " galleries\n";
```

---

## E-pasta notifikāciju ķēde

```
Pasūtījuma lifecycle e-pasti:

order.status = 'pending'     → (nav e-pasta)
order.status = 'paid'        → "Paldies! Tavs pasūtījums saņemts."
                             → + piegādes saite (digitāls) vai apstrādes info (fizisks)
order.status = 'shipped'     → "Tavs pasūtījums ir ceļā! Tracking: [numurs]"
order.status = 'cancelled'   → "Pasūtījums atcelts."
order.status = 'refunded'    → "Atmaksa €XX nosūtīta."
```

```js
const emailTriggers = {
  paid:      (order) => sendEmail(order.email, 'order-paid',      order),
  shipped:   (order) => sendEmail(order.email, 'order-shipped',   order),
  cancelled: (order) => sendEmail(order.email, 'order-cancelled', order),
  refunded:  (order) => sendEmail(order.email, 'order-refunded',  order),
};

// Izsaukt no webhook vai admin action:
async function updateOrderStatus(orderId, newStatus) {
  const order = await db.orders.update({ id: orderId }, { status: newStatus });
  if (emailTriggers[newStatus]) {
    await emailTriggers[newStatus](order);
  }
}
```

---

## Admin notifikācijas

```js
// Slack webhook (opcija)
async function adminNotify(message) {
  if (process.env.SLACK_WEBHOOK_URL) {
    await fetch(process.env.SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: `[SHOP] ${message}` }),
    });
  }
  // Vai vienkārši e-pasts
  await emailService.send({
    to: process.env.ADMIN_EMAIL,
    subject: `[SHOP] ${message}`,
    text: message,
  });
}

// Piemēri:
// adminNotify(`New order #${orderId} — €${total}`)
// adminNotify(`Low stock: "${variant.name}" — only ${qty} left`)
// adminNotify(`Failed webhook retry from Stripe`)
```

---

## Retry loģika (webhook neapmekļojamiem gadījumiem)

```js
// Ja webhook apstrāde neizdevās, Stripe/Montonio atkārto N reizes.
// Papildu aizsardzība: pending order check pēc 30 minūtēm

cron.schedule('*/30 * * * *', async () => {
  // Pasūtījumi kas 'pending' jau >30 min un payment_id ir norādīts
  const suspicious = await db.orders.findAll({
    where: {
      status: 'pending',
      payment_id: { $ne: null },
      created_at: { $lt: new Date(Date.now() - 30 * 60 * 1000) }
    }
  });

  for (const order of suspicious) {
    // Pārbaudīt statusu tieši pie payment providera
    const status = await paymentProvider.checkStatus(order.payment_id);
    if (status === 'paid') {
      await updateOrderStatus(order.id, 'paid');
      console.log(`[RETRY] Recovered order ${order.id}`);
    }
  }
});
```

---

## Constraint checklist

- [ ] Webhook: HTTP 200 atbilde ≤ 5 sekundes — garās operācijas uz queue
- [ ] Idempotency: katrs webhook apstrādes sākumā pārbaudīt `order.status`
- [ ] Cron log: katrs job log ar laiku un rezultātu
- [ ] S3 dzēšana: vienmēr vispirms DB check, tad S3 — nevis otrādi
- [ ] E-pasti: nosūtīt pēc DB update, ne pirms (transakcija)
- [ ] Retry job: ≤ reizi 30 minūtēs, lai neraisītu rate limit
- [ ] Cron kļūdas: katrs job try/catch — viena neizdevusies neaptur pārējos
