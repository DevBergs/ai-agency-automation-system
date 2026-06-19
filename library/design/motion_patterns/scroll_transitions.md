# Motion Patterns: Scroll Transitions

Scroll-vadītas sekciju pārejas — radikālākas par standarta reveal efektiem. Izmantot kad lapas stāstījums prasa skaidru "nākamā nodaļa" sajūtu.

---

## 1. section_slide_transition

**Use case:** Premium produkti, luxury editorial, chapter-based storytelling
**Trigger:** Scroll (section boundary)
**Behavior:** Sekcijas ieslīd horizontāli vai vertikāli — kā slides prezentācijā. Iepriekšējā sekcija aizslīd, jaunā ienāk. Izmantot kombinācijā ar `scroll_snap_sections` vai standalone.

### HTML
```html
<div class="slide-stage">
  <section class="slide-panel" data-index="0">
    <div class="slide-panel__content"><!-- Sekcija 1 --></div>
  </section>
  <section class="slide-panel" data-index="1">
    <div class="slide-panel__content"><!-- Sekcija 2 --></div>
  </section>
  <section class="slide-panel" data-index="2">
    <div class="slide-panel__content"><!-- Sekcija 3 --></div>
  </section>
</div>
```

### CSS
```css
.slide-stage {
  position: relative;
  overflow: hidden; /* Slēpj ārpus viewport esošās sekcijas */
}

.slide-panel {
  position: absolute;
  inset: 0;
  min-height: 100vh;
  will-change: transform;
  transition: transform 700ms cubic-bezier(0.77, 0, 0.175, 1);
}

/* Sākuma stāvokļi */
.slide-panel[data-state="prev"] {
  transform: translateX(-100%); /* Aizgājis pa kreisi */
}
.slide-panel[data-state="current"] {
  transform: translateX(0);
}
.slide-panel[data-state="next"] {
  transform: translateX(100%); /* Gaida labajā pusē */
}

/* Vertikālā variācija */
.slide-stage--vertical .slide-panel[data-state="prev"]    { transform: translateY(-100%); }
.slide-stage--vertical .slide-panel[data-state="current"] { transform: translateY(0); }
.slide-stage--vertical .slide-panel[data-state="next"]    { transform: translateY(100%); }

/* Kamēr pāreja notiek — bloķē scroll */
.slide-stage.is-transitioning {
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .slide-panel {
    transition: none;
  }
}
```

### JS
```js
function initSectionSlide(stageSel, direction = 'horizontal') {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const stage   = document.querySelector(stageSel);
  if (!stage) return;

  const panels  = Array.from(stage.querySelectorAll('.slide-panel'));
  let current   = 0;
  let locked    = false;

  if (direction === 'vertical') stage.classList.add('slide-stage--vertical');

  function setStates() {
    panels.forEach((p, i) => {
      if (i < current)      p.dataset.state = 'prev';
      else if (i === current) p.dataset.state = 'current';
      else                    p.dataset.state = 'next';
    });
    // Stage augstums = current panel augstums
    stage.style.height = panels[current].scrollHeight + 'px';
  }

  function goTo(idx) {
    if (locked || idx < 0 || idx >= panels.length) return;
    locked = true;
    stage.classList.add('is-transitioning');
    current = idx;
    setStates();
    setTimeout(() => {
      locked = false;
      stage.classList.remove('is-transitioning');
    }, 750); // Jāatbilst transition duration
  }

  // Wheel events
  let wheelAccum = 0;
  window.addEventListener('wheel', e => {
    if (locked) return;
    wheelAccum += e.deltaY;
    if (Math.abs(wheelAccum) > 60) {
      goTo(wheelAccum > 0 ? current + 1 : current - 1);
      wheelAccum = 0;
    }
  }, { passive: true });

  // Touch events
  let touchStartY = 0;
  window.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', e => {
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) goTo(dy > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Init
  setStates();
}

// initSectionSlide('.slide-stage', 'horizontal');
// initSectionSlide('.slide-stage', 'vertical');
```

