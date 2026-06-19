# AIOS — Server Deploy Instrukcijas

## Servera struktūra

```
/home2/karlsber/public_html/aios/
├── index.html              ← KOPĒT no brand/index.html  (frontpage)
├── anketa.html             ← KOPĒT no app/anketa.html      (anketa)
├── guide.html              ← KOPĒT no app/guide.html
├── config.js               ← KOPĒT no app/config.js       ⚠️ ENV='production'
├── style.css               ← KOPĒT no app/style.css
├── app.js                  ← KOPĒT no app/app.js
├── track.js                ← KOPĒT no app/track.js        analytics tracker
│
├── api/
│   ├── db.php              ← NO deploy/api/db.php          ⚠️ DB_NAME, DB_USER, DB_PASS
│   ├── form.php            ← NO deploy/api/form.php        ⚠️ ADMIN_EMAIL
│   ├── pdf.php             ← NO deploy/api/pdf.php
│   ├── track.php           ← NO deploy/api/track.php      analytics endpoint
│   └── upload-pdf.php      ← NO deploy/api/upload-pdf.php  ⚠️ UPLOAD_SECRET
│
└── admin/                  ← JAUNA MAPE — aizsargāta ar PIN
    ├── index.php           ← NO deploy/admin/index.php     ⚠️ ADMIN_PASSWORD
    └── download.php        ← NO deploy/admin/download.php
```

> **Nav nepieciešama `storage/` mape** — visi dati glabājas MySQL datubāzē.

---

## 1. MySQL datubāzes uzstādīšana (cPanel)

### A) Izveidot datubāzi cPanel

1. cPanel → **MySQL Databases**
2. Izveidot datubāzi: `karlsber_aios`
3. Izveidot lietotāju un pievienot ar **ALL PRIVILEGES**
4. Saglabāt: `DB_NAME`, `DB_USER`, `DB_PASS`

### B) Izveidot tabulu (phpMyAdmin)

cPanel → **phpMyAdmin** → atlasīt `karlsber_aios` → **SQL** → izpildīt:

```sql
CREATE TABLE aios_emails (
  id         INT UNSIGNED     AUTO_INCREMENT PRIMARY KEY,
  to_email   VARCHAR(255)     NOT NULL,
  subject    VARCHAR(500)     NOT NULL,
  body       TEXT             NOT NULL,
  status     VARCHAR(20)      DEFAULT 'sent',
  sent_at    DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sent (sent_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE aios_projects (
  id           INT UNSIGNED     AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(64)      NOT NULL UNIQUE,
  blueprint    LONGTEXT         NOT NULL,
  pdf_data     LONGBLOB         DEFAULT NULL,
  pdf_filename VARCHAR(255)     DEFAULT NULL,
  pdf_token    VARCHAR(64)      DEFAULT NULL,
  created_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ip           VARCHAR(45),
  user_agent   VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ja tabula jau eksistē bez pdf_token — pievienot migrāciju:
ALTER TABLE aios_projects ADD COLUMN IF NOT EXISTS pdf_token VARCHAR(64) DEFAULT NULL;

CREATE TABLE aios_analytics (
  id           INT UNSIGNED     AUTO_INCREMENT PRIMARY KEY,
  event_type   VARCHAR(32)      NOT NULL,
  page         VARCHAR(64),
  section_step VARCHAR(32),
  session_id   VARCHAR(32)      NOT NULL,
  ip           VARCHAR(45),
  device       VARCHAR(16),
  referrer     VARCHAR(400),
  user_agent   VARCHAR(400),
  label        VARCHAR(255),
  created_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_session  (session_id),
  INDEX idx_type     (event_type),
  INDEX idx_created  (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE aios_settings (
  setting_key   VARCHAR(64)  NOT NULL PRIMARY KEY,
  setting_value MEDIUMTEXT   NOT NULL,
  updated_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Projekta statusa kolonna:
ALTER TABLE aios_projects ADD COLUMN IF NOT EXISTS status VARCHAR(32) DEFAULT 'jauns';

-- Ja aios_analytics jau eksistē — pievienot jaunās kolonnas:
ALTER TABLE aios_analytics
  ADD COLUMN device       VARCHAR(16)  DEFAULT NULL,
  ADD COLUMN referrer     VARCHAR(400) DEFAULT NULL,
  ADD COLUMN user_agent   VARCHAR(400) DEFAULT NULL,
  ADD COLUMN label        VARCHAR(255) DEFAULT NULL,
  ADD COLUMN country      VARCHAR(2)   DEFAULT NULL,
  ADD COLUMN city         VARCHAR(80)  DEFAULT NULL,
  ADD COLUMN utm_source   VARCHAR(100) DEFAULT NULL,
  ADD COLUMN utm_medium   VARCHAR(100) DEFAULT NULL,
  ADD COLUMN utm_campaign VARCHAR(200) DEFAULT NULL;
```

