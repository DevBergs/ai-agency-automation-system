# Tech: Storage & Protection

**Izmantot kad:** Jebkurš projekts ar failiem ko nedrīkst iegūt bez maksas — bildes, PDF, video
**Principi:** Publisks = watermark preview. Oriģināls = privāts bucket, tikai signed URL.

---

## Arhitektūra

```
Augšupielāde →
  ┌─────────────────────────────────────────┐
  │  private-bucket/originals/[key]         │  ← slēgts, nav publiski
  │  public-bucket/previews/[key]           │  ← CDN, ar watermark
  └─────────────────────────────────────────┘

Piekļuve →
  Preview URL:   https://cdn.example.com/previews/[key]   ← vienmēr pieejams
  Original URL:  Signed URL ar exp + signature             ← tikai pēc apmaksas
```

---

## AWS S3 setup

### Bucket konfigurācija
```
private-bucket:
  Block all public access: ✓ (obligāts)
  Versioning: ✓ (ieteicams)
  Server-side encryption: AES-256

public-bucket:
  Static website hosting: ✓
  CloudFront distribution priekšā (CDN + cache)
  CORS: GET no tavas domēna
```

### IAM Policy (minimālais)
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::private-bucket/*"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:PutObjectAcl"],
      "Resource": "arn:aws:s3:::public-bucket/previews/*"
    }
  ]
}
```

### DigitalOcean Spaces (alternatīva, lētāka)
```
Spaces = S3 kompatibls API
Cena: €5/mēnesī = 250GB + 1TB transfer (vs S3 pay-per-use)
SDK: aws-sdk ar custom endpoint = 'nyc3.digitaloceanspaces.com'
```

---

## Ūdenszīme (watermark) — PHP Imagick

```php
class ImageProcessor {
    private S3Client $s3;
    private string $privateBucket;
    private string $publicBucket;

    public function processUpload(string $localPath, string $key): array {
        // 1. Saglabāt originālu privātajā bucket
        $this->s3->putObject([
            'Bucket' => $this->privateBucket,
            'Key'    => "originals/{$key}",
            'Body'   => fopen($localPath, 'r'),
            'ACL'    => 'private',
        ]);

        // 2. Izveidot preview ar watermark
        $preview = $this->createPreview($localPath);

        // 3. Saglabāt preview publiskajā bucket
        $this->s3->putObject([
            'Bucket' => $this->publicBucket,
            'Key'    => "previews/{$key}",
            'Body'   => $preview,
            'ACL'    => 'public-read',
            'ContentType' => 'image/jpeg',
        ]);

        return [
            'original_key' => "originals/{$key}",
            'preview_url'  => "https://cdn.example.com/previews/{$key}",
        ];
    }

    private function createPreview(string $path): string {
        $img = new Imagick($path);

        // Resize: max 1200px platums, saglabā proporcijas
        $img->resizeImage(1200, 0, Imagick::FILTER_LANCZOS, 1, true);

        // Watermark teksts
        $draw = new ImagickDraw();
        $draw->setFont('/fonts/Arial.ttf');
        $draw->setFontSize(28);
        $draw->setFillColor(new ImagickPixel('rgba(255,255,255,0.45)'));
        $draw->setTextAntialias(true);

        $metrics = $img->queryFontMetrics($draw, '© yoursite.com');
        $x = $img->getImageWidth()  - $metrics['textWidth']  - 20;
        $y = $img->getImageHeight() - $metrics['textHeight'] - 20;

        $img->annotateImage($draw, $x, $y, 0, '© yoursite.com');

        // Kompresija 75%
        $img->setImageCompressionQuality(75);
        $img->setImageFormat('jpeg');

        return $img->getImageBlob();
    }
}
```

**Claude prompt:**
> "Write a PHP class using Imagick to: (1) resize an uploaded image to max 1200px width keeping aspect ratio, (2) apply a semi-transparent text watermark '© [domain]' in the bottom-right corner, (3) save preview (quality 75%) to S3 public bucket, (4) save original (untouched) to S3 private bucket using AWS SDK v3."

---

## Node.js / Sharp alternatīva (ātrāka)

```js
const sharp = require('sharp');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

async function processUpload(buffer, key, options = {}) {
  const {
    maxWidth = 1200,
    quality  = 75,
    watermarkText = '© yoursite.com'
  } = options;

  // Resize + JPEG compress
  const preview = await sharp(buffer)
    .resize(maxWidth, null, { withoutEnlargement: true })
    .composite([{
      input: Buffer.from(
        `<svg><text x="10" y="30" font-size="24" fill="rgba(255,255,255,0.5)"
         font-family="Arial">${watermarkText}</text></svg>`
      ),
      gravity: 'southeast'
    }])
    .jpeg({ quality })
    .toBuffer();

  // Private: original
  await s3.send(new PutObjectCommand({
    Bucket: process.env.PRIVATE_BUCKET,
    Key: `originals/${key}`,
    Body: buffer,
    ACL: 'private',
  }));

  // Public: preview
  await s3.send(new PutObjectCommand({
    Bucket: process.env.PUBLIC_BUCKET,
    Key: `previews/${key}`,
    Body: preview,
    ACL: 'public-read',
    ContentType: 'image/jpeg',
  }));

  return {
    original_key: `originals/${key}`,
    preview_url: `${process.env.CDN_URL}/previews/${key}`,
  };
}
```

---

## Video faili

```
Preview:  30 sekunžu clips, 480p, watermark overlay (FFmpeg)
Original: pilna kvalitāte, privāts bucket

FFmpeg komanda preview ģenerēšanai:
ffmpeg -i original.mp4 -t 30 -vf "scale=854:480,
  drawtext=text='© yoursite.com':x=w-tw-10:y=h-th-10:
  fontsize=24:fontcolor=white@0.5" -c:v libx264 -cq 28 preview.mp4
```

**Claude prompt:**
> "Write a Node.js function that uses child_process to run FFmpeg, generating a 30-second preview clip at 480p with a semi-transparent text watermark, saving output to a temp file, then uploading to S3 public bucket."

---

## CDN konfigurācija (CloudFront / Bunny CDN)

```
CloudFront origin → public S3 bucket
Cache: 30 dienas static assets
Signed URLs: tikai privātajam bucket (via CloudFront Key Pair)

Bunny CDN (lētāks alternatīvs):
  €0.01/GB transfer vs CloudFront €0.085/GB
  Pull zone → norāda uz S3 public bucket
  Edge rules → no-cache uz /previews/temp/
```

---

## Constraint checklist

- [ ] Private bucket: `Block all public access` — pārbaudīt AWS Console
- [ ] Preview: max 1200px, quality 75%, watermark obligāts
- [ ] CDN priekšā publiskajam bucket — nav tiešs S3 URL klientiem
- [ ] S3 credentials: NEKAD klienta pusē — tikai server-side
- [ ] CORS: tikai tavas domēna GET pieprasījumi
- [ ] Augšupielādes izmērs: server-side limit 50MB (pielāgot vajadzībai)
