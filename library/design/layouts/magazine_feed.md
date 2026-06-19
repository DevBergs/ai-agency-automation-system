# Layout: Magazine Feed

**Apraksts:** Redakcionāla satura plūsma — fullbleed hero + kurēts masonry tipa feed. Saturs ir produkts, nevis mārketings. Lietotājs scrollo cauri dažādu tipu ierakstu plūsmai: stāstiem, galerijām, citātiem, lokālu ekspertu ieteikumiem.
**Stilu saderība:** dark_magazine · luxury_editorial (V2 editorial)
**Izmantošana:** Travel Magazines · Cultural Journals · Editorial Media · Content Platforms · Local Guides · Photography Portfolios

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
0.  AUDIO GATE (fullscreen experience-start, pirms visa — ar/bez audio izvēle)
1.  NAV (fixed, z-index 10)
2.  HERO (fullbleed 100vh, vintage kolāža fons, logo centrā slow-emerge)
3.  FEED INTRO (īss konteksta teksts — kas ir šis feed?)
4.  CONTENT FEED (masonry/variable 12-col grid, type-tagged items)
5.  FOOTER
[OVERLAY] ARTICLE READER (fullscreen overlay, atveras uz feed item klikšķa)
```

---

## Sekciju detaļas

### 0. AUDIO GATE — Experience Start Screen
```
Fullscreen overlay, z-index max — lietotājs NEVAR izlaist.
Fons: tā pati hero kolāža (nav atsevišķs ekrāns — kolāža ir cauri redzama)

Centrā:
  [ "This experience is best with sound"  ]
  [ [  BEGIN WITH AUDIO  ]  [ WITHOUT AUDIO ]  ]

Pēc izvēles: gate fade-out (opacity 1→0, 400ms), galvenais saturs fade-in.
JS: saglabā audio izvēli sessionStorage — ne localStorage (reset nākamajā reizē).
```

### 1. NAV — Fixed Transparent
```
Desktop (≥650px):
  [ Logo/Wordmark       |  Saites: About · Cities · Contributors  |  Subscribe ]
  position: fixed; z-index: 10; background transparent vai ar backdrop-blur uz scroll

Mobile (<650px):
  [ Logo  |  ☰ ]
  Burger atvēr fullscreen overlay ar nav saitēm
```

### 2. HERO — Vintage Poster Collage + Logo Emerge
```
Desktop + Mobile: 100vw × 100vh

  [ KOLĀŽA: blīvi vintage plakāti, pilns fons                          ]
  [ (Hatch Show Print stils — dzeltens, sarkans, krēms, melns)         ]
  [ Overlay: rgba(0,0,0,0.4–0.6) virs kolāžas                         ]
  [                                                                     ]
  [             [W] WANDERLUST                                          ]
  [           THE SOUTH                                                 ]
  [             By locals                                               ]
  [   ← logo + virsraksts centrā, slow-emerge animācija               ]
  [___________________________________________________________________]

Logo animācija: scale(0.85)→scale(1) + opacity:0→1, 1200ms ease-out
  — sākas uzreiz pēc audio gate aizvēršanas
  — zīmols "parādās" no kolāžas fona

Mobile: H1 font samazinās ~30%, logo pozīcija centrā saglabājas
```

### 3. FEED INTRO
```
Kompakts ievada teksts — 1–2 teikumi par to, kas ir šis feed/žurnāls.
Platums: max 640px, centrēts vai left-aligned.
Font: body, regulārs svars — nav liels virsraksts.
Padding: 48px augšā + apakšā.
```

### 4. CONTENT FEED — Variable 12-Column Masonry Grid
```
12-kolonnu grid (ne fiksētu vienādu karšu sistēma!)

Satura tipi (data-type atribūts):
┌──────────────────────────────────────────────────────────────────┐
│  gallery     │ 8–12 cols │ Fullbleed foto, negatīvs margin top   │
│  artifact    │ 4–6 cols  │ Teksta kartīte: virsraksts + kopsav.  │
│  testimonial │ 6 cols    │ Liels citāts + autors                 │
│  local       │ 6 cols    │ Ekspertu profils + ieteikums          │
│  stamp       │ abs.pos.  │ Dekoratīvs elements (desktop only)   │
└──────────────────────────────────────────────────────────────────┘

Negatīvie margins:
  - gallery items: margin-top: -50% → nākamais elements pārklāj iepriekšējo
  - Rada layered, ne grid "rūtiņu" efektu

Type diversity noteikums:
  - Ne vairāk 2 vienāda tipa ieraksti pēc kārtas
  - Ieteicamā secība: gallery → artifact → testimonial → local → gallery...

Desktop: 12-col, variable spans
Tablet: 4-col, samazināti spans
Mobile: 2-col, negatīvie margins izslēgti, gallery = full-width
```

**HTML struktūra:**
```html
<div class="feed-grid">
  <article class="feed-item" data-type="gallery">
    <img src="..." alt="...">
    <div class="feed-item__caption">
      <span class="feed-item__label">Gallery</span>
      <h2>Virsraksts</h2>
    </div>
  </article>

  <article class="feed-item" data-type="artifact">
    <span class="feed-item__label">Artifact</span>
    <h3>Raksta nosaukums</h3>
    <p>Kopsavilkums 2–3 rindkopas...</p>
    <a class="feed-item__link" href="...">Lasīt vairāk →</a>
  </article>

  <article class="feed-item" data-type="testimonial">
    <blockquote class="feed-item__quote">"Citāts..."</blockquote>
    <cite class="feed-item__author">— Vārds, Uzvārds</cite>
  </article>

  <article class="feed-item" data-type="local">
    <img class="feed-item__avatar" src="..." alt="...">
    <h4>Vietējā eksperta vārds</h4>
    <p>Ieteikums vai komentārs...</p>
  </article>

  <!-- Dekoratīvs stamp elements (desktop only) -->
  <div class="feed-stamp" aria-hidden="true">★ 2025</div>
