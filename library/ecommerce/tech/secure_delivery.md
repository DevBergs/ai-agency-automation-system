# Tech: Secure Delivery

**Princips:** Fails nekad nav tieši publiski pieejams. Pirkums → webhook → signed URL → klients.
**Izmantot kad:** Jebkurš digitāls produkts vai aizsargāts fails (bildes, PDF, video, faili)

---

## Plūsma

```
[webhook: payment_succeeded]
  → db.orders.update({ status: 'paid' })
  → generateDownloadToken(orderId)
  → sendDeliveryEmail(customer_email, downloadUrl)
  → klients saņem e-pastu ar saiti ≤ 60 sekundes
```

---

## Download Token ģenerēšana

```js
const crypto = require('crypto');

async function generateDownloadToken(orderId) {
  const token = crypto.randomBytes(32).toString('hex'); // 64-char hex

  await db.orders.update({ id: orderId }, {
    download_token:      token,
    download_count:      0,
    download_limit:      5,   // digitāliem max 5× (pielāgot)
    download_expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48h
  });

  return `https://yourdomain.com/download/${token}`;
}
```

---

## Signed URL no S3

```js
const { GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl }     = require('@aws-sdk/s3-request-presigner');

async function getSignedDownloadUrl(s3Key, expiresInSeconds = 300) {
  const command = new GetObjectCommand({
    Bucket: process.env.PRIVATE_BUCKET,
    Key:    s3Key,
    ResponseContentDisposition: `attachment; filename="${path.basename(s3Key)}"`,
  });

  // Signed URL derīgs 5 minūtes (klients atveras tūlīt pēc saites klikšķa)
  return await getSignedUrl(s3Client, command, { expiresIn: expiresInSeconds });
}
```

---

## Download endpoint

```js
app.get('/download/:token', async (req, res) => {
  const order = await db.orders.findOne({
    download_token: req.params.token
  });

  // 1. Pārbaudīt vai token eksistē
  if (!order) return res.status(404).send('Saite nav derīga.');

  // 2. Pārbaudīt maksājuma statusu
  if (order.status !== 'paid') return res.status(402).send('Nav apmaksāts.');

  // 3. Pārbaudīt derīguma laiku
  if (new Date() > new Date(order.download_expires_at)) {
    return res.status(410).render('download-expired', {
      message: 'Lejupielādes saite ir beigusies (48h limits).',
      supportEmail: 'support@yoursite.com'
    });
  }

  // 4. Pārbaudīt lejupielādes skaitu
  if (order.download_count >= order.download_limit) {
    return res.status(429).render('download-limit', {
      message: `Sasniegts lejupielādes limits (${order.download_limit}×).`,
      supportEmail: 'support@yoursite.com'
    });
  }

  // 5. Palielināt skaitītāju
  await db.orders.increment({ id: order.id }, 'download_count');

  // 6. Ģenerēt signed URL (5 min derīgums)
  const s3Key    = order.product.s3_key; // vai order.photo_ids → zip
  const signedUrl = await getSignedDownloadUrl(s3Key, 300);

  // 7. Redirect uz signed URL
  res.redirect(302, signedUrl);
});
```

---

## Vairāku failu piegāde (ZIP)

Kad klients nopirka vairākas bildes vai produktu ar vairākiem failiem — ģenerē ZIP on-the-fly.

```js
const archiver = require('archiver');
const { GetObjectCommand } = require('@aws-sdk/client-s3');

app.get('/download/:token/zip', async (req, res) => {
  const order = await validateToken(req.params.token); // kā iepriekš
  if (!order) return res.sendStatus(404);

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition',
    `attachment; filename="photos-order-${order.id}.zip"`);

  const archive = archiver('zip', { zlib: { level: 6 } });
  archive.pipe(res);

  // Pievienot katru failu no S3
  for (const photoKey of order.photo_s3_keys) {
    const s3Stream = await s3.send(new GetObjectCommand({
      Bucket: process.env.PRIVATE_BUCKET,
      Key: photoKey
    }));
    archive.append(s3Stream.Body, { name: path.basename(photoKey) });
  }

  await archive.finalize();

  // Palielināt download_count pēc veiksmīgas zip ģenerēšanas
  await db.orders.increment({ id: order.id }, 'download_count');
});
```

**Claude prompt:**
> "Create a Node.js endpoint that generates a ZIP archive on-the-fly from multiple S3 private bucket objects. Accept a validated order token, stream each S3 file into an archiver ZIP stream piped to the response, with correct Content-Disposition headers. Handle S3 errors gracefully without breaking the zip stream."

---

## Lejupielādes lapas UI

```html
<!-- /download/[token] — pirms redirect uz S3 -->
<div class="download-page">
  <h1>Tava pasūtījuma lejupielāde</h1>
  <p>Lejupielāde sāksies automātiski. Ja ne — <a href="/download/[token]/start">klikšķini šeit</a>.</p>

  <div class="download-info">
    <span>Atlikušas lejupielādes: <strong id="remaining">4</strong></span>
    <span>Derīgs līdz: <strong>2026-03-15 14:23</strong></span>
  </div>
</div>
```

---

## E-pasts pēc apmaksas

```js
async function sendDeliveryEmail(email, order, downloadUrl) {
  await emailService.send({
    to:      email,
    subject: `Tava pasūtījuma lejupielāde — ${order.id}`,
    html: `
      <h2>Paldies par pirkumu!</h2>
      <p>Tava lejupielāde ir gatava:</p>
      <a href="${downloadUrl}" style="...">Lejupielādēt</a>
      <p><small>Saite derīga 48 stundas · Max ${order.download_limit} lejupielādes</small></p>
    `
  });
}
```

**Claude prompt:**
> "Create a transactional email template for digital product delivery: branded HTML email with download button, order summary (product name, amount paid), download limits (count and expiry), and a support contact. Use inline CSS for email client compatibility."

---

## Saites atjaunošana (support gadījumiem)

```js
// Admin vai automātisks atbalsts — pagarina vai atjauno saiti
async function refreshDownloadToken(orderId) {
  const newToken  = crypto.randomBytes(32).toString('hex');
  const newExpiry = new Date(Date.now() + 48 * 60 * 60 * 1000);

  await db.orders.update({ id: orderId }, {
    download_token:      newToken,
    download_count:      0,
    download_expires_at: newExpiry,
  });

  const url = `https://yourdomain.com/download/${newToken}`;
  await emailService.sendRefreshedLink(order.customer_email, url);
  return url;
}
```

---

## Constraint checklist

- [ ] Token: `crypto.randomBytes(32)` — nav UUID, nav paredzams
- [ ] Download count: palielināt PĒC veiksmīgas S3 ietvaros (ne pirms)
- [ ] ZIP: stream uz response — nekad glabāt temp disk (memory efficient)
- [ ] Signed URL derīgums: 5 minūtes (klients tūlīt noklikšķina) — ne 48h!
- [ ] Token derīgums (DB): 48h — šis ir citādāks no S3 signed URL
- [ ] Expired/limit: piedāvāt support saites (nav kluss 404)
- [ ] E-pasts: nosūtīts ≤ 60 sekundes pēc webhook
