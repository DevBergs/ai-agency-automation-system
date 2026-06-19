# Layout: Directory Platform

**Apraksts:** Platforma/direktorija lapas struktūra. Kategoriju pārlūkošana, meklēšana un editoriali sajaukta. Lietotājs ir pārlūks — ne tikai lasītājs. Konversija = reģistrācija vai listing pieteikšana.
**Stilu saderība:** vibrant_directory · minimal_saas (SaaS direktorijām)
**Izmantošana:** Local guides · Marketplace · Job boards · Restaurant finders · Community platforms · Cultural directories · Event platforms

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (sticky, ar meklēšanu + kategoriju nav)
2.  HERO (H1 + search bar + kategoriju filtri)
3.  MARQUEE (dekoratīvs teksta josla — animated)
4.  FEATURED LISTINGS (3–4 izcelti ieraksti)
5.  CATEGORY STRIPS (katrai kategorijai sava josla ar krāsu)
6.  EDITORIAL STORY (kāpēc šī platforma — misija)
7.  HOW IT WORKS (3–4 soļi)
8.  COMMUNITY / CONTRIBUTORS (cilvēki aiz platformas)
9.  CTA (pievienojies / iesniegt listing)
10. FOOTER (ar kategoriju sarakstu)
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H1 (centrēts + search) / H2 (split ar filtriem) |
| S2 | `featured_listings` | F1 (3-col grid) / F5 (bento, lielāks featured) |
| S3 | `category_strips` | — (unikāls: category strip bloks ar krāsām) |
| S4 | `editorial` | F2 (alternating foto + teksts — misija) |
| S5 | `how_it_works` | F1 (4-col steps) / SR3 (timeline) |
| S6 | `community` | T1 / T4 (masonry ar avatariem) |
| S7 | `conversion` | C2 (split + forma) / C3 (dark bg) |

**Noteikums S1:** search bar obligāts hero sekcijā — šis layout funkcija = atrašana.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 2 | Hero | H2 (split ar filtru) vai H1 (centrēts ar search) |
| 4 | Featured Listings | F1 (3-col grid) vai F5 (Bento — lielāks featured) |
| 5 | Category Strips | F1 (katrai kategorijai atsevišķa grid rinda) |
| 6 | Editorial Story | F2 (alternating foto + teksts) |
| 7 | How it Works | F1 (4-col steps) vai F6 (stats bar) |
| 8 | Community | T1 (logo+grid) vai T4 (masonry ar avatariem) |
| 9 | CTA | C3 (dark bg) vai C2 (split + forma) |

---

## Struktūras noteikumi

1. **Search pirmajā vietā** — nav jāsmeļas zem hero fold lai atrastu meklēšanu
2. **Kategorijas nav = saturs** — nav josla IR daļa no satura, ne tikai navigācija
3. **Marquee robežas** — izmantot starp hero un featured sekcijām (ritma pauze)
4. **Editorial sekcija vidū** — ne sākumā, ne beigās — "kāpēc mēs esam šeit"
5. **CTA = community ieguldījums** — "Pievienojies" vai "Iesniegt" — nevis pirkums
6. **Footer ar sekcijām** — ne tikai links, bet arī kategoriju koks

---

## Category Strip struktūra

Katra kategorija iegūst savu joslu ar krāsu:

```
┌─────────────────────────────────────────────────────┐
│  [●] ĒDIENS & DZĒRIENI                    Skatīt visu→  │
├─────────────────────────────────────────────────────┤
│  [Karte] [Karte] [Karte] [Karte]                    │
└─────────────────────────────────────────────────────┘
```

```html
<section class="cat-strip" style="--cat: #FA5D29">
  <div class="wrap">
    <div class="cat-strip-header">
      <span class="cat-dot"></span>
      <h2 class="cat-strip-title">Ēdiens & Dzērieni</h2>
      <a class="cat-strip-more" href="/food">Skatīt visu →</a>
    </div>
    <div class="cat-strip-grid">
      <!-- listing-card komponentes -->
    </div>
  </div>
</section>
```

