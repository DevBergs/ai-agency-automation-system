# Motion Pattern: Micro-Interactions

**Philosophy:** Micro-interactions sniedz momentānu feedback — lietotājs saprot, ka kaut kas notika. Katra animācija ir viena darbība, viens mērķis. Nekad dekoratīvi.
**Use with:** Visi speciālisti — micro-interactions ir universālas. Intensitāte variē pēc speciālista.

---

## 1. Button Press Effect

### Standard (visi speciālisti)
```css
.btn {
  transition: transform 100ms ease, box-shadow 100ms ease, opacity 100ms ease;
}
.btn:hover  { transform: translateY(-2px); }
.btn:active { transform: translateY(1px); opacity: 0.9; }
```

### Neo-Brutalist (solid shadow press)
```css
.btn-brutal {
  box-shadow: 4px 4px 0 #000;
  transition: transform 80ms ease, box-shadow 80ms ease;
}
.btn-brutal:hover  { transform: translate(2px, 2px); box-shadow: 2px 2px 0 #000; }
.btn-brutal:active { transform: translate(4px, 4px); box-shadow: 0   0   0 #000; }
```

---

## 2. Form Input Focus

```css
/* Smooth focus ring — visiem speciālistiem */
.input {
  border: 1px solid var(--color-border);
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.input:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 20%, transparent);
}
```

```css
/* TECH_DARK variant — glow focus */
.input-dark:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 1px var(--color-accent), 0 0 12px color-mix(in srgb, var(--color-accent) 30%, transparent);
}
```

---

## 3. Form Submit — Success / Error States

```js
// HTML: <form id="contact-form"> <button class="btn" type="submit">Sūtīt</button> </form>

const form = document.getElementById('contact-form');
const btn  = form.querySelector('[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  btn.disabled = true;
  btn.textContent = 'Sūta...';
  btn.classList.add('btn--loading');

  try {
    await fetch('/api/contact', { method: 'POST', body: new FormData(form) });
    btn.textContent = '✓ Nosūtīts';
    btn.classList.remove('btn--loading');
    btn.classList.add('btn--success');
    setTimeout(() => {
      btn.textContent = 'Sūtīt';
      btn.classList.remove('btn--success');
      btn.disabled = false;
    }, 3000);
  } catch {
    btn.textContent = '✗ Kļūda — mēģini vēlreiz';
    btn.classList.remove('btn--loading');
    btn.classList.add('btn--error');
    btn.disabled = false;
  }
});
```

```css
.btn--success { background: #16A34A; border-color: #16A34A; }
.btn--error   { background: #DC2626; border-color: #DC2626; }
.btn--loading { opacity: 0.7; cursor: wait; }

/* Shake animation uz error */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60%  { transform: translateX(-4px); }
  40%, 80%  { transform: translateX(4px); }
}
.btn--error { animation: shake 400ms ease; }
```

---

## 4. Toast / Notification

```js
function showToast(message, type = 'info') {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Accessible: no animation, just appear
    const t = Object.assign(document.createElement('div'), {
      className: `toast toast--${type}`, textContent: message
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
    return;
  }

  const toast = Object.assign(document.createElement('div'), {
    className: `toast toast--${type}`, textContent: message
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3500);
}
```

```css
.toast {
  position: fixed;
  bottom: 24px; right: 24px;
  padding: 12px 20px;
  background: var(--color-text);
  color: var(--color-bg);
  border-radius: var(--radius-md);
  font-size: 14px;
  transform: translateY(16px);
  opacity: 0;
  transition: transform 250ms ease, opacity 250ms ease;
  z-index: 9999;
  max-width: 320px;
}
.toast--visible   { transform: translateY(0); opacity: 1; }
.toast--success   { background: #16A34A; }
.toast--error     { background: #DC2626; }
```

---

## 5. Link Hover Underline Animation

```css
/* Slide-in underline — no kreisās */
.nav__link, .footer__link {
  position: relative;
  text-decoration: none;
}
.nav__link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 1px;
  background: currentColor;
  transition: width 200ms ease;
}
.nav__link:hover::after { width: 100%; }
```

```css
/* SWISS_GRID / NEO_BRUTALIST: instant swap, nav smooth */
.nav__link-brutal::after {
  transition: none; /* instant */
}
```

---

## 6. Checkbox / Toggle

