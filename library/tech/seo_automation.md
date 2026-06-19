# SEO Automatizācija — Personīgais ceļvedis
## AI_OS 2.0 — S4 fāzes SEO loģika

---

## Pamatprincips

S4 fāze nevis sniedz SEO "ieteikumus" — tā **ģenerē gatavus SEO elementus** katram konkrētam projektam:
- Katras lapas title tag un meta description (konkrēts teksts, ne formula)
- Attēlu failu nosaukumu formula + automātiska pārsaukšana serverī
- Alt tekstu ģenerēšana pēc produkta/pakalpojuma nosaukuma
- Pilns schema.org JSON-LD kods, gatavs ievietošanai
- Atslēgvārdu saraksts, ja klients nav veicis izpēti

---

## SEO jautājumi anketā (sadaļa H)

| Jautājums | Lauks | Ietekme uz S4 |
|-----------|-------|---------------|
| Q_SEO1 — Ģeogrāfiskais mērķis | `geo_target` | URL struktūra, hreflang, lokālie atslēgvārdi |
| Q_SEO2 — Lokālais SEO | `local_seo` | LocalBusiness schema, Google Business Profile |
| Q_SEO3 — Atslēgvārdi | `keywords` | Ja tukšs → S4 ģenerē; ja aizpildīts → S4 izmanto |
| Q_SEO4 — Saturs | `content_marketing` | Blog/FAQ lapas struktūra, long-tail atslēgvārdi |
| Q_SEO5 — Attēlu SEO | `image_seo` | Auto failu nosaukumi, alt teksti, middleware kods |
| Q_SEO6 — Schema tipi | `schema_types` | Kādi JSON-LD bloki tiek ģenerēti |

---

## Attēlu SEO — kā tas strādā

### Failu nosaukumu formula

```
[uznemuma-slug]-[produkts-vai-pakalpojums]-[galvenais-atslēgvārds]-[N].webp
```

**Piemēri:**
```
kafijas-pasaule-delonghi-espresso-aparats-01.webp
kafijas-pasaule-latte-kafijas-krūze-02.webp
marta-coaching-biznesa-konsultacija-riga-01.webp
techpro-web-izstrade-nextjs-latvija-01.webp
```

**Noteikumi:**
- Visi burti mazie
- Atstarpes → defises
- Diakritiskās zīmes noņemtas (ā→a, ē→e, ī→i, ō→o, ū→u, ģ→g, ķ→k, ļ→l, ņ→n, š→s, ž→z)
- Formāts: WebP (mazāks izmērs, labāks Core Web Vitals)
- Numerācija: 01, 02, 03... (ne 1, 2, 3)

### Alt tekstu formula

```
[Produkts/Pakalpojums] — [Uzņēmums] | [Galvenais atslēgvārds] [Pilsēta/Valsts]
```

**Piemēri:**
```
DeLonghi Dedica Espresso aparāts — Kafijas Pasaule | espresso aparāti Rīgā
Biznesa koučinga sesija — Marta Ozola | biznesa konsultācija Latvijā
Next.js mājaslapa — TechPro | web izstrāde Latvijā
```

**Noteikumi:**
- Max 125 zīmes
- Iekļauj galveno atslēgvārdu dabiski
- Attēla funkcija, ne "attēls ar..." vai "foto ar..."
- Dekorātīviem attēliem: `alt=""`

---

## Automātiskā pārsaukšana serverī (pašu admin gadījumā)

Kad `admin_type` = `pashu_admin`, S4 ģenerē šādu middleware kodu:

