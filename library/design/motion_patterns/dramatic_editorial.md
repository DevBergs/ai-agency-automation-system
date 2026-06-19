# Motion Pattern: Dramatic Editorial

**Philosophy:** Motion IS identity. Every scroll triggers a visual moment. Animation tells the brand story.
**Use with:** EDITORIAL · LUXURY · luxury_editorial · dark_magazine

---

## Clip-Path Image Reveal
```css
/* Image reveals with horizontal wipe */
.reveal-img {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 800ms cubic-bezier(0.76, 0, 0.24, 1);
}
.reveal-img.visible {
  clip-path: inset(0 0% 0 0);
}
```

## Text Character Stagger
```js
// Split H1 into spans, animate each with delay
function splitAnimate(el) {
  const chars = el.textContent.split('');
  el.innerHTML = chars.map((c, i) =>
    `<span style="animation-delay:${i * 30}ms">${c === ' ' ? '&nbsp;' : c}</span>`
  ).join('');
}
// CSS: span { opacity: 0; transform: translateY(20px); animation: charIn 500ms forwards; }
```

## Parallax Scroll
```js
// Subtle parallax on hero image
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  heroImg.style.transform = `translateY(${y * 0.3}px)`;
});
// Use sparingly — only hero, not repeating sections
```

## Grid Parallax (Background Layer)
```js
// Fona punktu/līniju grid pārvietojas lēnāk nekā saturs — rada dziļuma slāni
function initGridParallax(selector, speed = 0.15) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const grid = document.querySelector(selector);
  if (!grid) return;

  window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
      grid.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
  }, { passive: true });
}

// Lietošana: initGridParallax('.bg-grid', 0.15);
// speed: 0.1 = ļoti subtils · 0.2 = pamanāms
```

```css
/* Dot grid fona elements */
.bg-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(circle, var(--color-muted) 1px, transparent 1px);
  background-size: 40px 40px;
  opacity: 0.12;
  will-change: transform; /* GPU layer */
}
/* Variant: line grid */
.bg-grid-lines {
  background-image:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
  background-size: 60px 60px;
  opacity: 0.06;
}
```

## Photo Slow Zoom (Luxury)
```css
.hero-img {
  transition: transform 1200ms cubic-bezier(0.4, 0, 0.2, 1);
}
.hero-img:hover {
  transform: scale(1.03);
}
/* Auto-zoom on load: */
@keyframes heroZoom { from { transform: scale(1.05); } to { transform: scale(1); } }
.hero-img { animation: heroZoom 1.5s ease-out forwards; }
```

## Horizontal Marquee (Brands/Keywords)
```css
.marquee-track {
  display: flex;
  animation: marquee 20s linear infinite;
  white-space: nowrap;
}
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

## Logo Emerge (Hero Intro Animation)

**Efekts:** Logo/virsraksts lēnām "parādās" no fona — scale + opacity, centrā. Rada sajūtu, ka zīmols "iznāk" no materiāla.
**Kad lietot:** Hero sekcijā, tieši pēc page load vai pēc onboarding gate aizvēršanas.
**Source:** south-by-locals.wanderlustmagazine.com

```css
.hero-logo {
  opacity: 0;
  transform: scale(0.85);
  animation: logo-emerge 1200ms cubic-bezier(0.19, 1, 0.22, 1) forwards;
}

/* Ja pēc audio gate — pievienot klasi ar JS */
.hero-logo.is-revealed {
  animation: logo-emerge 1200ms cubic-bezier(0.19, 1, 0.22, 1) forwards;
}

@keyframes logo-emerge {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-logo { animation: none; opacity: 1; transform: none; }
}
```

```js
// Ja lapa ar audio gate: aktivizē animāciju pēc gate aizvēršanas
function revealLogo() {
  document.querySelector('.hero-logo')?.classList.add('is-revealed');
}
// Izsaukt pēc: audioGate.classList.add('is-hidden') + transitionend
```

**Varianti:**
- `scale(0.85)→1` — viegli palielinās (ieteicams kolāžas foniem)
- `scale(1.1)→1` — samazinās (dramatiskāks, luxury)
- Ar blur: `filter: blur(8px)→blur(0)` vienlaicīgi (premium efekts)

---

## CSS Scroll-Driven Animations (Native, No JS)

**Efekts:** Elementi animējas tieši no scroll pozīcijas — tīrs CSS, nulles JS.
**Prasa:** `animation-timeline: scroll()` — Chrome 115+, Safari 18+. Izmanto kā progressive enhancement.
**Source:** south-by-locals.wanderlustmagazine.com

```css
/* Parallax uz hero attēla — pārvietojas lēnāk par scroll */
.hero-parallax {
  animation: hero-scroll-parallax linear both;
  animation-timeline: scroll(root);
  animation-range: 0 100vh;
}
@keyframes hero-scroll-parallax {
  from { transform: translateY(0px); }
  to   { transform: translateY(-200px); }
}