```css
/* Custom checkbox */
.checkbox {
  appearance: none;
  width: 18px; height: 18px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease;
  position: relative;
}
.checkbox:checked {
  background: var(--color-accent);
  border-color: var(--color-accent);
}
.checkbox:checked::after {
  content: '';
  position: absolute;
  top: 2px; left: 5px;
  width: 5px; height: 9px;
  border: 2px solid white;
  border-top: none; border-left: none;
  transform: rotate(45deg);
}
```

```css
/* Toggle switch */
.toggle { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
.toggle__track {
  width: 44px; height: 24px;
  background: var(--color-border);
  border-radius: 12px;
  position: relative;
  transition: background 200ms ease;
}
.toggle__thumb {
  position: absolute;
  top: 3px; left: 3px;
  width: 18px; height: 18px;
  border-radius: 50%;
  background: white;
  transition: transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
input:checked + .toggle__track { background: var(--color-accent); }
input:checked + .toggle__track .toggle__thumb { transform: translateX(20px); }
```

---

## 7. Skeleton Loading

```css
/* Aizstāj attēlus/tekstu kamēr dati ielādējas */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-surface) 25%,
    color-mix(in srgb, var(--color-surface) 60%, var(--color-muted)) 50%,
    var(--color-surface) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}
@keyframes skeleton-shimmer {
  from { background-position: 200% center; }
  to   { background-position: -200% center; }
}

/* prefers-reduced-motion: bez animācijas */
@media (prefers-reduced-motion: reduce) {
  .skeleton { animation: none; background: var(--color-surface); }
}
```

---

## 9. Magnetic Button

**Kad:** TECH_DARK · PREMIUM hero CTA · EDITORIAL
**Aizliegts:** CONVERSION (notraucē klikšķu) · NEO_BRUTALIST (anti-smooth)

```js
function initMagneticButtons(selector, strength = 0.3) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll(selector).forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'transform 150ms ease';
    });
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width  / 2)) * strength;
      const dy = (e.clientY - (rect.top  + rect.height / 2)) * strength;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 300ms ease';
      btn.style.transform = '';
    });
  });
}

// Lietošana: initMagneticButtons('.btn-primary', 0.3);
// strength: 0.2 = subtils · 0.4 = izteikts
```

---

## 10. Border Scan

**Kad:** TECH_DARK · PREMIUM · kartes un pogas
**Efekts:** Apmales izgaismojums apstaigā elementu ap perimetru uz hover

```css
/* Prasa @property — Chrome 85+, Firefox 128+, Safari 15.4+ */
@property --scan-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.border-scan {
  position: relative;
  isolation: isolate;
}
.border-scan::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--scan-angle),
    transparent 0deg 260deg,
    var(--color-accent) 260deg 300deg,
    transparent 300deg 360deg
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  padding: 1px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 200ms ease;
}
.border-scan:hover::after {
  opacity: 1;
  animation: border-scan-rotate 800ms linear forwards;
}
@keyframes border-scan-rotate {
  from { --scan-angle: 0deg; }
  to   { --scan-angle: 360deg; }
}
```

---

## 11. Progress Shimmer

**Kad:** AI Engine loading · form submit gaidīšana · file upload
**Atšķiras no Skeleton:** Skeleton = saturs vēl nav ielādēts. Progress Shimmer = process aktīvi notiek.

```html
<div class="progress-bar">
  <div class="progress-fill" id="prog" style="width: 0%"></div>
</div>
```

```css
.progress-bar {
  width: 100%;
  height: 3px;
  background: color-mix(in srgb, var(--color-accent) 20%, transparent);
  border-radius: 2px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 2px;
  transition: width 300ms ease;
  position: relative;
}
.progress-fill::after {
  content: '';
  position: absolute;
  top: 0; left: -60%;
  width: 40%; height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.55),
    transparent
  );
  animation: progress-shimmer 1.2s ease infinite;
}
@keyframes progress-shimmer {
  from { left: -60%; }
  to   { left: 160%; }
}
@media (prefers-reduced-motion: reduce) {
  .progress-fill::after { display: none; }
}
```

```js
function setProgress(el, pct) {
  el.style.width = Math.min(100, Math.max(0, pct)) + '%';
  if (pct >= 100) {
    setTimeout(() => {
      const bar = el.closest('.progress-bar');
      bar.style.transition = 'opacity 400ms ease';
      bar.style.opacity = '0';
    }, 300);
  }
}
// setProgress(document.getElementById('prog'), 75);
```

