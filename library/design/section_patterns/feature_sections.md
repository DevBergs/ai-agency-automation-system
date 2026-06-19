# Feature Sections — Funkcionalitātes sekciju varianti

Katra pattern ir neatkarīgs features/benefits sekcijas variants. Stils nosaka izskata — šie nosaka STRUKTŪRU.

---

## F1: 3-Column Icon Grid
**Izmantošana:** SaaS features, service benefits — vienkārša, skaidra
**Atslēgvārdi:** scannable, symmetric, informative

```
┌─────────────────────────────────────────┐
│                                         │
│   Section Headline (centered)           │
│   Optional subline                      │
│                                         │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │  Icon   │ │  Icon   │ │  Icon   │  │
│  │ Heading │ │ Heading │ │ Heading │  │
│  │  Text   │ │  Text   │ │  Text   │  │
│  └─────────┘ └─────────┘ └─────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="features features--grid3">
  <div class="features__header">
    <h2>...</h2>
    <p>...</p>
  </div>
  <div class="features__grid">
    <div class="feature-card" data-variant="icon-grid">
      <span class="feature-card__icon">...</span>
      <h3 class="feature-card__title">...</h3>
      <p class="feature-card__text">...</p>
    </div>
    <!-- × 3 vai 6 -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.features--grid3 {
  padding: 5rem 0;
}
.features--grid3 .features__header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 3rem;
}
.features--grid3 .features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
@media (max-width: 768px) {
  .features--grid3 .features__grid {
    grid-template-columns: 1fr;
  }
}
```

---

## F2: Alternating Split — Feature Showcase
**Izmantošana:** Product pages, premium software — dziļāka iepazīšana
**Atslēgvārdi:** detailed, visual-rich, storytelling

```
┌──────────────────┬──────────────────────┐
│  Heading         │    [Screenshot]      │
│  Description     │    vai Visual        │
│  • bullet        │                      │
│  [CTA link]      │                      │
└──────────────────┴──────────────────────┘
┌──────────────────┬──────────────────────┐
│    [Screenshot]  │  Heading             │
│    vai Visual    │  Description         │
│                  │  • bullet            │
│                  │  [CTA link]          │
└──────────────────┴──────────────────────┘
```

**HTML struktūra:**
```html
<section class="features features--alternating">
  <div class="feature-row feature-row--text-left">
    <div class="feature-row__text">
      <h2>...</h2><p>...</p><a>...</a>
    </div>
    <div class="feature-row__visual"><img src="..."></div>
  </div>
  <div class="feature-row feature-row--text-right">
    <div class="feature-row__visual"><img src="..."></div>
    <div class="feature-row__text">
      <h2>...</h2><p>...</p><a>...</a>
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.features--alternating .feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 4rem;
  padding: 4rem 0;
}
.features--alternating .feature-row__text {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.features--alternating .feature-row__visual {
  overflow: hidden;
}
.features--alternating .feature-row__visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 768px) {
  .features--alternating .feature-row {
    grid-template-columns: 1fr;
  }
  .features--alternating .feature-row--text-right .feature-row__visual {
    order: -1;
  }
}
```

---

## F3: Large Visual + Feature List (Sticky)
**Izmantošana:** Complex products, SaaS dashboards — viena liela demo + saraksts
**Atslēgvārdi:** product-demo, immersive, scrollytelling

```
┌────────────────────┬────────────────────┐
│                    │  ○ Feature 1        │
│  [LARGE PRODUCT    │  ● Feature 2 ←active│
│   SCREENSHOT       │  ○ Feature 3        │
│   changes on       │  ○ Feature 4        │
│   scroll]          │                    │
│                    │  Heading            │
│  (sticky left)     │  Description text  │
│                    │                    │
└────────────────────┴────────────────────┘
```

