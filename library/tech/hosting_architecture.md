# Hostinga Arhitektūra & Admin Panelis
## Personīgais izstrādātāja ceļvedis — AI_OS 2.0

---

## Pamatjautājums: kur dzīvo kas?

Jebkurā web projektā ir **divas funkcionālās daļas**:

| Daļa | Ko dara | Kas to redz |
|------|---------|-------------|
| **Publiskā daļa** | Mājaslapa, ko apmeklētāji redz | Visi |
| **Pārvaldīšanas daļa** | Admin panelis, kur klients rediģē saturu | Tikai admini |

Šīs divas daļas var dzīvot uz **viena servera** vai **diviem dažādiem serveriem**. Šis lēmums nosaka visu arhitektūru.

---

## Opcija A — WordPress / Webflow / Shopify (gatavs CMS)

### Kad izvēlēties
- Klients vēlas **pats rediģēt** saturu bez programmēšanas
- Budžets ir **ierobežots** (nav laika custom admin izstrādei)
- Projekts ir **vienkāršs** — blogu posts, portfolio, mazs veikals

### Struktūra uz cPanel

```
cPanel (Hostinger / Latvians.lv / 1Bite)
└── public_html/
    ├── index.php          ← WordPress sākumlapa
    ├── wp-admin/          ← Admin panelis (iebūvēts)
    │   └── login → /wp-admin/  (klients iet šeit)
    ├── wp-content/
    │   ├── themes/        ← dizains
    │   ├── plugins/       ← funkcionalitāte
    │   └── uploads/       ← bildes, faili
    └── wp-config.php      ← DB savienojuma iestatījumi
```

### Uzstādīšana uz cPanel soli pa solim

1. **Iegādāties hostingu** — Hostinger (~2–5 €/mēn), Latvians.lv, 1Bite, Delfi Hosting
2. **cPanel → Softaculous Apps Installer → WordPress**
3. Aizpildīt:
   - Site URL: `https://klientadomens.lv`
   - Admin username / password (neteikt klientam "admin"!)
   - Admin email
4. Softaculous automātiski:
   - Izveido MySQL datubāzi
   - Augšupielādē WordPress failus
   - Konfigurē `wp-config.php`
5. **SSL**: cPanel → Let's Encrypt → izdot sertifikātu domēnam
6. **Domēns**: DNS A record → cPanel servera IP

### WordPress plusi/mīnusi

| Plusi | Mīnusi |
|-------|--------|
| Klients pats rediģē | Lēns bez optimizācijas |
| Tūkstošiem plugin | Drošības risks (WP mērķis uzbrukumiem) |
| Nav jāizstrādā admin | Limitēta pielāgošana bez koda |
| Lēts hostings pietiek | Liels failu apjoms |

### Ieteicamie plugin

```
Drošība:    Wordfence Security
Cache:      WP Super Cache vai LiteSpeed Cache
SEO:        Yoast SEO vai Rank Math
Backup:     UpdraftPlus
Formas:     WPForms
Attēli:     Smush (optimizācija)
```

---

## Opcija B — Pašu veidots admin panelis uz VPS

### Kad izvēlēties
- Klients vēlas **unikālu funkcionalitāti** (kas neeksistē WordPress plugin)
- Vajag **ātrumu** un **drošību** bez WordPress svara
- Projekts ir **e-komercija ar custom loģiku** vai **SaaS**
- Klients ir gatavs **lielākam budžetam**

### Arhitektūra: hibrīda modelis (ieteicamais)

```
┌─────────────────────────────┐    ┌─────────────────────────────────┐
│   cPanel / Shared hosting   │    │        VPS Serveris              │
│   (~2–5 €/mēn)              │    │   (Hetzner CX22 ~4–6 €/mēn)    │
├─────────────────────────────┤    ├─────────────────────────────────┤
│ public_html/                │    │ /var/www/                       │
│  ├── index.html             │    │  ├── admin/     ← React admin   │
│  ├── style.css              │◄───┤  ├── api/       ← Node.js API   │
│  ├── app.js                 │fetch│  ├── uploads/   ← bildes       │
│  └── assets/                │    │  └── .env       ← secrets      │
│                             │    │                                 │
│ Domēns: klienta-lapa.lv     │    │ Subdomēns: api.klienta-lapa.lv │
│                             │    │ Admin: admin.klienta-lapa.lv   │
└─────────────────────────────┘    └─────────────────────────────────┘
         Publiskā daļa                    Pārvaldīšanas daļa
```

