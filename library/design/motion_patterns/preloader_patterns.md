# Motion Pattern: Preloader Patterns

**Philosophy:** Preloader ir pirmais zīmola moments. Tas NAV "lūdzu gaidiet" — tas ir experience intro. Tikai premium/bold stiliem; CONVERSION un CORPORATE — nav preloader.
**Izmantot ar:** bold_wellness · dark_magazine · LUXURY · EDITORIAL (premium varianti)
**Aizliegts uz:** CONVERSION · CORPORATE · landing pages (bounce rate!)

---

## PL1: Digit Slot Machine

**Efekts:** Skaitļi 0–9 ritina vertikāli (kā automāts) veidojot procenta indikatoru. Iespaids: tehnoloģisks, precīzs, kinētisks.
**Avots:** drink.som (Next.js + Tailwind)
**Kad:** bold_wellness · TECH_DARK · premium supplement/product zīmoli

```html
<div id="preloader" class="preloader">
  <div class="preloader__counter">
    <div class="preloader__slot" id="digitTens">
      <div class="preloader__column">
        <!-- JS ģenerē: 0–9 divs -->
      </div>
    </div>
    <div class="preloader__slot" id="digitOnes">
      <div class="preloader__column">
        <!-- JS ģenerē: 0–9 divs -->
      </div>
    </div>
    <span class="preloader__percent">%</span>
  </div>
  <div class="preloader__bar">
    <div class="preloader__fill" id="preloaderFill"></div>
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
  gap: 32px;
  transition: opacity 600ms ease, visibility 600ms ease;
}
.preloader.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* Counter */
.preloader__counter {
  display: flex;
  align-items: flex-end;
  gap: 0;
  font-family: var(--font-display);
  font-size: clamp(64px, 12vw, 120px);
  font-weight: 800;
  line-height: 1;
  color: var(--color-text);
  overflow: hidden;
}
.preloader__slot {
  height: 1em;
  overflow: hidden;
}
.preloader__column {
  display: flex;
  flex-direction: column;
  transition: transform 200ms cubic-bezier(0.19, 1, 0.22, 1);
}
.preloader__column div {
  height: 1em;
  display: flex;
  align-items: center;
  justify-content: center;
}
.preloader__percent {
  font-size: 0.4em;
  padding-bottom: 0.15em;
  margin-left: 4px;
  color: var(--color-muted);
}

/* Progress bar */
.preloader__bar {
  width: min(280px, 60vw);
  height: 2px;
  background: color-mix(in srgb, var(--color-text) 15%, transparent);
  border-radius: 2px;
  overflow: hidden;
}
.preloader__fill {
  height: 100%;
  width: 0%;
  background: var(--color-accent);
  border-radius: 2px;
  transition: width 100ms linear;
  position: relative;
}
/* Shimmer uz fill */
.preloader__fill::after {
  content: '';
  position: absolute;
  top: 0; left: -60%;
  width: 40%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
  animation: preloader-shimmer 1s ease infinite;
}
@keyframes preloader-shimmer {
  from { left: -60%; }
  to   { left: 160%; }
}
```

```js
function initPreloader(options = {}) {
  const {
    duration = 2200,  // kopējais laiks ms
    onComplete = null
  } = options;

  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Celt digit kolonnas
  const tenSlot  = document.querySelector('#digitTens .preloader__column');
  const oneSlot  = document.querySelector('#digitOnes .preloader__column');
  const fillEl   = document.getElementById('preloaderFill');

  // Aizpildīt ar cipariem 0-9
  [tenSlot, oneSlot].forEach(slot => {
    if (!slot) return;
    slot.innerHTML = Array.from({ length: 10 }, (_, i) =>
      `<div>${i}</div>`
    ).join('');
  });

  let progress = 0;
  const startTime = performance.now();

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3); // ease-out cubic
  }

  function update(now) {
    const elapsed  = now - startTime;
    const t        = Math.min(elapsed / duration, 1);
    progress       = Math.round(easeOut(t) * 100);

    // Fill bar
    if (fillEl) fillEl.style.width = progress + '%';

    // Digit slots — vertikālā pozīcija
    const tens = Math.floor(progress / 10);
    const ones = progress % 10;
    if (tenSlot) tenSlot.style.transform = `translateY(-${tens * (1 / 10 * 100)}%)`;
    if (oneSlot) oneSlot.style.transform = `translateY(-${ones * (1 / 10 * 100)}%)`;

    if (t < 1) {
      requestAnimationFrame(update);
    } else {
      // Pabeigts — paslēpt preloader
      setTimeout(() => {
        preloader.classList.add('is-hidden');
        preloader.addEventListener('transitionend', () => {
          preloader.remove();
          if (onComplete) onComplete();
        }, { once: true });
      }, 300);
    }
  }

  requestAnimationFrame(update);
}

// Lietošana:
// initPreloader({ duration: 2000, onComplete: () => console.log('ready') });
```

---

## PL2: Sequential Logo Reveal