**HTML struktūra:**
```html
<section class="features features--sticky-visual">
  <div class="features__visual-pane">
    <img class="features__visual-img" src="..." data-step="1">
  </div>
  <div class="features__steps">
    <div class="feature-step" data-step="1">
      <h3>...</h3><p>...</p>
    </div>
    <!-- × N steps -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.features--sticky-visual {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}
.features--sticky-visual .features__visual-pane {
  position: sticky;
  top: 5rem;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.features--sticky-visual .features__visual-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.features--sticky-visual .features__steps {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  padding: 4rem 0;
}
@media (max-width: 768px) {
  .features--sticky-visual {
    grid-template-columns: 1fr;
  }
  .features--sticky-visual .features__visual-pane {
    position: relative;
    top: auto;
  }
}
```

---

## F4: Horizontal Scroll Carousel
**Izmantošana:** Many features, mobile-first, playful brands
**Atslēgvārdi:** explorable, lightweight, mobile-friendly

```
┌─────────────────────────────────────────┐
│  Section Heading                        │
│                              ──── →     │
│  ┌────────┐ ┌────────┐ ┌────────┐ ···  │
│  │ Card 1 │ │ Card 2 │ │ Card 3 │      │
│  │        │ │        │ │        │      │
│  └────────┘ └────────┘ └────────┘      │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="features features--carousel">
  <div class="features__header">
    <h2>...</h2>
  </div>
  <div class="features__track">
    <div class="feature-card" data-variant="carousel">
      <div class="feature-card__icon">...</div>
      <h3>...</h3>
      <p>...</p>
    </div>
    <!-- × N cards, horizontal scroll -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.features--carousel .features__track {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 1rem;
}
.features--carousel .features__track::-webkit-scrollbar {
  display: none;
}
.features--carousel .feature-card {
  flex: 0 0 280px;
  scroll-snap-align: start;
}
```

---

## F5: Bento Grid
**Izmantošana:** Modern SaaS, tech startups — vizuāli bagāts, netradicionāls
**Atslēgvārdi:** modern, asymmetric, visual-first

```
┌──────────────────────┬──────────────────┐
│  Large card          │  Small card      │
│  (spanning 2 rows)   ├──────────────────┤
│                      │  Small card      │
├──────────┬───────────┴──────────────────┤
│  Medium  │  Medium card                  │
│  card    │                              │
└──────────┴──────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="features features--bento">
  <div class="bento-grid">
    <div class="bento-card bento-card--large">
      <h3>...</h3><p>...</p><img src="...">
    </div>
    <div class="bento-card bento-card--small">
      <span class="bento-card__icon">...</span>
      <h3>...</h3>
    </div>
    <div class="bento-card bento-card--medium">...</div>
    <!-- etc -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.features--bento .bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(200px, auto);
  gap: 1rem;
}
.bento-card--large {
  grid-column: span 2;
  grid-row: span 2;
}
.bento-card--medium {
  grid-column: span 1;
  grid-row: span 1;
}
.bento-card--small {
  grid-column: span 1;
  grid-row: span 1;
}
@media (max-width: 768px) {
  .features--bento .bento-grid {
    grid-template-columns: 1fr;
  }
  .bento-card--large,
  .bento-card--medium,
  .bento-card--small {
    grid-column: span 1;
    grid-row: span 1;
  }
}
```

---

## F7: Dual-Tone Contrast Split
**Izmantošana:** Premium produktu prezentācija — katrs produkts/sekcija ir puse gaisma, puse tumsa
**Atslēgvārdi:** high-contrast, product-forward, editorial, premium-sport
**Source:** cannondale.com

```
┌──────────────────────┬──────────────────────┐
│  [LIGHT BG]          │  [DARK BG]           │
│                      │                      │
│  Product Name        │  [PRODUCT PHOTO      │
│  (large, bold)       │   object-fit: cover  │
│                      │   edge-to-edge]      │
│  Brief description   │                      │
│  1–2 sentences       │                      │
│                      │                      │
│  [CTA Button]        │                      │
│                      │                      │
└──────────────────────┴──────────────────────┘
   text side               photo side
   padding: 3–5rem         no padding, full-bleed
```