**Noteikumi:**
- Izmantot tikai uz lapām ar ≤8 sekcijām — vairāk kļūst disorientējoši
- Kombinē ar `scroll_snap_sections` CSS sistēmu, ja nav vajadzīgs JS kontrolēts slide
- Nav piemērots lapām ar garu saturu sekcijās (teksta blogi, produktu saraksti)
- Mobile: pāreja ar `touchend` + swipe detection

---

## 2. scroll_progress_story

**Use case:** Multimedia storytelling, long-form editorial, product unboxing stories
**Trigger:** Scroll progress (0→100%)
**Behavior:** Lapas kopējais scroll progress kontrolē: (A) attēla maiņu secību (kā filmstrip), (B) teksta animāciju stāvokļus, (C) fona krāsas pāreju sekcijās. Viss ir "sasiets" ar scroll pozīciju — nekā automātiska timeline.

### HTML
```html
<!-- Progress indikators (vizuāls) -->
<div class="scroll-story-bar" role="progressbar" aria-label="Lasīšanas progress">
  <div class="scroll-story-bar__fill" id="storyProgress"></div>
</div>

<!-- Filmstrip sekcija (attēla maiņa uz scroll) -->
<section class="filmstrip-section" id="filmstrip" style="height: 500vh;">
  <div class="filmstrip-sticky">
    <div class="filmstrip-frame" id="filmstripFrame">
      <img src="frame-01.jpg" alt="" class="filmstrip-img active" data-frame="0">
      <img src="frame-02.jpg" alt="" class="filmstrip-img" data-frame="1">
      <img src="frame-03.jpg" alt="" class="filmstrip-img" data-frame="2">
      <img src="frame-04.jpg" alt="" class="filmstrip-img" data-frame="3">
      <img src="frame-05.jpg" alt="" class="filmstrip-img" data-frame="4">
    </div>
    <div class="filmstrip-caption" id="filmstripCaption">
      <!-- Teksts mainās līdz ar attēliem -->
    </div>
  </div>
</section>

<!-- Fona krāsas maiņa (color story) -->
<section class="color-story" data-bg-start="#0e0f11" data-bg-end="#1a2a1a">
  <!-- Sekcijas saturs -->
</section>
```

### CSS
```css
/* Progress bar */
.scroll-story-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255,255,255,0.1);
  z-index: 200;
}
.scroll-story-bar__fill {
  height: 100%;
  background: var(--color-accent);
  width: 0%;
  transition: width 100ms linear;
  transform-origin: left;
}

/* Filmstrip */
.filmstrip-section {
  position: relative;
}
.filmstrip-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.filmstrip-frame {
  position: relative;
  width: 100%;
  height: 100%;
}
.filmstrip-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 400ms ease;
}
.filmstrip-img.active {
  opacity: 1;
}

/* Teksts */
.filmstrip-caption {
  position: absolute;
  bottom: 60px;
  left: 60px;
  color: white;
  max-width: 480px;
  z-index: 2;
}

@media (prefers-reduced-motion: reduce) {
  .filmstrip-img { transition: none; }
  .scroll-story-bar__fill { transition: none; }
}
```

