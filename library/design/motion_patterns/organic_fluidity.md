# Motion Pattern: Organic Fluidity

**Philosophy:** Kustība imitē dabu — nav mehāniska, nav precīza. Formas "elpо", teksts reaģē uz klātbūtni, pārejas imitē fizisko pasauli.
**Use with:** LUXURY · ORGANIC · luxury_editorial (V3) · photographic_storyteller layout
**Source:** 1001 Luxury (Awwwards) · Awwwards SOTD resort/travel kategorija

---

## 1. Font Weight Animation (Variable Font)

**Efekts:** Burtu biezums mainās, sekojot kursora attālumam — teksts "pievelkas" pie lietotāja.
**Prasa:** Variable font ar `wght` asi (Fraunces, Inter Variable, Playfair Display Variable).

```js
function initFontWeightMagnetic(selector, options = {}) {
  const {
    minWeight = 300,
    maxWeight = 800,
    radius    = 250    // px — ietekmējamā zona ap elementu
  } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const elements = Array.from(document.querySelectorAll(selector));
  if (!elements.length) return;

  window.addEventListener('mousemove', (e) => {
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const proximity = Math.max(0, 1 - dist / radius);
      const weight    = Math.round(minWeight + (maxWeight - minWeight) * proximity);
      el.style.fontVariationSettings = `'wght' ${weight}`;
      el.style.transition = 'font-variation-settings 200ms ease';
    });
  }, { passive: true });

  // Reset uz mouseleave no viewport
  document.addEventListener('mouseleave', () => {
    elements.forEach(el => {
      el.style.fontVariationSettings = `'wght' ${minWeight}`;
    });
  });
}

// Lietošana:
// initFontWeightMagnetic('.hero__title', { minWeight: 200, maxWeight: 900, radius: 300 });
// initFontWeightMagnetic('.section__heading');
```

```css
/* Variable font ielāde — Fraunces piemērs */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap');

.font-variable {
  font-family: 'Fraunces', serif;
  font-variation-settings: 'wght' 300; /* default */
  /* Smooth fallback ja variable nav atbalstīts */
  font-weight: 300;
}
```

**Kad lietot:** Hero H1, section headings, pull quotes.
**Aizliegts:** Body teksts (lasāmība cieš), CONVERSION (notraucē).

---

## 2. Organic Shape Button

**Efekts:** Poga ar neregulāru, "dzīvu" formu — pulsē mierā, mainās uz hover.
**Tehnika:** CSS `border-radius` ar 8 vērtībām + keyframe animācija.

```css
.btn-organic {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px 48px;
  background: var(--color-accent);
  color: var(--color-text);
  border: none;
  cursor: pointer;
  font-weight: 600;
  letter-spacing: 0.05em;

  /* Organiskā forma */
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: organic-breathe 6s ease-in-out infinite;
  transition: transform 300ms ease, box-shadow 300ms ease;
}

.btn-organic:hover {
  border-radius: 40% 60% 55% 45% / 45% 45% 55% 55%;
  animation-play-state: paused;
  transform: scale(1.04);
  box-shadow: 0 8px 32px color-mix(in srgb, var(--color-accent) 40%, transparent);
}

.btn-organic:active {
  transform: scale(0.98);
}

@keyframes organic-breathe {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50%       { border-radius: 50% 60% 40% 60% / 40% 50% 60% 50%; }
  75%       { border-radius: 40% 60% 30% 70% / 60% 40% 70% 30%; }
}

@media (prefers-reduced-motion: reduce) {
  .btn-organic { animation: none; border-radius: 4px; }
}
```

**Kad lietot:** Hero CTA, final CTA sekcijā. Max 1 organiskā poga lapā.
**Aizliegts:** Nav kopā ar NEO_BRUTALIST (pretrunā ar 0px radius), nav nav elementin.

---

## 3. Door Transition (Lapas pāreja)