### Kā tās sazinās?

**Publiskā lapa** (uz cPanel) sūta `fetch()` pieprasījumus uz VPS API:

```javascript
// Publiskā mājaslapa lasa produktus no API
fetch('https://api.klienta-lapa.lv/products')
  .then(r => r.json())
  .then(products => renderProducts(products));

// Kontaktforma sūta datus uz API
fetch('https://api.klienta-lapa.lv/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, message })
});
```

**Admin panelis** (uz VPS) rediģē saturu caur to pašu API:

```javascript
// Admin augšupielādē jaunu produktu
fetch('https://api.klienta-lapa.lv/admin/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${adminToken}`
  },
  body: JSON.stringify({ name, price, image, description })
});
// → Saglabājas DB → publiskā lapa automātiski lasa jauno info
```

### VPS uzstādīšana soli pa solim (Hetzner CX22)

```bash
# 1. Izveidot serveri Hetzner Cloud
#    OS: Ubuntu 22.04 LTS, CX22 (2 vCPU, 4 GB RAM, 40 GB SSD)

# 2. Savienoties
ssh root@SERVER_IP

# 3. Pamatuzstādījumi
apt update && apt upgrade -y
apt install -y nginx nodejs npm certbot python3-certbot-nginx

# 4. Izveidot app lietotāju (nestrādāt kā root)
adduser appuser
usermod -aG sudo appuser

# 5. Klonēt / augšupielādēt projektu
mkdir -p /var/www/api
mkdir -p /var/www/admin
mkdir -p /var/www/uploads

# 6. Node.js API (Express)
cd /var/www/api
npm install
# Fails: /var/www/api/index.js

# 7. PM2 — process manager (restartē ja crash)
npm install -g pm2
pm2 start index.js --name "api"
pm2 startup
pm2 save