---

## 2. Nepieciešamās izmaiņas pirms augšupielādes

### `app/config.js` — tikai 1 rinda

```js
const ENV = 'production';  // ← nomainīt no 'local'
```

Visi API endpointi un URL saites mainās automātiski.

> **Lokālam darbam** config.js ir `ENV = 'local'` → anketa sūta uz `/api/extract` (Node.js).
> **Pirms deploy** nomainīt uz `ENV = 'production'` → anketa sūta uz `/api/form.php` (PHP/MySQL).
> **Nekad neaugšupielādēt** `admin.html`, `track.js`, `server.js` uz hosting.

---

### `api/db.php` — datubāzes kredenciāļi

```php
define('DB_NAME', 'karlsber_aios');     // ← cPanel datubāzes nosaukums
define('DB_USER', 'karlsber_db_user');  // ← cPanel DB lietotājs
define('DB_PASS', 'TAVA_PAROLE');       // ← datubāzes parole
```

---

### `api/form.php` — e-pasts (reiz jāiestata)

```php
define('ADMIN_EMAIL', 'aivis@aios.lv');
define('FROM_EMAIL',  'noreply@aios.lv');
```

---

### `api/upload-pdf.php` — slepenā atslēga

```php
define('UPLOAD_SECRET', 'NOMAINIT_UZ_SLEPENU_ATKSLEGU'); // ← unikāla virkne
```

Saglabāt šo atslēgu — vajadzīga PDF augšupielādei.

---

## 3. Augšupielādes secība (cPanel File Manager vai FTP)

1. Izveidot mapi `/home2/karlsber/public_html/aios/api/` (ja nav)
2. Augšupielādēt failus (saraksts zemāk)
3. Pārliecināties par failu tiesībām: PHP faili → **644**, mapes → **755**

---

## Failu saraksts augšupielādei

| Lokāls fails | Serveris | Piezīme |
|---|---|---|
| `brand/index.html` | `/home2/karlsber/public_html/aios/index.html` | frontpage |
| `app/anketa.html` | `/home2/karlsber/public_html/aios/anketa.html` | anketa |
| `app/guide.html` | `/home2/karlsber/public_html/aios/guide.html` | |
| `app/config.js` | `/home2/karlsber/public_html/aios/config.js` | ⚠️ ENV='production' |
| `app/style.css` | `/home2/karlsber/public_html/aios/style.css` | |
| `app/app.js` | `/home2/karlsber/public_html/aios/app.js` | |
| `app/track.js` | `/home2/karlsber/public_html/aios/track.js` | analytics tracker |
| `deploy/api/db.php` | `/home2/karlsber/public_html/aios/api/db.php` | ⚠️ aizpildi DB_* |
| `deploy/api/form.php` | `/home2/karlsber/public_html/aios/api/form.php` | ⚠️ ADMIN_EMAIL |
| `deploy/api/pdf.php` | `/home2/karlsber/public_html/aios/api/pdf.php` | |
| `deploy/api/track.php` | `/home2/karlsber/public_html/aios/api/track.php` | analytics endpoint |
| `deploy/api/upload-pdf.php` | `/home2/karlsber/public_html/aios/api/upload-pdf.php` | ⚠️ UPLOAD_SECRET |
| `deploy/admin/index.php` | `/home2/karlsber/public_html/aios/admin/index.php` | ⚠️ ADMIN_PASSWORD |
| `deploy/admin/download.php` | `/home2/karlsber/public_html/aios/admin/download.php` | |