---

## 12. Scroll Progress Bar

**Kad:** Garās lapas (scroll_storytelling, editorial_story, magazine) — lietotājs zina cik tālu ir ticis.
**Efekts:** Plāna josla lapas augšā (vai apakšā) kas uzpildās atbilstoši scroll pozīcijai.
**Source:** drinksom.eu — augšējā krāsainā josla

```html
<div class="scroll-progress" id="scrollProgress" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
```

```css
.scroll-progress {
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  width: 0%;
  background: var(--color-accent);
  z-index: 9999;
  pointer-events: none;
  transition: width 50ms linear;  /* Smooth bet neseko per-frame */
  transform-origin: left center;
}

/* Variants — gradient josla */
.scroll-progress--gradient {
  background: linear-gradient(
    90deg,
    var(--color-accent) 0%,
    color-mix(in srgb, var(--color-accent) 60%, var(--color-accent-light)) 100%
  );
}

/* Variants — apakšā */
.scroll-progress--bottom {
  top: auto;
  bottom: 0;
}
```

```js
function initScrollProgress(selector = '#scrollProgress') {
  const bar = document.querySelector(selector);
  if (!bar) return;

  let ticking = false;

  function update() {
    const scrolled  = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;

    bar.style.width = pct.toFixed(2) + '%';
    bar.setAttribute('aria-valuenow', Math.round(pct));
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update(); // Initial state
}

// initScrollProgress('#scrollProgress');
```

---

## 13. Mouse 3D Product Tilt

**Kad:** bold_wellness · LUXURY · PREMIUM — produkta hero vai sticky sekcijā. Pudele/produkts "seko" pelei.
**Efekts:** CSS `perspective` + `rotateX/Y` mainās atbilstoši peles pozīcijai. Smooth un fizisks sajūta.
**Atšķiras no Magnetic Button:** Magnetic = translate XY. 3D Tilt = perspektīvas rotācija.
**Source:** drinksom.eu — pudeles hero sekcija (WebGL versija — šeit vanilla CSS/JS implementācija)

```css
.tilt-container {
  perspective: 800px;          /* Dziļuma sajūta — mazāks = dramatiskāks */
  perspective-origin: center center;
}
.tilt-element {
  will-change: transform;
  transform-style: preserve-3d;
  transition: transform 120ms ease-out;  /* Smooth bet ātrs reaģē */
}
.tilt-element.is-resetting {
  transition: transform 600ms cubic-bezier(0.19, 1, 0.22, 1); /* Lēna atgriešanās */
}
```

```js
function initMouseTilt(containerSelector, elementSelector, options = {}) {
  const {
    maxRotate    = 12,     // grādi — max rotācija katrā asī
    perspective  = 800,    // px — perspektīvas dziļums
    smoothing    = 0.12,   // 0.05–0.2: zemāks = gludāks (vairāk lag)
    resetOnLeave = true
  } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll(containerSelector).forEach(container => {
    const el = container.querySelector(elementSelector) || container;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let isInside = false;
    let rafId = null;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
      currentX = lerp(currentX, targetX, smoothing);
      currentY = lerp(currentY, targetY, smoothing);

      el.style.transform =
        `rotateY(${currentX.toFixed(3)}deg) rotateX(${(-currentY).toFixed(3)}deg)`;

      if (isInside || Math.abs(currentX) > 0.05 || Math.abs(currentY) > 0.05) {
        rafId = requestAnimationFrame(animate);
      }
    }

    container.addEventListener('mousemove', (e) => {
      const rect   = container.getBoundingClientRect();
      const normX  = (e.clientX - rect.left)  / rect.width  - 0.5;   // -0.5 → +0.5
      const normY  = (e.clientY - rect.top)   / rect.height - 0.5;

      targetX = normX * maxRotate * 2;
      targetY = normY * maxRotate * 2;

      if (!isInside) {
        isInside = true;
        el.classList.remove('is-resetting');
        cancelAnimationFrame(rafId);
        animate();
      }
    });

    container.addEventListener('mouseleave', () => {
      isInside = false;
      if (resetOnLeave) {
        targetX = 0;
        targetY = 0;
        el.classList.add('is-resetting');
        animate();
      }
    });
  });
}

// Lietošana:
// initMouseTilt('.product-hero', '.product-bottle', { maxRotate: 10, smoothing: 0.08 });
// initMouseTilt('.hero__visual', 'img', { maxRotate: 15 });
```