**Efekts:** Divi paneļi sadalās uz sāniem — kā durvis atveroties — atklājot jaunu lapu.
**Izmantošana:** Navigācija starp lapām luxury/resort vietnēs.

```html
<!-- Ievietot tieši pirms </body> -->
<div id="door-overlay" class="door-overlay">
  <div class="door-panel door-panel--left"></div>
  <div class="door-panel door-panel--right"></div>
</div>
```

```css
.door-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  grid-template-columns: 1fr 1fr;
  pointer-events: none;
}

.door-panel {
  background: var(--color-bg);
  transform-origin: center;
  transition: transform 700ms cubic-bezier(0.76, 0, 0.24, 1);
}

/* Sākumstāvoklis: aizvērts (jauna lapa ielādējas) */
.door-panel--left  { transform: scaleX(1); transform-origin: left; }
.door-panel--right { transform: scaleX(1); transform-origin: right; }

/* Atvērts stāvoklis */
.door-overlay.is-open .door-panel--left  { transform: scaleX(0); }
.door-overlay.is-open .door-panel--right { transform: scaleX(0); }

/* Aizvēršanās (pirms navigācijas) */
.door-overlay.is-closing .door-panel--left,
.door-overlay.is-closing .door-panel--right { transform: scaleX(1); }
```

```js
(function initDoorTransition() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const overlay = document.getElementById('door-overlay');
  if (!overlay) return;

  // Lapa ielādēta — atver durvis
  window.addEventListener('load', () => {
    requestAnimationFrame(() => overlay.classList.add('is-open'));
  });

  // Uz saites klikšķa — aizver durvis, tad navigē
  document.querySelectorAll('a[data-door]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();

      overlay.classList.remove('is-open');
      overlay.classList.add('is-closing');

      overlay.addEventListener('transitionend', () => {
        window.location.href = href;
      }, { once: true });
    });
  });
})();
```

**HTML lietošana:** Pievienot `data-door` atribūtu saitēm, kuras jāizmanto ar pāreju:
```html
<a href="/experiences" data-door>Explore →</a>
```

**Aizliegts:** Nav SPA (single-page apps) bez servera navigācijas. Nav kombinācijā ar scroll-snap.

---

## 4. Activities Hover Panel (Door-Hanger)

**Efekts:** Informācijas panelis parādās no labās puses uz foto hover — "piekārt" uz elementu.
**Izmantošana:** photographic_storyteller layout aktivitāšu sekcijā.

```css
.activity-item {
  position: relative;
  overflow: visible; /* svarīgi — panels iziet ārpus */
}

.activity-photo {
  width: 100%;
  display: block;
  transition: filter 400ms ease;
}

.activity-item:hover .activity-photo {
  filter: brightness(0.85);
}

.activity-panel {
  position: absolute;
  top: 40px;
  right: -300px; /* sāk ārpus ekrāna */
  width: 280px;
  background: var(--color-bg);
  padding: 32px 28px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.15);
  transform: translateX(0);
  opacity: 0;
  transition: opacity 300ms ease, right 300ms ease;
  z-index: 10;
}

.activity-item:hover .activity-panel {
  right: -290px; /* panelis izskatās "piekārts" — nedaudz ārpus foto */
  opacity: 1;
}

/* Mobile: panel parādās apakšā */
@media (max-width: 768px) {
  .activity-panel {
    position: static;
    right: auto;
    opacity: 1;
    transform: none;
    box-shadow: none;
    border-top: 1px solid var(--color-border);
    padding: 20px 0;
  }
}
```

---

## Rules

- Font Weight Animation: tikai uz `prefers-hover: hover` ierīcēm — nav touch
- Organic Button: max 1 lapā — vairāk kļūst karikatūriski
- Door Transition: viens paneļa stils visā vietnē — nav Mix & Match
- Visas funkcijas: `prefers-reduced-motion` pārbaude obligāta
- Nav vairāk par 2 organic fluidity efektiem vienā skatā