```css
.cat-strip { padding: 48px 0; border-top: 1px solid #EDEDED; }
.cat-strip-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
.cat-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--cat); flex-shrink: 0; }
.cat-strip-title { font-size: 22px; font-weight: 800; letter-spacing: -0.03em; color: #222; flex: 1; }
.cat-strip-more { font-size: 13px; font-weight: 600; color: #888; text-decoration: none; }
.cat-strip-more:hover { color: var(--cat); }
.cat-strip-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
@media (max-width: 768px) { .cat-strip-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .cat-strip-grid { grid-template-columns: 1fr; } }
```

---

## Hero ar Search + Filtri

```html
<section class="dir-hero">
  <div class="wrap">
    <div class="dir-hero-content">
      <h1 class="dir-hero-h1">Atklāj <span class="dir-hero-accent">vietējo</span><br>Dienvidus dvēseli.</h1>
      <p class="dir-hero-sub">Kuratori ceļveži no cilvēkiem, kas tur dzīvo.</p>

      <!-- Inline search -->
      <div class="dir-search">
        <input type="text" placeholder="Ko meklē? Restorāns, parks, notikums..." class="dir-search-input">
        <button class="dir-search-btn">Meklēt</button>
      </div>

      <!-- Kategoriju filtri -->
      <div class="dir-cats">
        <button class="dir-cat-btn active" data-cat="all">Visi</button>
        <button class="dir-cat-btn" data-cat="food" style="--c:#FA5D29">🍽 Ēdiens</button>
        <button class="dir-cat-btn" data-cat="outdoors" style="--c:#49B3FC">🏖 Aktīvā atpūta</button>
        <button class="dir-cat-btn" data-cat="nature" style="--c:#AAEEC4">🌿 Daba</button>
        <button class="dir-cat-btn" data-cat="arts" style="--c:#502BD8">🎨 Māksla</button>
        <button class="dir-cat-btn" data-cat="events" style="--c:#FFF083">✨ Pasākumi</button>
      </div>
    </div>
  </div>
</section>
```

```css
.dir-hero { padding: 100px 0 64px; background: #F8F8F8; }
.dir-hero-h1 { font-size: clamp(44px, 6vw, 88px); font-weight: 900; letter-spacing: -0.04em; color: #222; line-height: 1.0; margin-bottom: 16px; }
.dir-hero-accent { color: #FA5D29; } /* primārās kategorijas krāsa vai zīmola akcents */
.dir-hero-sub { font-size: 18px; color: #666; margin-bottom: 32px; }

.dir-search { display: flex; gap: 0; max-width: 560px; margin-bottom: 24px; }
.dir-search-input { flex: 1; padding: 14px 20px; border: 1.5px solid #DDD; border-radius: 100px 0 0 100px; font-size: 15px; outline: none; font-family: 'Inter Tight', sans-serif; }
.dir-search-input:focus { border-color: #222; }
.dir-search-btn { padding: 14px 24px; background: #222; color: #fff; border: none; border-radius: 0 100px 100px 0; font-family: 'Inter Tight', sans-serif; font-weight: 700; cursor: pointer; }

.dir-cats { display: flex; flex-wrap: wrap; gap: 8px; }
.dir-cat-btn { font-family: 'Inter Tight', sans-serif; font-size: 13px; font-weight: 700; padding: 8px 16px; border-radius: 100px; border: 1.5px solid #DDD; background: #fff; color: #444; cursor: pointer; transition: all 0.15s ease; }
.dir-cat-btn:hover, .dir-cat-btn.active { border-color: var(--c, #222); background: var(--c, #222); color: #222; }
.dir-cat-btn.active[data-cat="all"] { background: #222; color: #fff; border-color: #222; }
```

---

## Atšķirības no citiem layoutiem

| | saas_standard | editorial_story | directory_platform |
|--|--|--|--|
| Galvenais elements | Features grid | Fotogrāfija | Search + filter |
| Konversija | Sign up | Contact | Submit listing |
| Saturs | Marketing copy | Stāsts | User-generated |
| Logo strip | Uzreiz pēc hero | Nav | Nav (vai contributor avatari) |
| Nav | Sticky, minimal | Caurredzams | Sticky ar search |

---

## Mobilā adaptācija

- Hero: search bar kļūst full-width, filtri horizontāli scrollable
- Category strips: 2-col grid (ne 4-col)
- Nav: hamburger ar kategoriju sarakstu
- Marquee: samazināts font-size, tas pats temps
