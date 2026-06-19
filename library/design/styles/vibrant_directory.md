# Style: Vibrant Directory

**Apraksts:** Moderns, krāsains, kategoriju vadīts. Katrai nozarei — sava krāsa. Platforma kas jūtas kā produkts: filtrējama, meklējama, dzīva. Stāsts + direktorija apvienojumā.
**Industry Fit:** Travel · Local Discovery · Food & Drink · Events · Marketplace · Community Platforms · Directory Sites · Cultural Guides
**Specialist Base:** EDITORIAL + PLAYFUL
**Motion Tone:** subtle_functional (ātrums > estētika) + marquee kā signatures efekts

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: South by Locals

**Source:** https://www.awwwards.com/sites/the-south-by-locals
**Tone:** vibrant · local · editorial
**Industry Fit:** Travel, Local guides, Cultural discovery, Lifestyle platforms

**Visual Identity:**
- Tumšs (#222) primārais teksts, gaišs (#F8F8F8) fons — augsts kontrasts
- **Multi-Accent sistēma**: 5 kategoriju krāsas — katra kategorija/nozare savu krāsu
- Kartītes ar krāsainiem category pill tagiem (filled, nekad outline)
- "Inter Tight" variabls fonts — ultra-kompakts, moderns grotesque
- Lieli konteineri (līdz 1816px) — platforma, nevis blog
- Marquee teksts kā dekorācija un ritmisks elements

**Hero Visual Style:** H2 — Split Hero ar meklēšanas filtru
- Kreisā puse: masīvs H1 (Inter Tight 900w) + kategoriju filtri
- Labā puse: featured listing kartīte vai lifestyle foto
- Meklēšanas elements hero apakšā (inline search bar)

**Colors:**
```
--bg:            #F8F8F8   /* Galvenais fons — gandrīz balta */
--surface:       #FFFFFF   /* Kartīšu fons */
--text:          #222222   /* Primārais teksts */
--text-muted:    #666666   /* Sekundārais teksts */
--border:        #EDEDED   /* Robeža */

/* Multi-Accent sistēma — kategoriju krāsas */
--cat-orange:    #FA5D29   /* Ēdiens · Restorāni */
--cat-blue:      #49B3FC   /* Pludmale · Aktīvā atpūta */
--cat-green:     #AAEEC4   /* Daba · Parki */
--cat-purple:    #502BD8   /* Māksla · Kultūra */
--cat-yellow:    #FFF083   /* Pasākumi · Izklaides */

/* Primārā CTA (dark) */
--cta:           #222222
--cta-text:      #FFFFFF
```

**Typography:**
```
/* Heading: Inter Tight Variable — SVARĪGI: nevis Inter, bet Inter Tight */
Heading:   Inter Tight, 700–900, letter-spacing: -0.03em
Subhead:   Inter Tight, 500–600, letter-spacing: -0.01em
Body:      Inter Tight, 400, line-height: 1.6
Labels:    Inter Tight, 600, UPPERCASE, letter-spacing: 0.08em
```

```html
<!-- Google Fonts import -->
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

**Marquee teksts — signature efekts:**
```html
<div class="marquee-wrap" aria-hidden="true">
  <div class="marquee-track">
    <span>LOCAL GUIDES · HIDDEN GEMS · AUTHENTIC EXPERIENCES · CURATED BY LOCALS ·&nbsp;</span>
    <span>LOCAL GUIDES · HIDDEN GEMS · AUTHENTIC EXPERIENCES · CURATED BY LOCALS ·&nbsp;</span>
  </div>
</div>
```
```css
.marquee-wrap { overflow: hidden; white-space: nowrap; border-top: 1px solid #EDEDED; border-bottom: 1px solid #EDEDED; padding: 12px 0; }
.marquee-track { display: inline-block; animation: marquee 28s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-track span { font-family: 'Inter Tight', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #AEAEB2; }

@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }
```

**Category Tag komponente:**
```html
<!-- Pill tag ar kategorijas krāsu -->
<span class="cat-tag" style="--cat: #FA5D29">Ēdiens</span>
<span class="cat-tag" style="--cat: #49B3FC">Dabas</span>
```
```css
.cat-tag {
  display: inline-block;
  font-family: 'Inter Tight', sans-serif;
  font-size: 11px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  background: var(--cat);
  color: #222;
  border-radius: 100px;
  padding: 4px 12px;
}
```

**Listing Card komponente:**
```html
<article class="listing-card">
  <div class="listing-img">
    <img src="..." alt="...">
    <span class="cat-tag" style="--cat: #FA5D29">Restorāns</span>
  </div>
  <div class="listing-body">
    <h3 class="listing-title">Joe's BBQ & Blues</h3>
    <p class="listing-meta">Nashville, TN · $$</p>
    <p class="listing-desc">Autentisks apkūpināts BBQ kopš 1987. gada...</p>
  </div>
</article>
```
```css
.listing-card { background: #fff; border-radius: 14px; overflow: hidden; border: 0.5px solid #EDEDED; transition: transform 0.25s ease, box-shadow 0.25s ease; }
.listing-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
.listing-img { position: relative; aspect-ratio: 4/3; overflow: hidden; }
.listing-img img { width: 100%; height: 100%; object-fit: cover; transition: scale 0.5s ease; }
.listing-card:hover .listing-img img { scale: 1.04; }
.listing-img .cat-tag { position: absolute; top: 12px; left: 12px; }
.listing-title { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; color: #222; margin: 14px 16px 4px; }
.listing-meta { font-size: 12px; font-weight: 600; color: #888; letter-spacing: 0.06em; text-transform: uppercase; margin: 0 16px; }
.listing-desc { font-size: 13.5px; color: #666; line-height: 1.5; margin: 8px 16px 16px; }
```

**Animations:**
- Kartītes: `translateY(-4px)` + shadow uz hover (250ms ease)
- Attēls hover: `scale(1.04)` (500ms ease)
- Filter tabs: background color swap (200ms ease)
- Marquee: 28s linear infinite
- Scroll reveal: fade + translateY(12px), 380ms ease

**UI Characteristics:**
- Nav poga: melnā pill + search ikona + "Sign in" teksts
- Kategoriju filtri: pill tabs ar krāsainiem hover
- Cards: subtle border (0.5px), bez shadow static, shadow uz hover
- CTA poga: #222 filled pill — nav colored (kontrasts pret krāsainajiem tagiem)
- Budget indikatores: $, $$, $$$ simboli (mono font)
- Avatar grid: apaļas foto ar status ring kategorijas krāsā

**PDF Proposal vērtība:**
Šis dizains labi ilustrē "This website was built with..." koncepciju klienta piedāvājumā:
- Rāda vizuāli kāda stila filozofija tika izvēlēta
- Multi-accent sistēma komunicē platformas dziļumu
- Konkrēti hex kodi pie katras kategorijas → klienta var redzēt savu zīmola krāsu sistēmu

**Notes:**
- Inter Tight (nevis Inter) ir svarīgs — kompaktāks, lielāks h/x ratio
- Multi-accent sistēma NEDARBOJAS luksusa vai premium stilā — tikai direktorijas/platformas
- Marquee elements: aizliegts CONVERSION stilā (novērš CTA uzmanību)
- Lieto kopā ar `directory_platform` layout (skatīt: layouts/directory_platform.md)
