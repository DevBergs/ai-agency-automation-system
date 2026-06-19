# Layout: Scroll Storytelling

**Apraksts:** Produkts vai zīmols "atklājas" caur scroll — katrs viewport moments ir jauna vizuālā sajūta. Nav klasiskas lapas struktūras ar sekcijām — tā ir viena nepārtraukta naratīva pieredze.
**Izmantot ar:** bold_wellness · dark_magazine · luxury_editorial
**Tipiskā industrijā:** Supplements · Premium Products · Luxury Brands · Concept Sites · Awards

---

## Sekciju secība

```
0. PRELOADER          ← obligāts šim layoutam (brand moment pirms satura)
1. FIXED NAV          ← minimal, overlay uz saturu, z-index virsū
2. HERO               ← fullbleed, h-[160vh], parallax scroll teksts
3. STICKY EXPAND      ← sticky h-[220vh+], produkts scale(0.08→1) uz scroll
4. BENEFITS/PILLARS   ← 3-4 faktori, grid vai list, blur-fade-up entry
5. PRODUCT DETAIL     ← close-up, ingredients/formula, 2-col
6. SOCIAL PROOF       ← reviews vai metrics, subtle entry
7. CTA SECTION        ← fullbleed, accent bg, bold headline + purchase
8. FOOTER             ← minimal
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S0 | `preloader` | preloader_patterns.md — OBLIGĀTS (brand moment) |
| S1 | `hero` | H3 (parallax scroll, sticky, 160vh) |
| S2 | `showcase` | — (sticky-expand: produkts scale 0.08→1 uz scroll) |
| S3 | `benefits` | F1 / SR2 (blur-fade-up stagger, 3–4 faktori) |
| S4 | `detail` | F2 (2-col: close-up + info/formula) |
| S5 | `proof` | ST1 / T1 (metrics vai reviews, subtle) |
| S6 | `conversion` | C5 (fullbleed accent bg, bold headline) |

**OBLIGĀTI:** S0 (preloader) + S2 (sticky expand) — tie ir šī layout unikālie elementi.
**S2 noteikums:** `height: min 220vh` — scroll ceļam jābūt pietiekami garam.

---

## 0. Preloader

```html
<div id="preloader" class="preloader">
  <div class="preloader__progress">
    <div class="preloader__fill" id="preloaderFill"></div>
  </div>
  <div class="preloader__digits" id="preloaderDigits">
    <!-- Digit slots ģenerē JS -->
  </div>
  <div class="preloader__logo" id="preloaderLogo">
    <!-- Logo elementi secīgi parādās -->
  </div>
</div>
```

```css
.preloader {
  position: fixed;
  inset: 0;
  background: var(--color-bg);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity 600ms ease, visibility 600ms ease;
}
.preloader.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
```

→ Pilns preloader kods: `motion_patterns/preloader_patterns.md`

---

## 1. Fixed Nav

```html
<nav class="nav" role="navigation">
  <a href="/" class="nav__logo">BRAND</a>
  <ul class="nav__links">
    <li><a href="#product">Product</a></li>
    <li><a href="#science">Science</a></li>
  </ul>
  <a href="#buy" class="btn btn--accent">Buy Now</a>
</nav>
```

```css
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  /* Transparent, kļūst solid uz scroll */
  transition: background 300ms ease, backdrop-filter 300ms ease;
}
.nav.is-scrolled {
  background: rgba(14, 15, 17, 0.85);
  backdrop-filter: blur(12px);
}
```

---

## 2. Hero — Parallax Scroll

```html
<section class="hero" style="height: 160vh;">
  <div class="hero__sticky">
    <div class="hero__bg">
      <!-- Produkta vai lifestyle attēls -->
      <img src="hero.jpg" alt="" class="hero__img">
    </div>
    <div class="hero__content">
      <h1 class="hero__title">BOLD HEADLINE</h1>
      <p class="hero__sub">Short powerful tagline</p>
    </div>
  </div>
</section>
```

```css
.hero {
  position: relative;
}
.hero__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}
.hero__bg {
  position: absolute;
  inset: 0;
}
.hero__img {
  width: 100%;
  height: 115%; /* Extra height for parallax */
  object-fit: cover;
  object-position: center;
  will-change: transform;
}
.hero__content {
  position: relative;
  z-index: 2;
  /* Centrēts vai kreisajā pusē */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  text-align: center;
  padding: 0 20px;
}
```

```js
// Parallax: hero teksts scrollo lēnāk
const heroImg = document.querySelector('.hero__img');
const heroText = document.querySelector('.hero__content');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroImg) heroImg.style.transform = `translateY(${y * 0.3}px)`;
  if (heroText) heroText.style.transform = `translateY(${y * 0.15}px)`;
}, { passive: true });
```

---

## 3. Sticky Expand — Scroll-Scale Zoom

Produkta kaste/attēls sāk mazu (scale ~0.08) un paplašinās uz pilnekrānu kamēr lietotājs scrollo.

```html
<section class="sticky-expand" style="height: 220vh;" id="product">
  <div class="sticky-expand__container">
    <div class="sticky-expand__inner" id="expandInner">
      <img src="product.png" alt="Product" class="sticky-expand__img">
      <div class="sticky-expand__text" id="expandText">
        <h2>PRODUCT NAME</h2>
        <p>Short benefit description</p>
      </div>
    </div>
  </div>