```html
<!-- HTML struktūra -->
<div class="product-hero tilt-container">
  <img src="bottle.png" alt="Product" class="tilt-element product-bottle">
</div>
```

**Varianti:**
- `maxRotate: 8` — subtils, premium feel
- `maxRotate: 15` — dramatisks, interaktīvs
- `smoothing: 0.06` — "floaty", organiskāks
- `smoothing: 0.15` — ātrs, enerģisks

---

## 8. Intensity pēc speciālista

| Speciālists | Button hover | Focus ring | Toast | Link underline |
|-------------|-------------|------------|-------|----------------|
| PREMIUM | subtle lift (-2px) | soft glow | slide-up | smooth 200ms |
| CORPORATE | minimal (-1px) | thin ring | slide-up | smooth 200ms |
| CONVERSION | scale(1.03) | accent ring | instant | smooth 150ms |
| NEO_BRUTALIST | press (solid shadow) | 2px border shift | instant | none vai instant |
| TECH_DARK | glow border | neon glow | slide-up | smooth 200ms |
| ORGANIC | gentle lift (-3px) | soft organic | slide-up | smooth 300ms |
| EDITORIAL | minimal | thin elegant | fade | smooth 250ms |
| LUXURY | ultra-slow (-2px, 400ms) | elegant thin | fade slow | 300ms |
| PLAYFUL | spring bounce | colorful ring | bounce in | instant wipe |
| SWISS_GRID | instant color swap | 2px border | instant | none |

---

## 14. Accordion Smooth Expand

**Use case:** FAQ sekcijas, feature saraksti, product specs — visur kur ir atvērt/aizvērt loģika
**Trigger:** Click
**Behavior:** Elementa saturs stiepjas un saraujas ar `max-height` animāciju. Saturs nav "klipēts" — tas smuki izplūst. Ikona rotējas 180° norādot stāvokli.

```html
<div class="accordion">
  <div class="accordion__item">
    <button class="accordion__trigger" aria-expanded="false">
      <span>Jautājums vai virsraksts?</span>
      <svg class="accordion__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </svg>
    </button>
    <div class="accordion__body" hidden>
      <div class="accordion__content">
        <p>Atbilde vai saturs šeit. Var saturēt HTML elementus.</p>
      </div>
    </div>
  </div>
  <!-- × N --></div>
```

```css
.accordion__item {
  border-bottom: 1px solid var(--color-border);
}

.accordion__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text);
  font-size: 1rem;
  text-align: left;
  gap: 16px;
}
.accordion__trigger:hover {
  color: var(--color-accent);
}

.accordion__icon {
  flex-shrink: 0;
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
.accordion__trigger[aria-expanded="true"] .accordion__icon {
  transform: rotate(180deg);
}

/* Smagākais darbs — smooth max-height */
.accordion__body {
  overflow: hidden;
  max-height: 0;
  transition: max-height 350ms cubic-bezier(0.4, 0, 0.2, 1);
}
.accordion__body.is-open {
  /* max-height JS iestata dinamiski */
}
/* Padding animācijai — ne uz body, bet uz content wrapper */
.accordion__content {
  padding-bottom: 20px;
  opacity: 0;
  transform: translateY(-8px);
  transition:
    opacity  280ms ease 50ms,
    transform 280ms ease 50ms;
}
.accordion__body.is-open .accordion__content {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .accordion__body   { transition: none; }
  .accordion__content { transition: none; opacity: 1; transform: none; }
  .accordion__icon   { transition: none; }
}
```