### JS
```js
function initScrollProgressStory(config = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Rādām pirmo attēlu statiskā stāvoklī
    const first = document.querySelector('.filmstrip-img[data-frame="0"]');
    if (first) first.classList.add('active');
    return;
  }

  const progressBar = document.getElementById('storyProgress');

  // 1. Globālais scroll progress bar
  function updateProgressBar() {
    if (!progressBar) return;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = Math.min(progress, 100) + '%';
  }

  // 2. Filmstrip: attēla maiņa uz scroll
  function initFilmstrip(sectionId) {
    const section = document.getElementById(sectionId);
    const imgs    = section ? section.querySelectorAll('.filmstrip-img') : [];
    if (!section || !imgs.length) return;

    function update() {
      const rect     = section.getBoundingClientRect();
      const total    = section.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / total, 0), 1);
      const frameIdx = Math.min(Math.floor(progress * imgs.length), imgs.length - 1);

      imgs.forEach((img, i) => img.classList.toggle('active', i === frameIdx));
    }

    return update;
  }

  // 3. Color story: fona krāsas interpolācija uz scroll
  function initColorStory() {
    const sections = document.querySelectorAll('.color-story');

    function lerp(a, b, t) { return a + (b - a) * t; }
    function hexToRgb(hex) {
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      return [r, g, b];
    }

    function update() {
      sections.forEach(section => {
        const rect     = section.getBoundingClientRect();
        const progress = Math.min(Math.max(-rect.top / (section.offsetHeight - window.innerHeight), 0), 1);
        const start    = hexToRgb(section.dataset.bgStart || '#ffffff');
        const end      = hexToRgb(section.dataset.bgEnd || '#000000');
        const r = Math.round(lerp(start[0], end[0], progress));
        const g = Math.round(lerp(start[1], end[1], progress));
        const b = Math.round(lerp(start[2], end[2], progress));
        section.style.backgroundColor = `rgb(${r},${g},${b})`;
      });
    }

    return update;
  }

  // Apvieno visas update funkcijas
  const filmstripUpdate  = initFilmstrip('filmstrip');
  const colorStoryUpdate = initColorStory();

  window.addEventListener('scroll', () => {
    updateProgressBar();
    filmstripUpdate?.();
    colorStoryUpdate?.();
  }, { passive: true });

  // Init state
  updateProgressBar();
  filmstripUpdate?.();
  colorStoryUpdate?.();
}

// initScrollProgressStory();
```

**Noteikumi:**
- Filmstrip sekcija: `height` = `(frame count) × 100vh` — jo vairāk attēlu, jo garāks scroll ceļš
- Color story: `data-bg-start` un `data-bg-end` definē hex krāsas uz sekcijas elementa
- Progress bar var izslēgt, neiekļaujot `#storyProgress` elementu HTML
- Filmstrip + scroll_storytelling layout kopā = spēcīga kombinācija premium produktiem
- Attēlu preloading: iekļaut `<link rel="preload">` vai `loading="eager"` pirmajiem 2-3 attēliem

---

## 4. editorial_reveal

**Use case:** Neo Editorial stils — teksts ienāk no apakšas ar vārdu stagger delay
**Trigger:** IntersectionObserver — kad elements nonāk viewport
**Source:** 2026 agency trend · neo_editorial.md

```css
.editorial-reveal { overflow: hidden; }
.editorial-reveal__word {
  display: inline-block;
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 600ms cubic-bezier(0.18, 0.72, 0.24, 1),
    transform 600ms cubic-bezier(0.18, 0.72, 0.24, 1);
}
.editorial-reveal__word.revealed {
  opacity: 1;
  transform: translateY(0);
}
```

```js
function initEditorialReveal(selector = '.editorial-reveal') {
  document.querySelectorAll(selector).forEach(el => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words
      .map((w, i) =>
        `<span class="editorial-reveal__word" style="transition-delay:${i * 50}ms">${w}&nbsp;</span>`)
      .join('');
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.editorial-reveal__word')
          .forEach(word => word.classList.add('revealed'));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}
initEditorialReveal();
```

**Easing:** `cubic-bezier(0.18, 0.72, 0.24, 1)` — editorial, slight overshoot
**Izmantot ar:** `neo_editorial.md` stils

---

## ST5 — Scroll-Driven Photo Grid Reveal (Motion.js + CSS Subgrid)

**Efekts:** Hero foto sāk pilnekrāna, scroll → sarūk uz naturālo izmēru grid centrā. Blakusesošās 3 subgrid layers (ar 8 fotoattēliem) parādās ar scale + fade — katrai savs easing (`power1` → `power3` → `power4`). Sticky spacer triks (`240vh`) padara ritināšanu mīkstu.

**Izmantošana:** Photography portfolio, editorial agency, personal brand
**Stack:** Motion.js `motion@11` (vanilla, bez GSAP) · CSS subgrid · sticky position
**Source:** 2026-03-16 / oliviale × AI_OS_2.0 kapture sesija

### HTML struktūra

