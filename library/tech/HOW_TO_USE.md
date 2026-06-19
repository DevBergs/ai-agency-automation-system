# Tech Library — Tehnoloģija un SEO

**Aģents:** `agents/tech/tech-architect.md` (F4)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/tech/
├── HOW_TO_USE.md
│
├── stacks/               ← Tech stack veidnes pēc projekta tipa
│   ├── static_site.md        (HTML/CSS/JS + Netlify/Vercel — kad izmantot)
│   ├── node_server.md        (Express + PostgreSQL — struktūra, deploy)
│   └── headless_cms.md       (Sanity/Contentful — kad klientam vajag CMS)
│
├── seo/                  ← SEO tehniskā implementācija
│   ├── meta_structure.md     (Open Graph, Twitter Card, JSON-LD shēmas)
│   ├── performance.md        (Core Web Vitals — LCP/CLS/INP optimizācija)
│   └── sitemap_robots.md     (sitemap.xml + robots.txt veidnes)
│
├── hosting/              ← Deploy un hosting konfigurācija
│   ├── netlify.md            (netlify.toml, redirects, env vars)
│   ├── hetzner_ploi.md       (VPS uzstādīšana, SSH, Ploi.io onboarding)
│   └── domain_dns.md         (DNS ieraksti, SSL, Cloudflare setup)
│
└── performance/          ← Ātruma optimizācija
    └── image_optimization.md (WebP, lazy load, srcset, avif)
```

---

## Kā papildināt

Katra projekta tehniskie risinājumi kas atkārtosies:
1. Atkārtojams config → saglabāt `stacks/` vai `hosting/`
2. Jauns SEO pattern → `seo/`
3. Optimizācijas uzlabojums → `performance/`

## Atlases loģika (nākotnē)

```
blueprint → HOSTING + BACKEND + CMS →
  statisks       → stacks/static_site + hosting/netlify
  ar serveri     → stacks/node_server + hosting/hetzner_ploi
  klients rediģē → stacks/headless_cms
  e-commerce     → stacks/node_server + performance/
```