/* Feed item ienākšana — katra kartīte animējas, kad nonāk viewport */
.feed-item {
  animation: feed-item-in linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 30%;
}
@keyframes feed-item-in {
  from { opacity: 0; transform: scale(0.92) translateY(24px); }
  to   { opacity: 1; transform: scale(1)    translateY(0px);  }
}

/* Dekoratīvs elements — parallax atšķirīgā ātrumā (layered dziļums) */
.parallax-slow  { animation-timeline: scroll(root); animation: parallax-layer linear both; animation-range: 0 100vh; }
.parallax-fast  { animation-timeline: scroll(root); animation: parallax-layer linear both; animation-range: 0 100vh; }
@keyframes parallax-layer { from { translate: 0 0; } to { translate: 0 -50px; } }

/* Fallback: ja animation-timeline nav atbalstīts */
@supports not (animation-timeline: scroll()) {
  .hero-parallax, .feed-item { animation: none; opacity: 1; transform: none; }
}

/* Vienmēr: prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .hero-parallax, .feed-item, .parallax-slow, .parallax-fast {
    animation: none; opacity: 1; transform: none;
  }
}
```

**Kad lietot:** Hero parallax, feed item reveals, dekoratīvo elementu layering.
**Priekšrocība pār JS parallax:** Nulles layout thrashing, GPU-optimizēts, darbojas off-main-thread.

---

## CSS View Transitions API (Native Page Transitions)

**Efekts:** Gluda vizuāla pāreja starp lapām (vai satura maiņu SPA) — bez JS animāciju bibliotēkām.
**Prasa:** `document.startViewTransition()` + CSS `::view-transition-*` pseudo-elementi.
**Source:** south-by-locals.wanderlustmagazine.com (izmanto uz `locals-graphic` elementu)

```js
// Lapas navigācija ar view transition
async function navigateWithTransition(url) {
  if (!document.startViewTransition) {
    window.location.href = url;
    return;
  }
  document.startViewTransition(() => {
    window.location.href = url;
  });
}

// Vai uz saites klikšķa:
document.querySelectorAll('a[data-transition]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateWithTransition(link.href);
  });
});
```

```css
/* Globālā pāreja — fade-in/out starp lapām */
::view-transition-old(root) {
  animation: vt-fade-out 300ms cubic-bezier(0.19, 1, 0.22, 1) forwards;
}
::view-transition-new(root) {
  animation: vt-fade-in  400ms cubic-bezier(0.19, 1, 0.22, 1) forwards;
}
@keyframes vt-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes vt-fade-in  { from { opacity: 0; } to { opacity: 1; } }

/* Atsevišķa elementa pāreja (piem. hero attēls starp lapām) */
.hero-graphic {
  view-transition-name: locals-graphic; /* unikāls nosaukums */
}
::view-transition-old(locals-graphic),
::view-transition-new(locals-graphic) {
  /* Elementi automātiski morph starp lapām, ja view-transition-name sakrīt */
  animation-duration: 600ms;
  animation-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
}

/* Fallback — nav atbalsts */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

**Kad lietot:** Multi-page editorial sites, kad hero attēls vai elements turpinās nākamajā lapā.
**Aizliegts:** SPA ar heavy JS routing — tur izmantot organic_fluidity.md Door Transition.
**Atšķirība no Door Transition:** View Transitions = CSS native, bez JS paneļiem; Door = JS kontrolēts overlay.

---

## Blur-Fade-Up Text Reveal

**Efekts:** Teksts "parādās" no apakšas — vienlaicīgi opacity + blur + translateY. Rada sajūtu, ka teksts "materiālizējas".
**Kad:** bold_wellness · dark_magazine hero subtext · EDITORIAL sekciju headings
**Avots:** drink.som — `.anim-text` elementi