**Galvenā ideja:** Katrai pusei savs fons — nav kopēja sekcijas fona. Gaismas puse = teksts, tumšā puse = produkta foto. Var mainīt: `--light-left` vai `--dark-left` modifikators. Bieži stacked vertikāli — viens produkts pēc otra.

**HTML struktūra:**
```html
<section class="feature-split feature-split--light-left">
  <div class="feature-split__text">
    <h2 class="feature-split__name">SuperSix EVO</h2>
    <p class="feature-split__desc">A full-gas road race bike engineered to go faster everywhere.</p>
    <a class="btn btn--dark feature-split__cta">See the Bike</a>
  </div>
  <div class="feature-split__media">
    <img src="..." alt="SuperSix EVO" class="feature-split__img">
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.feature-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 60vh;
}

/* Light text side + dark photo side */
.feature-split--light-left .feature-split__text {
  background: #FFFFFF;
  color: #0D1B2A;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem 5rem;
}
.feature-split--light-left .feature-split__media {
  background: #0D1B2A;
  overflow: hidden;
}

/* Reversed: dark text side + light photo side */
.feature-split--dark-left .feature-split__text {
  background: #0D1B2A;
  color: #FFFFFF;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem 5rem;
  order: -1;
}
.feature-split--dark-left .feature-split__media {
  background: #F5F5F5;
  overflow: hidden;
}

.feature-split__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.feature-split__name {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.05;
  margin-bottom: 1rem;
}
.feature-split__desc {
  font-size: 1rem;
  opacity: 0.75;
  max-width: 36ch;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .feature-split {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .feature-split__media {
    min-height: 50vw;
    order: -1; /* foto virs teksta mobilajā */
  }
  .feature-split--light-left .feature-split__text,
  .feature-split--dark-left .feature-split__text {
    padding: 2.5rem 1.5rem;
    order: 1;
  }
}
```

---

## F8: Names Portrait Rows — Editorial Roster
**Izmantošana:** Fotografi, dizaineri, sporta akadēmijas — komandas vai projektu saraksts ar portretiem
**Atslēgvārdi:** editorial, roster, bold-type, photography, sport, portfolio
**Source:** Zwinkle photography portfolio 2024

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  A L B E R T                              [○]  01      │
│  ─────────────────────────────────────────────────────  │
│  R I C H A R D                            [○]  02      │
│  ─────────────────────────────────────────────────────  │
│  S O L O M O N                            [○]  03      │
│  ─────────────────────────────────────────────────────  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="names-roster">
  <div class="names-roster__inner">
    <div class="names-roster__row">
      <span class="names-roster__num" aria-hidden="true">01</span>
      <h3 class="names-roster__name">ALBERT</h3>
      <div class="names-roster__portrait-wrap">
        <img class="names-roster__portrait" src="images/albert.jpg" alt="Albert" width="88" height="88" loading="lazy">
      </div>
    </div>
    <div class="names-roster__divider" aria-hidden="true"></div>

    <div class="names-roster__row">
      <span class="names-roster__num" aria-hidden="true">02</span>
      <h3 class="names-roster__name">RICHARD</h3>
      <div class="names-roster__portrait-wrap">
        <img class="names-roster__portrait" src="images/richard.jpg" alt="Richard" width="88" height="88" loading="lazy">
      </div>
    </div>
    <div class="names-roster__divider" aria-hidden="true"></div>

    <div class="names-roster__row">
      <span class="names-roster__num" aria-hidden="true">03</span>
      <h3 class="names-roster__name">SOLOMON</h3>
      <div class="names-roster__portrait-wrap">
        <img class="names-roster__portrait" src="images/solomon.jpg" alt="Solomon" width="88" height="88" loading="lazy">
      </div>
    </div>
    <div class="names-roster__divider" aria-hidden="true"></div>
  </div>