> **`app/admin.html`** ir tikai lokālam lietojumam — **NEAUGŠUPIELĀDĒT** uz servera.

---

## Servera admin panelis

```
https://www.aios.lv/admin/
```

PIN (noklusējums) → nomainīt `deploy/admin/index.php` rindā `ADMIN_PASSWORD`:

```php
define('ADMIN_PASSWORD', 'NOMAINIT_UZ_DROŠU_PIN');
```

Rāda: visi klientu iesniegtie projekti · analytics funnel · blueprint JSON lejupielāde.
Pieejams tikai ar PIN — sesija beidzas pēc pārlūka aizvēršanas.

---

## Lokālais admin panelis

```
http://localhost:3000/app/admin.html
PIN: aios2026
```

Pieejams tikai kamēr serveris darbojas (`node app/server.js`).
Rāda: visi projekti · pielikumi · lapas statistika (funnel, drop-off)

---

## Darba plūsma pēc deploy

```
1. Klients atver  https://www.aios.lv/
               ↓
2. Aizpilda anketu → Submit
               ↓
3. form.php saglabā blueprint JSON → MySQL (tabula: aios_projects)
   → Nosūta e-pastu tev
               ↓
4. Tu saņem e-pastu "Jauns projekts: [slug]"
               ↓
5. Lokāli (Claude Code):
   a) Lejupielādē blueprint.json no phpMyAdmin:
      SELECT blueprint FROM aios_projects WHERE slug = '[slug]';
   b) Ievieto: ~/Documents/Web/[slug]/blueprint.json
   c) Palaid: /BOOT → /F1 → /F2 → ... → /PROPOSAL → /FINAL
               ↓
6. PDF gatavs lokāli → augšupielādē uz datubāzi:
   curl -X POST https://www.aios.lv/api/upload-pdf.php \
     -F slug=[slug] \
     -F secret=TAVA_ATSLEGA \
     -F file=@/cels/uz/[slug]-proposal.pdf
               ↓
7. Klients saņem PDF saiti ar unikālu token (atgriežas upload atbildē):
   https://www.aios.lv/api/pdf.php?slug=[slug]&token=[64-char-token]
   Token tiek ģenerēts automātiski — saglabāt un nosūtīt klientam!
```

---

## Pārbaude pēc deploy

```bash
# 1. Forma strādā
curl -X POST https://www.aios.lv/api/form.php \
  -H 'Content-Type: application/json' \
  -d '{"PROJECT_META":{"slug":"test-projekts","name":"Test"}}'

# Atbilde: {"success":true,"slug":"test-projekts",...}

# 2. PDF bez token → 403
curl https://www.aios.lv/api/pdf.php?slug=test-projekts
# Atbilde: {"error":"Nav piekļuves"}

# 3. PDF ar token → 200 (pēc upload)
curl "https://www.aios.lv/api/pdf.php?slug=test-projekts&token=[TOKEN_NO_UPLOAD_ATBILDES]"

# 3. Blueprint DB ieraksts (phpMyAdmin)
# SELECT id, slug, created_at FROM aios_projects;
```

---

## Drošība

- `db.php` — PDO ar prepared statements, nekādas SQL injekcijas
- `upload-pdf.php` — `hash_equals()` autentifikācija ar slepeno atslēgu
- `pdf.php` — token autentifikācija (64-char hex, ģenerēts pie upload) — bez token → 403
- `form.php` — IP rate limiting: max 3 blueprint submit/stundā no viena IP
- MIME pārbaude — `finfo` verificē ka fails tiešām ir PDF
- Slug validācija — tikai `[a-z0-9-]` rakstzīmes visos API failos
- 2 MB limits uz blueprint POST, 20 MB limits uz PDF augšupielādi
- `admin/` — session PIN aizsardzība, `download.php` bez sessions → 403