**Efekts:** Logo elementi (teksts, simbols, tagline) parādās viens pēc otra ar staggeru. Minimālistisks, brand-forward.
**Kad:** EDITORIAL · LUXURY · dark_magazine (kā alternatīva audio gate)
**Tone:** deliberate, branded, cinematic

```html
<div id="preloader" class="preloader preloader--logo">
  <div class="preloader__brand">
    <div class="preloader__logo-mark" id="logoMark">
      <!-- SVG vai PNG logo simbols -->
    </div>
    <div class="preloader__logo-text" id="logoText">BRAND NAME</div>
    <div class="preloader__logo-tag"  id="logoTag">Tagline here</div>
  </div>
</div>
```

```css
.preloader--logo {
  background: var(--color-bg);
}
.preloader__brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}
.preloader__logo-mark,
.preloader__logo-text,
.preloader__logo-tag {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 800ms cubic-bezier(0.19, 1, 0.22, 1),
              transform 800ms cubic-bezier(0.19, 1, 0.22, 1);
}
.preloader__logo-mark.is-visible  { opacity: 1; transform: translateY(0); }
.preloader__logo-text.is-visible  { opacity: 1; transform: translateY(0); transition-delay: 200ms; }
.preloader__logo-tag.is-visible   { opacity: 1; transform: translateY(0); transition-delay: 400ms; }

.preloader__logo-text {
  font-family: var(--font-display);
  font-size: clamp(32px, 6vw, 80px);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--color-text);
}
.preloader__logo-tag {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-muted);
}
```

```js
function initLogoPreloader(options = {}) {
  const { holdDuration = 800, onComplete = null } = options;

  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Secīgi parādīt elementus
  setTimeout(() => {
    document.getElementById('logoMark')?.classList.add('is-visible');
    document.getElementById('logoText')?.classList.add('is-visible');
    document.getElementById('logoTag')?.classList.add('is-visible');
  }, 200);

  // Aizvērt pēc holdDuration
  const total = 200 + 800 + 400 + holdDuration; // stagger + hold
  setTimeout(() => {
    preloader.classList.add('is-hidden');
    preloader.addEventListener('transitionend', () => {
      preloader.remove();
      if (onComplete) onComplete();
    }, { once: true });
  }, total);
}

// initLogoPreloader({ holdDuration: 600 });
```

---

## PL3: Clip-Path Progress Bar (Minimal)

**Efekts:** Tikai progress bar — pilna platuma horizontāla līnija augšā, kas piepildās no kreisās uz labo. Ātra, neuzkrītoša, funkcionāla.
**Kad:** TECH_DARK · CORPORATE (kad preloader nepieciešams tehnisku iemeslu dēļ) · SPA lapu maiņa
**Tone:** minimal, technical, functional

```html
<div id="preloader" class="preloader preloader--minimal">
  <div class="preloader__line" id="preloaderLine"></div>
</div>
```

```css
.preloader--minimal {
  background: var(--color-bg);
  justify-content: flex-start;
  align-items: flex-start;
}
.preloader__line {
  width: 0%;
  height: 3px;
  background: var(--color-accent);
  transition: width 80ms linear;
}
```

```js
function initMinimalPreloader(options = {}) {
  const { duration = 1200, onComplete = null } = options;

  const preloader = document.getElementById('preloader');
  const line      = document.getElementById('preloaderLine');
  if (!preloader || !line) return;

  let start = null;

  function update(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    line.style.width = (progress * 100) + '%';

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      setTimeout(() => {
        preloader.classList.add('is-hidden');
        preloader.addEventListener('transitionend', () => {
          preloader.remove();
          if (onComplete) onComplete();
        }, { once: true });
      }, 200);
    }
  }

  requestAnimationFrame(update);
}
```

---

## Speciālistu kartēšana

| Speciālists | Preloader veids | Ilgums |
|-------------|-----------------|--------|
| bold_wellness (CONVERSION+) | PL1 digit slot | 1800–2200ms |
| dark_magazine (EDITORIAL) | PL2 logo reveal | 2000–3000ms |
| LUXURY | PL2 logo reveal (lēnāks) | 3000–4000ms |
| TECH_DARK | PL1 digit vai PL3 bar | 1200–1800ms |
| EDITORIAL | PL2 vai PL3 | 1500–2500ms |
| PREMIUM | PL3 minimal | 800–1200ms |
| CONVERSION | — (nav preloader) | — |
| CORPORATE | — vai PL3 (tikai tehniski) | 600–800ms |

---

## Rules

- Preloader max duration: **3000ms** (izņemot LUXURY — var līdz 4000ms)
- Vienmēr `preloader.remove()` pēc transition — nav tukšu DOM node
- `prefers-reduced-motion`: atspējot animāciju, bet atstāt preloader DOM (tikai opacity toggle bez transition)
- Nekad preloader uz lapām ar SEO prioritāti (Google crawl nevar gaidīt)
- Real-time progress (PL1) > Faked progress — ja resursi ielādējas, mēri faktisko laiku ar `performance.now()`
- PL1 digit kolonnas: `will-change: transform` uz `.preloader__column` — GPU layer