</section>
```

**CSS (kopēt verbatim):**
```css
.names-roster {
  padding: clamp(48px, 8vw, 96px) clamp(24px, 5vw, 64px);
  background: #EEECEA; /* editorial_photo warm gray — vai pārdefinēt stilam */
  overflow: hidden;
}
.names-roster__inner {
  max-width: 1000px;
  margin: 0 auto;
}

/* Viena rinda */
.names-roster__row {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 24px);
  padding: clamp(8px, 1.5vw, 16px) 0;
  position: relative;
  cursor: default;
}

/* Numurs */
.names-roster__num {
  font-family: 'Inter', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  letter-spacing: 0.14em;
  opacity: 0.3;
  flex-shrink: 0;
  align-self: flex-start;
  padding-top: 0.7em;
  min-width: 24px;
}

/* Vārds — primārais vizuāls */
.names-roster__name {
  font-family: 'Anton', 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(8vw, 11vw, 13vw);
  line-height: 0.9;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: #0D0D0A;
  margin: 0;
  flex: 1;
  /* Hover: vārds pabīdās pa kreisi, portretiņš parādās */
  transition: letter-spacing 0.4s ease, opacity 0.3s;
}
.names-roster__row:hover .names-roster__name {
  letter-spacing: 0.03em;
  opacity: 0.7;
}

/* Circular portretiņš — labajā galā */
.names-roster__portrait-wrap {
  flex-shrink: 0;
  width: clamp(60px, 7vw, 100px);
  height: clamp(60px, 7vw, 100px);
  border-radius: 50%;
  overflow: hidden;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.names-roster__row:hover .names-roster__portrait-wrap {
  opacity: 1;
  transform: scale(1);
}
.names-roster__portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Dalītāja līnija */
.names-roster__divider {
  height: 1px;
  background: currentColor;
  opacity: 0.12;
  margin: 0;
}

/* Scroll reveal — katrai rindai */
.names-roster__row {
  opacity: 0;
  transform: translateX(-24px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.names-roster__row.is-visible {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 640px) {
  .names-roster__portrait-wrap {
    opacity: 1; /* mobilajā vienmēr redzams */
    transform: scale(1);
    width: 44px;
    height: 44px;
  }
}
```

**JS — scroll reveal stagger:**
```javascript
const rows = document.querySelectorAll('.names-roster__row');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const i = [...rows].indexOf(e.target);
      setTimeout(() => e.target.classList.add('is-visible'), i * 100);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
rows.forEach(r => io.observe(r));
```

**Varianti:**
- **Foto vienmēr redzams** (nav hover reveal) → noņem `opacity: 0` / `.row:hover` → piemērots mobilajam first
- **Uz tumša fona** → `background: #0F0F0D`, `color: #F0EEE8`, portretiņi ar `filter: grayscale(0.3)` (Dark Cinematic)
- **B&W** → portretiņiem `filter: grayscale(1)` (mono_strict.md sistēma)

**Kad izmantot:**
- Treneris/fotograf roster — 3–6 cilvēki
- Sporta akadēmija (komanda, instruktori)
- Radošā studija (dizaineri, fotogrāfi)
- Kad vārds/identitāte IR produkts — ne logo, ne ikona

---

## F6: Stats / Numbers Bar
**Izmantošana:** Social proof via numbers — ātra uzticamības veidošana
**Atslēgvārdi:** proof, confident, scannable

```
┌─────────────────────────────────────────┐
│                                         │
│    500+          98%           4.9★     │
│  Klienti    Apmierinātība     Rating    │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="stats">
  <div class="stats__grid">
    <div class="stat-item">
      <span class="stat-item__number" data-count="500">0</span>
      <span class="stat-item__suffix">+</span>
      <p class="stat-item__label">...</p>
    </div>
    <!-- × 3–4 stats -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.stats .stats__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  text-align: center;
  padding: 4rem 0;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
```