</div>
```

**CSS bāze:**
```css
.feed-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  padding: 0 var(--wrap-padding);
  position: relative;
}

.feed-item[data-type="gallery"]     { grid-column: span 8; margin-top: -50%; }
.feed-item[data-type="artifact"]    { grid-column: span 4; }
.feed-item[data-type="testimonial"] { grid-column: span 6; }
.feed-item[data-type="local"]       { grid-column: span 6; }

.feed-stamp {
  position: absolute;
  /* pozicija pēc dizainera ieskata */
}

@media (max-width: 1024px) {
  .feed-grid { grid-template-columns: repeat(4, 1fr); }
  .feed-item[data-type="gallery"]     { grid-column: span 4; margin-top: 0; }
  .feed-item[data-type="artifact"]    { grid-column: span 2; }
  .feed-item[data-type="testimonial"] { grid-column: span 4; }
  .feed-item[data-type="local"]       { grid-column: span 2; }
}

@media (max-width: 640px) {
  .feed-grid { grid-template-columns: repeat(2, 1fr); }
  .feed-item[data-type="gallery"]     { grid-column: span 2; margin-top: 0; }
  .feed-item[data-type="artifact"]    { grid-column: span 2; }
  .feed-item[data-type="testimonial"] { grid-column: span 2; }
  .feed-item[data-type="local"]       { grid-column: span 1; }
  .feed-stamp { display: none; }
}
```

---

### [OVERLAY] ARTICLE READER — Editorial Full-Width Modal
```
Aktivizējas: klikšķis uz feed artifact/local/testimonial itema
Veids: fullscreen overlay (position: fixed, inset: 0, z-index: 100)
Aizvēršana: × poga augšējā stūrī

Desktop layout (2 kolonnas):
┌─────────────────────────────────────────────────────────────────┐
│  [🎥 video]  [⧉ expand]               VĀRDS UZVĀRDS        [×] │
│  ─────────────────────────────────────────────────────────────  │
│  AMATS / ORGANIZĀCIJA                                           │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  ┌─────────────┐  ┌──────────────────────────────────────────┐ │
│  │  Portrait   │  │ [Drop cap] Raksta teksts sākas ar lielu  │ │
│  │  foto B&W   │  │ pirmo burtu. Multi-column 2 cols...      │ │
│  │             │  │                                          │ │
│  │  ──────────  │  │ Turpinājums teksta kolonnās             │ │
│  │  ▶ ───── 01:01│  │                                          │ │
│  └─────────────┘  └──────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘

Mobile: stack vertikāli — foto augšā, teksts viena kolonna apakšā
```

**Drop Cap CSS:**
```css
.article-body p:first-of-type::first-letter {
  font-size: 4em;
  float: left;
  line-height: 0.8;
  margin: 0.05em 0.1em 0 0;
  font-family: var(--font-display);
  font-weight: 600;
}
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S0 | `experience_gate` | — (audio gate, unikāls šim layoutam — OBLIGĀTS) |
| S1 | `hero` | H7 (vintage collage, logo slow-emerge) |
| S2 | `feed_intro` | — (1–2 teikumi, max 640px, nav heading) |
| S3 | `content_feed` | F5 (masonry, type-tagged: gallery/artifact/testimonial/local) |

**Noteikums S0:** audio gate ir experience obligāts elements. Bez tā layout zaudē savu identitāti.
**Noteikums S3:** type diversity — ne vairāk 2 vienāda tipa ieraksti pēc kārtas.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 0 | Audio Gate | Nav — unikāls šim layoutam |
| 2 | Hero | H7 (vintage collage, logo emerge) |
| 4 | Feed | F5 (masonry) ar type-tagging paplašinājumu |
| OVL | Article Reader | Nav — unikāls šim layoutam |
| 5 | Footer | — |

---

## Atšķirības no citiem layoutiem

| | editorial_story | directory_platform | magazine_feed |
|--|--|--|--|
| Galvenais elements | Fotogrāfija + stāsts | Search + filter | Type-mixed feed |
| Konversija | Contact | Submit listing | Subscribe / Read more |
| Saturs | Lineārs naratīvs | User-generated listings | Kurēts redakcionāls |
| Hero | Fullbleed + CTA | Search bar | Fullbleed, nav CTA |
| Grid | Nav | Category strips | 12-col variable spans |

---

## Struktūras noteikumi

1. **Feed is the product** — nav "par mums" sekcijas, nav "kāpēc mēs" — saturs runā pats
2. **Type diversity** — ne vairāk 2 vienāda tipa ieraksti pēc kārtas
3. **Negatīvie margins** — tikai gallery tipam, ne citiem
4. **Stamp elements** — tikai dekoratīvi, nav interaktīvi, nav mobile
5. **Nav CTA hero** — konversija notiek caur satura kontekstu (subscribe header, article links)
6. **Nav pagination** — infinite scroll vai "Load more" poga apakšā

---

## Mobilā adaptācija

- Hero: 100vh saglabājas, H1 = 3rem, gradient stiprāks
- Feed: 2 kolonnas, negatīvie margins = 0, gallery = full-width (2 cols)
- Stamp elementi: display: none
- Nav: hamburger, fullscreen overlay
- Feed intro: padding samazināts līdz 32px