```js
function initAccordion(selector, config = {}) {
  const {
    allowMultiple = false, // true → var būt atvērti vairāki vienlaicīgi
    defaultOpen   = null   // 0-based index vai null
  } = config;

  const accordions = document.querySelectorAll(selector);

  accordions.forEach(accordion => {
    const items = accordion.querySelectorAll('.accordion__item');

    function openItem(item) {
      const trigger = item.querySelector('.accordion__trigger');
      const body    = item.querySelector('.accordion__body');
      const content = item.querySelector('.accordion__content');
      if (!trigger || !body) return;

      trigger.setAttribute('aria-expanded', 'true');
      body.removeAttribute('hidden');
      // Izmērīt saturu PĒC hidden noņemšanas
      const fullHeight = content ? content.scrollHeight + 20 : body.scrollHeight; // +20 padding
      body.style.maxHeight = fullHeight + 'px';
      body.classList.add('is-open');
    }

    function closeItem(item) {
      const trigger = item.querySelector('.accordion__trigger');
      const body    = item.querySelector('.accordion__body');
      if (!trigger || !body) return;

      trigger.setAttribute('aria-expanded', 'false');
      body.style.maxHeight = '0';
      body.classList.remove('is-open');

      // Slēpt no DOM pēc animācijas (pieejamībai)
      body.addEventListener('transitionend', () => {
        if (!body.classList.contains('is-open')) body.setAttribute('hidden', '');
      }, { once: true });
    }

    items.forEach((item, idx) => {
      const trigger = item.querySelector('.accordion__trigger');
      if (!trigger) return;

      // Default open
      if (defaultOpen === idx) openItem(item);

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';

        if (!allowMultiple) {
          items.forEach(i => {
            if (i !== item) closeItem(i);
          });
        }

        isOpen ? closeItem(item) : openItem(item);
      });
    });
  });
}

// initAccordion('.accordion');
// initAccordion('.faq-accordion', { allowMultiple: true, defaultOpen: 0 });
```

**Noteikumi:**
- `max-height` animācija: JS iestata reālo scrollHeight — nav "maģiskas" lielas vērtības (kas rada aizkavi)
- `hidden` atribūts: pieejamībai (screen readers ielasīs kā slēptu) — JS noņem pirms atvēršanas
- `allowMultiple: false` — standarts FAQ; `true` — feature/spec sarakstiem
- Padding uz `.accordion__content`, ne uz `.accordion__body` — apiet transition artefaktus
- Kombinē ar `Q1` section pattern `conversion_landing` + `saas_standard` layoutos

---

## Rules

- Katrai micro-interaction max duration: **200ms** (izņemot LUXURY: 400ms)
- Nekad animēt `width`, `height`, `margin` — tikai `transform` + `opacity` + `box-shadow`
- `prefers-reduced-motion`: hover efekti var palikt, bet scroll/toast animācijas — disabled
- Nav vairāk par **1 micro-interaction vienlaicīgi** uz viena elementa
- Feedback jābūt **momentānam** — lietotājs nedrīkst gaidīt

---

## 6. UI Blink Highlight (Grid Atelier)

**Use case:** Design tool / inspect aesthetic — hover uz kartītes simulē "select" stāvokli
**Trigger:** `:hover` — CSS only
**Source:** 2026 design agency trend · system_dashboard.md Variant 2 (Grid Atelier)

```css
@keyframes blinkHighlight {
  0%, 100% { outline-color: transparent; box-shadow: none; }
  25%, 75%  { outline-color: #0047FF; box-shadow: 0 0 0 3px rgba(0,71,255,0.12); }
}
.card--atelier {
  outline: 1px solid transparent;
  transition: background 200ms;
}
.card--atelier:hover {
  animation: blinkHighlight 600ms ease-out forwards;
  outline: 1px solid #0047FF;
  background: #F7F9FA;
}
```

**Krāsu mainīšana:** Nomainīt `#0047FF` uz cita stila akcentkrāsu. Darbojas uz jebkura `--color-accent-2`.
**Noteikums:** `forwards` — animācija apstājas galīgajā stāvoklī (outline paliek). Kad hover beidzas — izzūd dabiski caur CSS transition.

---

## 7. Glow Hover Button

Poga ar kustīgu glow spot kas seko hover kustībai — `radial-gradient` translācija:

```html
<button class="btn-cta">
  <span class="btn-cta__label">Start a project</span>
  <span class="btn-cta__glow" aria-hidden="true"></span>
</button>
```

```css
.btn-cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.95rem 1.9rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(120deg, #5e33ff, #71faff);
  color: #020617;
  font-weight: 600;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.4);
  transition:
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1),
    box-shadow 180ms,
    filter 180ms;
}
.btn-cta__label { position: relative; z-index: 1; }
.btn-cta__glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 0% 0%,
    rgba(255, 255, 255, 0.55),
    transparent 55%
  );
  opacity: 0;
  transform: translateX(-40%);
  transition: opacity 260ms, transform 260ms;
  pointer-events: none;
}
.btn-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 40px rgba(37, 99, 235, 0.55);
  filter: brightness(1.05);
}
.btn-cta:hover .btn-cta__glow {
  opacity: 1;
  transform: translateX(10%);
}
.btn-cta:active {
  transform: translateY(0);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.6);
}
```