```javascript
// /var/www/api/middleware/imageUpload.js

const multer  = require('multer');
const sharp   = require('sharp');
const path    = require('path');
const fs      = require('fs/promises');

const PROJECT_SLUG = process.env.PROJECT_SLUG; // no .env

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[āčēģīķļņšūž]/g, c => ({ā:'a',č:'c',ē:'e',ģ:'g',ī:'i',ķ:'k',ļ:'l',ņ:'n',š:'s',ū:'u',ž:'z'})[c] || c)
    .replace(/[^a-z0-9\s-]/g, '')
    .trim().replace(/\s+/g, '-').replace(/-+/g, '-');
}

const upload = multer({ dest: '/tmp/uploads/' });

async function processImage(req, res, next) {
  if (!req.file) return next();

  const { product_name, alt_text } = req.body;
  const counter = String(Date.now()).slice(-4); // unikāls sufikss
  const filename = `${PROJECT_SLUG}-${slugify(product_name)}-${counter}.webp`;
  const outputPath = `/var/www/uploads/${filename}`;

  await sharp(req.file.path)
    .resize(1920, null, { withoutEnlargement: true })  // max platums 1920px
    .webp({ quality: 82 })                             // WebP, laba kvalitāte
    .toFile(outputPath);

  await fs.unlink(req.file.path); // dzēš temp failu

  req.processedImage = {
    filename,
    url:  `/uploads/${filename}`,
    alt:  alt_text || `${product_name} — ${PROJECT_SLUG}`,
    size: (await fs.stat(outputPath)).size,
  };

  next();
}

module.exports = { upload, processImage };
```

**Lietošana route failā:**
```javascript
const { upload, processImage } = require('./middleware/imageUpload');

app.post('/admin/products',
  requireAdmin,
  upload.single('image'),
  processImage,
  async (req, res) => {
    const { url, alt, filename } = req.processedImage;
    // saglabā DB kopā ar produkta datiem
    const product = await db.products.create({
      ...req.body,
      image_url: url,
      image_alt: alt,
    });
    res.json({ success: true, product });
  }
);
```

---

## WordPress gadījums — automātiskā alt tekstu aizpildīšana

Pievieno `functions.php` vai custom plugin:

```php
// Automātiski aizpilda alt tekstu augšupielādējot attēlu
add_filter('wp_handle_upload', function($upload) {
    // Faila nosaukums: produkts-uznemums-atslēgvārds.jpg
    // (jāpārsauc pirms augšupielādes vai ar plugin)
    return $upload;
});

// Automātiski pievieno alt tekstu no attachment title
add_filter('wp_get_attachment_image_attributes', function($attr, $attachment) {
    if (empty($attr['alt'])) {
        $title = get_the_title($attachment->ID);
        $attr['alt'] = $title; // title jābūt SEO-optimizētam
    }
    return $attr;
}, 10, 2);
```

**Plugin alternatīva:** `SEO Optimized Images` vai `WP Auto Image Attributes` — automātiski aizpilda alt tekstu no faila nosaukuma vai pievienotā produkta nosaukuma.

**Failu pārsaukšana WordPress:** Izmanto plugin `Media File Renamer` vai pirms augšupielādes manuāli pārsauc failus pēc formulas.

---

## Atslēgvārdu ģenerēšana (ja klients nav veicis izpēti)

Ja `Q_SEO3` (atslēgvārdi) ir tukšs, S4 fāze ģenerē sarakstu pēc šādas loģikas:

### Primārie atslēgvārdi (5–7)
```
Formula: [produkts/pakalpojums] + [pilsēta/valsts]

Piemēri kafijas veikalam Latvijā:
- "kafijas aparāti latvija"
- "espresso aparāts pirkt"
- "kafijas aparāts rīgā"
- "labākais kafijas aparāts"
- "delonghi kafijas aparāts"
```

### Garo aste (10–15 long-tail)
```
Formula: [specifisks produkts/jautājums] + [intent modifikators]

Piemēri:
- "kādu kafijas aparātu pirkt mājai"
- "espresso aparāts līdz 200 eiro"
- "kafijas aparāts ar piena putotāju"
- "kafijas aparāts novele black friday"
```

### Lokālie (ja `geo_target` = latvija/baltija)
```
Formula: [pakalpojums] + [pilsēta vai "latvijā"]

Piemēri biznesa konsultantam:
- "biznesa konsultants rīgā"
- "koučings latvijā"
- "biznesa attīstības konsultācija"
```