</section>
```

```css
.sticky-expand {
  position: relative;
}
.sticky-expand__container {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.sticky-expand__inner {
  /* JS kontrolē scale */
  will-change: transform;
  transform-origin: center center;
}
```

```js
function initStickyExpand(sectionSelector, innerSelector) {
  const section = document.querySelector(sectionSelector);
  const inner   = document.querySelector(innerSelector);
  if (!section || !inner) return;

  function update() {
    const rect     = section.getBoundingClientRect();
    const total    = section.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.min(Math.max(scrolled / total, 0), 1);

    // Scale no 0.08 → 1
    const scale = 0.08 + (1 - 0.08) * progress;
    inner.style.transform = `scale(${scale.toFixed(4)})`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// initStickyExpand('#product', '#expandInner');
```

---

## 4. Benefits / Pillars — Blur-Fade-Up

```html
<section class="benefits">
  <div class="benefits__grid">
    <div class="benefit blur-fade-up">
      <span class="benefit__number">01</span>
      <h3 class="benefit__title">Focus</h3>
      <p class="benefit__desc">Sharp, clear mental performance.</p>
    </div>
    <!-- × 3-4 -->
  </div>
</section>
```

```css
.blur-fade-up {
  opacity: 0;
  filter: blur(4px);
  transform: translateY(30px);
  transition:
    opacity    0.7s var(--easing-power),
    filter     0.7s var(--easing-power),
    transform  0.7s var(--easing-power);
}
.blur-fade-up.is-visible {
  opacity: 1;
  filter: blur(0px);
  transform: translateY(0px);
}
/* Stagger */
.blur-fade-up:nth-child(2) { transition-delay: 120ms; }
.blur-fade-up:nth-child(3) { transition-delay: 240ms; }
.blur-fade-up:nth-child(4) { transition-delay: 360ms; }
```

```js
function initBlurFadeUp(selector) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll(selector).forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// initBlurFadeUp('.blur-fade-up');
```

---

## 5. Product Detail — 2-col

```html
<section class="product-detail">
  <div class="product-detail__visual">
    <img src="product-close.jpg" alt="">
  </div>
  <div class="product-detail__info">
    <h2>What's Inside</h2>
    <dl class="ingredient-list">
      <div class="ingredient">
        <dt>Lion's Mane</dt>
        <dd>500mg — Cognitive support</dd>
      </div>
      <!-- more ingredients -->
    </dl>
  </div>
</section>
```

```css
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  padding: 120px 80px;
}
@media (max-width: 768px) {
  .product-detail { grid-template-columns: 1fr; gap: 40px; padding: 80px 20px; }
}
.ingredient-list { list-style: none; padding: 0; margin: 0; }
.ingredient {
  display: flex;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}
```

---

## 6. Social Proof

```html
<section class="social-proof">
  <div class="metrics">
    <div class="metric blur-fade-up">
      <span class="metric__num" data-count="50000">0</span>
      <span class="metric__label">Customers</span>
    </div>
    <div class="metric blur-fade-up">
      <span class="metric__num" data-count="4.9">0</span>
      <span class="metric__label">Avg Rating</span>
    </div>
  </div>
</section>
```

---

## 7. CTA Section

```html
<section class="cta-section">
  <h2 class="cta-section__title">Ready to Perform?</h2>
  <a href="/buy" class="btn btn--accent btn--large">Shop Now →</a>
</section>
```

```css
.cta-section {
  background: var(--color-accent);
  color: var(--color-bg);
  text-align: center;
  padding: 160px 20px;
}
.cta-section__title {
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 120px);
  margin-bottom: 48px;
  line-height: 0.9;
}
```

---

## Inicializācija

```js
// Viss kopā — scroll_storytelling layout init
document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader
  initPreloader(); // skatīt preloader_patterns.md

  // 2. Nav scroll state
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('is-scrolled', window.scrollY > 60);
  }, { passive: true });

  // 3. Sticky expand
  initStickyExpand('#product', '#expandInner');

  // 4. Blur-fade-up
  initBlurFadeUp('.blur-fade-up');

  // 5. Word stagger (ja izmanto KT2 word stagger)
  // initWordStagger('.anim-stagger', { stagger: 60, delay: 0 });
});
```

---

## Rules

- Preloader ir obligāts — tas ir šī layout "welcome moment"
- Sticky expand sekcija: `height` min 200vh lai scroll ir pietiekami gara
- `will-change: transform` uz sticky + scale elementiem — GPU layer
- `prefers-reduced-motion`: atspējot parallax + sticky scale, bet saglabāt blur-fade-up (tikai bez blur)
- Mobile: sticky expand var būt aizstāts ar vienkāršu fade-in (scale efekts → too heavy uz zemas klases ierīcēm)