**Izmantot ar:** spatial_depth.md · soft_motion_ai.md

---

## 8. Loading + Success Button

3 stāvokļu poga: default → loading (spinner) → success (✓) → reset pēc 3s:

```html
<button class="btn-submit" id="projectSubmit">
  <span class="btn-submit__text">Send brief</span>
  <span class="btn-submit__icon" aria-hidden="true">✓</span>
  <span class="btn-submit__spinner" aria-hidden="true"></span>
</button>
```

```css
.btn-submit {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.8rem;
  border-radius: 999px;
  border: 1px solid #0f172a;
  background: #0f172a;
  color: #f9fafb;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: background 250ms, border-color 250ms;
}
.btn-submit__icon {
  opacity: 0;
  transform: scale(0.2);
  transition: opacity 160ms, transform 160ms;
}
.btn-submit__spinner {
  width: 1rem;
  height: 1rem;
  border-radius: 999px;
  border: 2px solid rgba(248, 250, 252, 0.3);
  border-top-color: #f8fafc;
  animation: btnSpin 900ms linear infinite;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 120ms, transform 120ms;
}
.btn-submit--loading .btn-submit__spinner {
  opacity: 1;
  transform: scale(1);
}
.btn-submit--success {
  background: #16a34a;
  border-color: #14532d;
}
.btn-submit--success .btn-submit__icon {
  opacity: 1;
  transform: scale(1);
}
@keyframes btnSpin {
  to { transform: rotate(360deg); }
}
```

```js
const submitBtn = document.getElementById("projectSubmit");

submitBtn.addEventListener("click", () => {
  if (submitBtn.classList.contains("btn-submit--loading")) return;

  submitBtn.classList.add("btn-submit--loading");

  setTimeout(() => {
    submitBtn.classList.remove("btn-submit--loading");
    submitBtn.classList.add("btn-submit--success");
    submitBtn.querySelector(".btn-submit__text").textContent = "Brief received";

    setTimeout(() => {
      submitBtn.classList.remove("btn-submit--success");
      submitBtn.querySelector(".btn-submit__text").textContent = "Send brief";
    }, 3000);
  }, 1500);
});
```

**Noteikumi:**
- Guard `if (classList.contains('loading')) return` — novērš dubultu klikšķi
- Reset pēc 3000ms → atgriežas default stāvoklī
- Teksta maiņa (`"Brief received"`) papildina vizuālo feedback ar vārdiem

---

## 9. Form Success Panel

Forma pazūd, parādās success panel ar smooth animāciju:

```html
<form class="brief-form" id="briefForm">
  <!-- form lauki -->
  <button class="btn-submit" type="submit">
    <span class="btn-submit__text">Send brief</span>
  </button>
</form>

<div class="form-success" id="briefSuccess" aria-hidden="true" role="status">
  <p class="form-success__title">Thanks, we got your brief.</p>
  <p class="form-success__text">We'll review it within 24 hours and send you a tailored proposal.</p>
</div>
```

```css
.form-success {
  max-width: 30rem;
  padding: 1rem 1.1rem;
  border-radius: 0.9rem;
  background: #ecfdf3;
  color: #14532d;
  border: 1px solid #bbf7d0;
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}
.form-success--visible {
  animation: formSuccessIn 260ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
  pointer-events: auto;
}
.form-success__title {
  font-weight: 600;
  margin-bottom: 0.35rem;
}
@keyframes formSuccessIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

```js
const form = document.getElementById("briefForm");
const successPanel = document.getElementById("briefSuccess");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.style.display = "none";
  successPanel.classList.add("form-success--visible");
  successPanel.setAttribute("aria-hidden", "false");
});
```

**Noteikumi:**
- `aria-hidden="true"` sākotnēji → `false` pēc parādīšanas (screen readers)
- `role="status"` — live region, screen readers automātiski nolasa
- `pointer-events: none` → `auto` — novērš klikšķus uz neredzama paneļa
- Reālos projektos: pirms `form.style.display = "none"` — await fetch() API kalls