---

## Schema.org — kad ko lietot

| Schema tips | Kad izmantot | Rezultāts Google |
|-------------|-------------|-----------------|
| `Organization` | Vienmēr — uzņēmuma sākumlapa | Zināšanu panelis |
| `LocalBusiness` | Fiziska adrese / reģionāls bizness | Karte, adrese, darba laiks |
| `Product` | E-komercija — katrs produkts | Cena, stock, atsauksmes rich snippet |
| `Review` | Produktu vai pakalpojumu vērtējumi | Zvaigznes rezultātos |
| `FAQPage` | FAQ sadaļa | Accordion rich snippet |
| `BreadcrumbList` | Vairāku līmeņu lapas | Breadcrumb URL Google |
| `Article` | Blog raksts | Raksta datums, autors |
| `Service` | Pakalpojumu lapa | Pakalpojuma apraksts panelī |

---

## Metadata garuma ierobežojumi

| Elements | Min | Optimāls | Max |
|----------|-----|---------|-----|
| Title tag | 30z | 50–60z | 60z |
| Meta description | 120z | 150–155z | 160z |
| OG title | — | 60z | 95z |
| Alt teksts | — | 80–100z | 125z |
| Faila nosaukums | — | 50–70z | — |
| H1 | — | 20–70z | — |

---

## Lokālais SEO uzstādīšanas kopsavilkums

Ja `Q_SEO2` = `ja_fiziska` vai `ja_zona`:

1. **Google Business Profile** — izveido vai piekļūst: business.google.com
   - Pievieno: nosaukums, adrese, tālrunis, darba laiki, kategorija, apraksts
   - Augšupielādē: logo + 5–10 augstas kvalitātes foto
   - Pievieno pakalpojumu sarakstu

2. **NAP konsekvence** (Name, Address, Phone):
   - Vienādiem jābūt visur: mājaslapa, Google, Facebook, Yellow.lv, 1188.lv
   - Formāts izvēlēties vienu un pieturēties

3. **LocalBusiness schema** mājas lapā:
   ```json
   {
     "@context": "https://schema.org",
     "@type": "LocalBusiness",
     "name": "Kafijas Pasaule",
     "address": {
       "@type": "PostalAddress",
       "streetAddress": "Brīvības iela 55",
       "addressLocality": "Rīga",
       "postalCode": "LV-1010",
       "addressCountry": "LV"
     },
     "telephone": "+371 2X XXX XXX",
     "openingHours": "Mo-Fr 09:00-18:00",
     "geo": {
       "@type": "GeoCoordinates",
       "latitude": "56.9496",
       "longitude": "24.1052"
     },
     "url": "https://kafijasworld.lv"
   }
   ```

---

## Saistītās fāzes

- **S4** (`/S4`) — galvenā SEO ģenerēšanas fāze; izmanto visus H sadaļas datus
- **S3** (`/S3`) — copy bloki; H1, page titles izriet no hero headline loģikas
- **S2** (`/S2`) — sitemap; definē, kādas lapas eksistēs → S4 ģenerē SEO katrai
- **S1** (`/S1`) — pozicionēšana; galvenais atslēgvārds bieži sakrīt ar USP formulējumu

---

## ⚡ OBLIGĀTAIS TEHNISKAIS SEO CHECKLIST — katram projektam (F4/F5 deploy laikā)

### 1. `<head>` — obligātie tagi (visi jābūt katrā lapā)