```css
.blur-fade-up {
  opacity: 0;
  filter: blur(4px);
  transform: translateY(30px);
  transition:
    opacity    0.7s cubic-bezier(0.19, 1, 0.22, 1),
    filter     0.7s cubic-bezier(0.19, 1, 0.22, 1),
    transform  0.7s cubic-bezier(0.19, 1, 0.22, 1);
}
.blur-fade-up.is-visible {
  opacity: 1;
  filter: blur(0px);
  transform: translateY(0px);
}

/* Stagger varianti */
.blur-fade-up:nth-child(2) { transition-delay: 120ms; }
.blur-fade-up:nth-child(3) { transition-delay: 240ms; }
.blur-fade-up:nth-child(4) { transition-delay: 360ms; }

@media (prefers-reduced-motion: reduce) {
  .blur-fade-up {
    opacity: 1; filter: none; transform: none;
    transition: none;
  }
}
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

## Scroll-Scale Zoom (Sticky Expand)

**Efekts:** Elements (produkts, attēls, karte) sāk ļoti mazu `scale(0.08)` un izaug uz pilnu izmēru kamēr lietotājs scrollo caur `height: 220vh+` sekciju.
**Kad:** bold_wellness sticky product reveal · LUXURY hero product · premium brand statement
**Avots:** drink.som — sticky section `h-[220vh]`

```html
<section class="sticky-expand" style="height: 220vh;">
  <div class="sticky-expand__container">
    <div class="sticky-expand__inner" id="expandInner">
      <!-- Produkts / attēls / elements -->
    </div>
  </div>
</section>
```

```css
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
  will-change: transform;
  transform-origin: center center;
}
```

```js
function initStickyExpand(sectionSelector, innerSelector, options = {}) {
  const {
    scaleStart = 0.08,
    scaleEnd   = 1
  } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const section = document.querySelector(sectionSelector);
  const inner   = document.querySelector(innerSelector);
  if (!section || !inner) return;

  function update() {
    const rect     = section.getBoundingClientRect();
    const total    = section.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.min(Math.max(scrolled / total, 0), 1);
    const scale    = scaleStart + (scaleEnd - scaleStart) * progress;
    inner.style.transform = `scale(${scale.toFixed(4)})`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// initStickyExpand('.sticky-expand', '#expandInner');
// initStickyExpand('.sticky-expand', '#expandInner', { scaleStart: 0.3, scaleEnd: 1 });
```

**Varianti:**
- `0.08 → 1` — dramatisks, produkts "iznāk no tukšuma" (SOM stils)
- `0.5 → 1` — moderāts, elements "pieaug" (editorial)
- `1.2 → 1` — samazinās (luxury zoom-out)

---

## Gallery Scroll-Jack Zoom (Grid → Fullscreen)

**Efekts:** Foto galerijas režģis. Kad skrollojas līdz tai — apstājas (pins). Turpinot skrullēt centra/featured foto palielinās progresīvi līdz aizpilda visu ekrānu. Kad sasniegts fullscreen — lapa dinamiski pāriet nākamajā sekcijā.
**Kad:** bold_wellness produktu galerija · LUXURY · photographic_storyteller layout
**Atšķiras no Sticky Expand:** Sticky Expand = viens elements scale(0.08→1). Gallery Zoom = vairāki attēli redzami, VIENS no tiem zoom uz fullscreen pārņem visu.
**Source:** drinksom.eu — foto galerijas sekcija (Awwwards tagi: Scrolling · Interaction Design · 3D)

```html
<section class="gallery-zoom" id="galleryZoom" style="height: 300vh;">
  <div class="gallery-zoom__sticky">
    <!-- Fona attēli (grid) — paliek aiz -->
    <div class="gallery-zoom__grid">
      <div class="gallery-zoom__cell gallery-zoom__cell--side"><img src="photo-1.jpg" alt=""></div>
      <div class="gallery-zoom__cell gallery-zoom__cell--center" id="galleryCenterCell">
        <img src="photo-center.jpg" alt="" id="galleryCenterImg">
      </div>
      <div class="gallery-zoom__cell gallery-zoom__cell--side"><img src="photo-3.jpg" alt=""></div>
    </div>
    <!-- Overlay — parādās kad zoom sākas -->
    <div class="gallery-zoom__overlay" id="galleryOverlay"></div>
  </div>
</section>

<!-- Nākamā sekcija — slēpta kamēr nav zoom pabeigts -->
<section class="next-section" id="nextSection">
  <!-- Saturs -->
</section>
```

```css
.gallery-zoom {
  position: relative;
}
.gallery-zoom__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Grid izkārtojums */
.gallery-zoom__grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;   /* Centrs lielāks */
  gap: 16px;
  width: 90vw;
  max-width: 1200px;
  align-items: center;
  position: relative;
  z-index: 2;
  transition: opacity 300ms ease;
}
.gallery-zoom__cell img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}
.gallery-zoom__cell--center img {
  aspect-ratio: 2/3;  /* Nedaudz garāks centrālais */
  border-radius: 8px;
}