# 8. Nginx konfigurācija
nano /etc/nginx/sites-available/api.klienta-lapa.lv
```

**Nginx konfigurācija (`api.klienta-lapa.lv`):**

```nginx
server {
    listen 80;
    server_name api.klienta-lapa.lv;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /uploads/ {
        alias /var/www/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Aktivizēt un iegūt SSL
ln -s /etc/nginx/sites-available/api.klienta-lapa.lv /etc/nginx/sites-enabled/
certbot --nginx -d api.klienta-lapa.lv
nginx -t && systemctl reload nginx
```

### CORS iestatīšana (obligāti!)

Bez CORS publiskā lapa nevar sazināties ar API. Node.js/Express:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'https://klienta-lapa.lv',
    'https://www.klienta-lapa.lv',
    'https://admin.klienta-lapa.lv',
    // Izstrādes laikā:
    'http://localhost:3000',
  ],
  credentials: true,
}));
```

### Admin autorizācija (JWT)

```javascript
// Login endpoint
app.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUser(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Nav atļauts' });
  }
  const token = jwt.sign({ id: user.id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
});

// Aizsargāts endpoint
const requireAdmin = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    if (req.user.role !== 'admin') throw new Error();
    next();
  } catch {
    res.status(401).json({ error: 'Nav atļauts' });
  }
};

app.post('/admin/products', requireAdmin, async (req, res) => {
  // Tikai ar derīgu admin tokenu
});
```

---

## Opcija C — Headless CMS (Sanity / Strapi / Contentful)

### Kad izvēlēties
- Vajag labāku izstrādātāja pieredzi nekā WordPress
- Fronts ir **Next.js / Astro / React**
- Saturam vajag strukturētu shēmu (ne tikai blog posts)
- Komanda ir ērti ar JS/TS

### Struktūra

```
Sanity Studio (admin)          Next.js Frontend (Vercel)
sanity.io/manage           →   klienta-lapa.lv
     ↓ GROQ/GraphQL API ↗
  saturs, bildes, schema
```

### Kad NEIZMANTOT
- Klients nav gatavs mācīties Sanity/Strapi interfejsu
- Budžets ir mazs (Contentful → dārgs, Sanity → bezmaksas limits)
- Projekts ir vienkāršs (WordPress būs ātrāk)

---

## Blueprint sadalījuma loģika (ko S4 ģenerē automātiski)

Kad Q18c un Q18d ir aizpildīti, **S4 fāze** automātiski nosaka sadalījumu:

```
Q18c = 'pashu_admin' + Q18d = 'hibrid' vai 'cpanel'
  → S4 ģenerē DIVUS deployment plānus:
     1. cPanel daļa: statiskais frontend
     2. VPS daļa: Node.js API + React admin

Q18c = 'wordpress_admin' + Q18d = 'cpanel'
  → S4 ģenerē WordPress uzstādīšanas plānu uz cPanel
     (Softaculous + plugin saraksts + theme ieteikumi)

Q18c = 'headless_cms' + Q18d = 'cloud'
  → S4 ģenerē Sanity/Strapi + Vercel/Netlify plānu

Q18c = 'nav' + Q18d = 'cloud'
  → S4 ģenerē static site (HTML/CSS/JS) + Netlify/Vercel deploy
```

---

## Ātrā lēmumu tabula

| Situācija | Ieteikums |
|-----------|-----------|
| Klients pats rediģē, budžets mazs | WordPress uz cPanel |
| Klients pats rediģē, vajag ātrumu | Webflow (hostē pats Webflow) |
| Custom funkcionalitāte + klients rediģē | Pašu admin → VPS + publiskā → cPanel |
| E-komercija ar banklink | Pašu admin → VPS (vajag SSL + Node.js) |
| SaaS / platforma | Viss uz VPS vai cloud |
| Statiska landing page | Netlify / Vercel (bezmaksas) |
| Developers uztur, nav admin | Static → cPanel vai Netlify |

---

## Hostinga cenu salīdzinājums

| Hostings | Tips | Cena/mēn | Piemērs |
|----------|------|----------|---------|
| Latvians.lv Basic | cPanel | ~2 € | vienkāršs WP |
| Hostinger Premium | cPanel | ~3 € | WP + SSL |
| Hetzner CX22 | VPS | ~4 € | API + admin |
| Hetzner CX32 | VPS | ~8 € | e-komercija |
| DigitalOcean Droplet | VPS | ~6 € | alternatīva |
| Vercel Hobby | Cloud | 0 € | Next.js projekts |
| Netlify Starter | Cloud | 0 € | statisks |
| Railway Starter | Cloud | ~5 € | Node.js + DB |

---

## Nesaprašanas gadījumā — noklusētais ieteikums

Ja klients **nezina** ko izvēlēties, S4 fāze piedāvā **divus gatavus scenārijus**:

### Scenārijs "Vienkāršais"
> WordPress uz cPanel (Hostinger ~3€/mēn) — klients pats rediģē, izstrādātājs uzstāda vienreiz.

### Scenārijs "Elastīgais"
> Publiskā lapa: statisks HTML/CSS/JS uz cPanel (~2€/mēn)
> Admin panelis + API: Node.js uz Hetzner CX22 (~4€/mēn)
> Kopā: ~6€/mēn, pilna kontrole, nav WordPress ierobežojumu.

---

## Saistītās fāzes

- **S4** (`/S4`) — izstrādes tehnoloģiju steks, hostinga izvēle, API integrācijas, admin arhitektūra
- Šie Q18b–Q18e lauki tieši ietekmē S4 izvadi
- Ja Q18c = `pashu_admin` → S4 automātiski iekļauj admin paneļa komponentes plānu
- Ja Q18d = `cpanel` + Q18c = `pashu_admin` → S4 ģenerē split deployment instrukcijas