```html
<div class="content-wrap">
  <header>
    <h1 class="fluid">Nosaukums</h1>
    <h2 class="fluid">Tagline</h2>
  </header>
  <main>
    <!-- Pirmā sekcija: 240vh scroll telpa + sticky grid -->
    <section>
      <div class="content">
        <div class="grid">
          <!-- Layer 1: ārējās kolonnas (col 1 un 5) -->
          <div class="layer">
            <div><img src="photo1.jpg" alt=""></div>
            <div><img src="photo2.jpg" alt=""></div>
            <div><img src="photo3.jpg" alt=""></div>
            <div><img src="photo4.jpg" alt=""></div>
            <div><img src="photo5.jpg" alt=""></div>
            <div><img src="photo6.jpg" alt=""></div>
          </div>
          <!-- Layer 2: iekšējās kolonnas (col 2 un 4) -->
          <div class="layer">
            <div><img src="photo7.jpg" alt=""></div>
            <div><img src="photo8.jpg" alt=""></div>
            <div><img src="photo9.jpg" alt=""></div>
            <div><img src="photo10.jpg" alt=""></div>
          </div>
          <!-- Layer 3: centra kolonna (col 3), augšā + apakšā -->
          <div class="layer">
            <div><img src="photo11.jpg" alt=""></div>
            <div><img src="photo12.jpg" alt=""></div>
          </div>
          <!-- Scaler: centra šūna — galvenais foto -->
          <div class="scaler">
            <img src="hero.jpg" alt="">
          </div>
        </div>
      </div>
    </section>
    <!-- Pārējais saturs -->
    <section><!-- ... --></section>
  </main>
</div>
```

### CSS

```css
*,*::before,*::after { box-sizing: border-box; }

:root { --gutter: 2rem; }
@media (max-width: 600px) { :root { --gutter: 1rem; } }

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #000;
  color: #fff;
}

.content-wrap { background: #000; overflow: clip; }

/* Header */
header {
  min-height: 100vh;
  display: grid;
  align-content: center;
  max-width: calc(100% - (2 * var(--gutter)));
  padding-left: 48px;
}

.fluid { font-size: clamp(4rem, 12vw, 12rem); line-height: 0.6; margin: 0; }
h2.fluid { font-size: clamp(0.5rem, 2vw, 1.5rem); padding-top: 48px; }

/* Sticky scroll trick — liela pirmā sekcija + sticky saturs */
main section:first-of-type { min-height: 240vh; }

.content {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  place-items: center;
  align-content: center;
  position: sticky;
  top: 0;
  overflow: hidden;
}

main section:last-of-type {
  min-height: 100vh;
  display: grid;
  place-items: center;
}

/* Grid: 5 kolonnas × 3 rindas */
.grid {
  --offset: 0;
  --container-width: 1600px;
  --gap: clamp(10px, 7.35vw, 80px);

  width: var(--container-width);
  max-width: calc(100% - (2 * var(--gutter)));
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(3, auto);
  gap: var(--gap);
  margin: 0 auto;
  align-content: center;
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
}

/* Mobile: 3 kolonnas, 1. layer paslēpts */
@media (max-width: 600px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    --offset: -1;
  }
  .grid > .layer:nth-of-type(1) { display: none; }
}

/* Layers — subgrid visā grid apgabalā */
.grid > .layer {
  display: grid;
  grid-column: 1 / -1;
  grid-row: 1 / -1;
  grid-template-columns: subgrid;
  grid-template-rows: subgrid;
}

/* Layer 1: ārējās malas */
.grid > .layer:nth-of-type(1) div:nth-of-type(odd)  { grid-column: 1; }
.grid > .layer:nth-of-type(1) div:nth-of-type(even) { grid-column: -2; }

/* Layer 2: iekšējās kolonnas */
.grid > .layer:nth-of-type(2) div:nth-of-type(odd)  { grid-column: calc(2 + var(--offset)); }
.grid > .layer:nth-of-type(2) div:nth-of-type(even) { grid-column: calc(-3 - var(--offset)); }

/* Layer 3: centrs, augšā + apakšā */
.grid > .layer:nth-of-type(3) div:first-of-type {
  grid-column: calc(3 + var(--offset));
  grid-row: 1;
}
.grid > .layer:nth-of-type(3) div:last-of-type {
  grid-column: calc(3 + var(--offset));
  grid-row: -1;
}

/* Foto proporcija */
.grid img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 1rem;
}

/* Scaler: centra šūna */
.grid .scaler {
  position: relative;
  grid-area: 2 / calc(3 + var(--offset));
  z-index: 2;
  width: 100%;
  height: 100%;
}
.scaler img {
  position: absolute;
  top: 50%; left: 50%;
  translate: -50% -50%;
  object-fit: cover;
  border-radius: 1rem;
  width: 100%;
  height: 100%;
}
```