/* Centra attēls — pārklāj visu scroll laikā */
.gallery-zoom__cell--center {
  position: relative;
  z-index: 10;
  will-change: transform;
  transform-origin: center center;
}

/* Tumšs overlay — palielinās kad centrs zoom */
.gallery-zoom__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-bg, #000);
  opacity: 0;
  pointer-events: none;
  z-index: 5;
  transition: opacity 100ms linear;
}

/* Grid side cells izgaist kad zoom sākas */
.gallery-zoom__cell--side {
  will-change: opacity, transform;
  transition: opacity 200ms ease;
}
```

```js
function initGalleryZoom(sectionSelector, options = {}) {
  const {
    centerSelector = '.gallery-zoom__cell--center',
    sideSelector   = '.gallery-zoom__cell--side',
    overlayId      = 'galleryOverlay',
    nextSectionId  = 'nextSection',
    zoomStart      = 0.3,   // 0–1: kad sākt zoom (30% caur scroll range)
    zoomEnd        = 0.85   // 0–1: kad fullscreen sasniegts
  } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const section   = document.querySelector(sectionSelector);
  const center    = section?.querySelector(centerSelector);
  const sides     = section?.querySelectorAll(sideSelector);
  const overlay   = document.getElementById(overlayId);
  const nextSect  = document.getElementById(nextSectionId);
  if (!section || !center) return;

  // Aprēķina cik liels scale vajag lai aizpildītu ekrānu
  function getMaxScale() {
    const rect = center.getBoundingClientRect();
    const scaleX = window.innerWidth  / rect.width;
    const scaleY = window.innerHeight / rect.height;
    return Math.max(scaleX, scaleY) * 1.05; // +5% drošības rezerve
  }

  let isTransitioned = false;

  function update() {
    const rect     = section.getBoundingClientRect();
    const total    = section.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.min(Math.max(scrolled / total, 0), 1);

    if (progress <= 0 || progress < zoomStart) {
      // Galerija pilnā mērogā, sides redzami
      center.style.transform = '';
      if (sides) sides.forEach(s => s.style.opacity = '1');
      if (overlay) overlay.style.opacity = '0';
      return;
    }

    // Zoom progress: 0 = zoom sākas, 1 = fullscreen
    const zoomProgress = Math.min((progress - zoomStart) / (zoomEnd - zoomStart), 1);
    const maxScale     = getMaxScale();
    const scale        = 1 + (maxScale - 1) * zoomProgress;
    const eased        = easeInOutQuart(zoomProgress);

    center.style.transform = `scale(${scale.toFixed(4)})`;

    // Sides izgaist
    if (sides) {
      const sideOpacity = Math.max(0, 1 - eased * 2);
      sides.forEach(s => s.style.opacity = sideOpacity.toFixed(3));
    }

    // Overlay tumšojas (nav obligāts — atkarībā no dizaina)
    // if (overlay) overlay.style.opacity = (eased * 0.3).toFixed(3);

    // Fullscreen sasniegts — pāriet nākamajā sekcijā
    if (zoomProgress >= 1 && !isTransitioned) {
      isTransitioned = true;
      triggerSectionTransition();
    } else if (zoomProgress < 0.95) {
      isTransitioned = false; // Reset ja skrollo atpakaļ
    }
  }

  function triggerSectionTransition() {
    if (!nextSect) return;
    // Smooth scroll uz nākamo sekciju
    nextSect.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // VAI: programatisks scroll pa pozīciju
    // window.scrollTo({ top: nextSect.offsetTop, behavior: 'smooth' });
  }

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// initGalleryZoom('#galleryZoom', {
//   centerSelector: '.gallery-zoom__cell--center',
//   nextSectionId: 'nextSection',
//   zoomStart: 0.25,
//   zoomEnd: 0.80
// });
```

**Varianti:**
- `zoomStart: 0.1` — zoom sākas ļoti agri (dramatisks)
- `zoomStart: 0.4` — vispirms galvenais grids pilnībā redzams, tad zoom
- `triggerSectionTransition()` — var aizstāt ar CSS View Transition vai Door Transition (skatīt dramatic_editorial.md CSS View Transitions)
- 5-cell grids: `grid-template-columns: 0.8fr 1fr 1.4fr 1fr 0.8fr` — 5 attēli ar lielāko vidū

---

## Image Stack Reveal

**Use case:** Editorial, luxury, premium portfolio, photographic storyteller layout
**Trigger:** Scroll (IntersectionObserver — kad sekcija ienāk viewport)
**Behavior:** Vairāki attēli ir "sakrauti" viens virs otra (position absolute, dažādi offset). Uz scroll trigger katrs nākamais attēls ieslīd/fade-in secīgi ar stagger delay — atklājas kā kartīšu klājiens.

```html
<div class="img-stack" id="imgStack">
  <div class="img-stack__item" data-delay="0">
    <img src="photo-1.jpg" alt="">
  </div>
  <div class="img-stack__item" data-delay="150">
    <img src="photo-2.jpg" alt="">
  </div>
  <div class="img-stack__item" data-delay="300">
    <img src="photo-3.jpg" alt="">
  </div>
</div>
```

```css
.img-stack {
  position: relative;
  height: 520px; /* Pielāgot pēc attēlu skaita */
}

.img-stack__item {
  position: absolute;
  border-radius: 4px;
  overflow: hidden;
  opacity: 0;
  will-change: transform, opacity;
  transition:
    opacity  800ms cubic-bezier(0.76, 0, 0.24, 1),
    transform 800ms cubic-bezier(0.76, 0, 0.24, 1);
}

/* Katrs elements sāk nedaudz noslīdējis + pagriezts */
.img-stack__item:nth-child(1) {
  width: 320px; height: 420px;
  top: 0; left: 0;
  transform: translateY(40px) rotate(-3deg);
}
.img-stack__item:nth-child(2) {
  width: 280px; height: 360px;
  top: 60px; left: 200px;
  transform: translateY(40px) rotate(1.5deg);
}
.img-stack__item:nth-child(3) {
  width: 240px; height: 300px;
  top: 140px; left: 80px;
  transform: translateY(40px) rotate(-1deg);
}

/* Atvērtais stāvoklis */
.img-stack__item.is-revealed {
  opacity: 1;
  transform: translateY(0) rotate(var(--stack-rotate, 0deg));
}
.img-stack__item:nth-child(1) { --stack-rotate: -3deg; }
.img-stack__item:nth-child(2) { --stack-rotate: 1.5deg; }
.img-stack__item:nth-child(3) { --stack-rotate: -1deg; }

.img-stack__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (prefers-reduced-motion: reduce) {
  .img-stack__item {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

```js
function initImageStackReveal(selector) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll(selector + ' .img-stack__item')
      .forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const stacks = document.querySelectorAll(selector);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const items = entry.target.querySelectorAll('.img-stack__item');
      items.forEach(item => {
        const delay = parseInt(item.dataset.delay) || 0;
        setTimeout(() => item.classList.add('is-revealed'), delay);
      });

      observer.unobserve(entry.target); // Tikai vienreiz
    });
  }, { threshold: 0.2 });

  stacks.forEach(stack => observer.observe(stack));
}

// initImageStackReveal('.img-stack');
```

**Noteikumi:**
- Optimāli 3–5 attēli — mazāk = nav efekta, vairāk = vizuālais haoss
- Rotācijas leņķi: max ±5deg — vairāk izskatās neuzmanīgi, ne editorial
- Izmantot `photographic_storyteller.md` layout + luxury_editorial stila kombinācijā
- Mobile: var reducēt uz 2 attēliem, bez rotācijas (plakans stack)
- Hover efekts opcija: `:hover` uz `.img-stack` → visi elementi pāriet uz `scale(1.02)` ar dažādu ātrumu

---

## Rules
- Duration: 400–1200ms (longer = more luxurious)
- Easing: cubic-bezier(0.76, 0, 0.24, 1) — dramatic, intentional
- prefers-reduced-motion: disable all, show static state
- Never use for navigation/utility elements — only hero + visual sections
- CSS Scroll-Driven: izmanto kā progressive enhancement ar @supports fallback
- View Transitions: pārbaudi `document.startViewTransition` pirms izsaukšanas
- Sticky expand: `will-change: transform` obligāts — GPU layer novērš jank
- Blur-fade-up: NEDRĪKST kombinēt ar KT1 (char split) uz viena elementa — pārāk daudz vienlaicīgi