```html
<!-- TITLE: brand + pakalpojums + "Latvijā" / pilsēta — max 60 zīmes -->
<title>[BRAND].LV — [Pakalpojums] Latvijā | [Atslēgvārds]</title>

<!-- DESCRIPTION: 150–155 zīmes, iekļauj brand + pakalpojums + geo -->
<meta name="description" content="[BRAND] — [pakalpojums apraksts] Latvijā. [Ko piedāvā]. [CTA vai USP].">

<!-- KEYWORDS -->
<meta name="keywords" content="[pakalpojums] Latvijā, [pakalpojums] Rīgā, [brand nosaukums], [brand].lv">

<!-- CANONICAL — vienmēr absolūts URL -->
<link rel="canonical" href="https://[domēns].lv/">

<!-- OPEN GRAPH -->
<meta property="og:type" content="website">
<meta property="og:title" content="[BRAND] — [Pakalpojums] Latvijā">
<meta property="og:description" content="[Īss apraksts — 1–2 teikumi]">
<meta property="og:url" content="https://[domēns].lv/">
<meta property="og:image" content="https://[domēns].lv/og-image.png">
<meta property="og:locale" content="lv_LV">

<!-- TWITTER CARD -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[BRAND] — [Pakalpojums] Latvijā">
<meta name="twitter:description" content="[Īss apraksts]">
<meta name="twitter:image" content="https://[domēns].lv/og-image.png">

<!-- ROBOTS + FAVICON -->
<meta name="robots" content="index, follow">
<link rel="icon" type="image/svg+xml" href="/[brand]-icon.svg">
<link rel="shortcut icon" href="/favicon.ico">

<!-- SCHEMA.ORG — pielāgot tipu pēc projekta -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "[BRAND]",
  "url": "https://[domēns].lv",
  "description": "[Pakalpojums apraksts] Latvijā.",
  "address": { "@type": "PostalAddress", "addressCountry": "LV" },
  "areaServed": "LV",
  "serviceType": ["[Pakalpojums 1]", "[Pakalpojums 2]"],
  "inLanguage": "lv"
}
</script>
```

**Papildus:** brand nosaukums ar `.lv` jābūt redzamā tekstā lapā — nav/footer/logo.

---

### 2. `robots.txt` — obligāts katram projektam

Fails jāizvieto pie servera root (piem. `public_html/[slug]/robots.txt`):

```
User-agent: *
Allow: /
Sitemap: https://[domēns].lv/sitemap.xml
```

---

### 3. `sitemap.xml` — obligāts katram projektam

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://[domēns].lv/</loc>
    <lastmod>[YYYY-MM-DD]</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Papildus lapas: priority 0.8 (svarīgas), 0.6 (info lapas) -->
</urlset>
```

**Piezīme:** ja serveris atdod sitemap.xml kā HTML (cPanel .htaccess redirect), pievienot:
```apache
RewriteRule ^sitemap\.xml$ - [L]
RewriteRule ^robots\.txt$ - [L]
```

---

### 4. `og-image.png` — obligāts sociālajiem tīkliem

- Izmērs: **1200 × 630 px**
- Saturs: logo + brand nosaukums + slogan/pakalpojums
- Formāts: PNG vai JPG
- Izvietojums: servera root blakus index.html

---

### 5. Google Search Console — obligāts pēc deploy

**Soli pēc soļa:**

1. → [search.google.com/search-console](https://search.google.com/search-console) → Add property → Domain
2. Kopē TXT ierakstu (izskatās: `google-site-verification=abc123...`)
3. cPanel → **Zone Editor** → domēns → Manage → Add Record:
   - Type: `TXT`
   - Name: `@`
   - TTL: **saskaņo ar esošajiem TXT ierakstiem** (parasti 14400) — ja atšķiras, rādīs kļūdu
   - Record: `google-site-verification=...`
4. Search Console → Verificēt (var vajadzēt 5–30 min)
5. Kreisā izvēlne → **Sitemaps** → ievadi `sitemap.xml` → Submit
6. **URL Inspection** → ievadi galveno URL → **Request Indexing**

**Indeksēšanas laiks:** 1–7 dienas jaunai lapai. Atkārtota Request Indexing nepaātrina.

**Ātrākas indeksēšanas veids:** backlinks no citām lapām (piem. karlsbergs.lv → aios.lv).