### JS — Motion.js scroll API (nav GSAP!)

```javascript
import { animate, scroll, cubicBezier } from 'https://cdn.jsdelivr.net/npm/motion@11.11.16/+esm';

// Reduced motion check
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const image       = document.querySelector('.scaler img');
  const firstSection = document.querySelector('main section:first-of-type');
  const layers      = document.querySelectorAll('.grid > .layer');

  const naturalWidth  = image.offsetWidth;
  const naturalHeight = image.offsetHeight;

  // 1. Centra foto: fullscreen → naturālais izmērs
  scroll(
    animate(image, {
      width:  [window.innerWidth,  naturalWidth],
      height: [window.innerHeight, naturalHeight]
    }, {
      width:  { easing: cubicBezier(0.65, 0, 0.35, 1) },  // power2.inOut
      height: { easing: cubicBezier(0.42, 0, 0.58, 1) }   // power1.inOut
    }),
    { target: firstSection, offset: ['start start', '80% end end'] }
  );

  // 2. Layers: scale 0→1 + fade 0→1, katram savs easing
  const scaleEasings = [
    cubicBezier(0.42, 0, 0.58, 1),  // Layer 1: power1.inOut
    cubicBezier(0.76, 0, 0.24, 1),  // Layer 2: power3.inOut
    cubicBezier(0.87, 0, 0.13, 1),  // Layer 3: power4.inOut
  ];

  layers.forEach((layer, index) => {
    const endOffset = `${1 - (index * 0.05)} end`;

    // Fade: 0 līdz 55% tur 0, tad → 1
    scroll(
      animate(layer, { opacity: [0, 0, 1] }, {
        offset: [0, 0.55, 1],
        easing: cubicBezier(0.61, 1, 0.88, 1)  // sine.out
      }),
      { target: firstSection, offset: ['start start', endOffset] }
    );

    // Scale: 0 līdz 30% tur 0, tad → 1
    scroll(
      animate(layer, { scale: [0, 0, 1] }, {
        offset: [0, 0.3, 1],
        easing: scaleEasings[index]
      }),
      { target: firstSection, offset: ['start start', endOffset] }
    );
  });
}
```

### Easing atsauce

| Animācija | cubicBezier | GSAP ekvivalents |
|---|---|---|
| Photo width | `(0.65, 0, 0.35, 1)` | power2.inOut |
| Photo height | `(0.42, 0, 0.58, 1)` | power1.inOut |
| Layer 1 scale | `(0.42, 0, 0.58, 1)` | power1.inOut |
| Layer 2 scale | `(0.76, 0, 0.24, 1)` | power3.inOut |
| Layer 3 scale | `(0.87, 0, 0.13, 1)` | power4.inOut |
| All layers fade | `(0.61, 1, 0.88, 1)` | sine.out |

### Pielāgošana

| Parametrs | Default | Efekts |
|---|---|---|
| `min-height` 1. sekcija | `240vh` | Mazāks = ātrāks sarukums |
| `offset` image scroll | `'80% end end'` | Kad foto sasniedz naturālo izmēru |
| `layer offset: [0, 0.55, 1]` | 55% | Kad layers sāk parādīties |
| `endOffset` per layer | `1 - index * 0.05` | Stagger starp layers |
| Foto skaits per layer | 6/4/2 | Layer 1 (6), Layer 2 (4), Layer 3 (2) |
