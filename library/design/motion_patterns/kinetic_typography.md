# Motion Pattern: Kinetic Typography

Teksts kā vizuālais elements — kustība komunicē tikpat daudz kā saturs.
Vanilla JS + CSS. Nav GSAP, nav bibliotēkas.

**Kad izmantot:** EDITORIAL · LUXURY · TECH_DARK · PLAYFUL hero sekcijās
**Aizliegts uz:** CONVERSION (ātrums > teatralitāte) · CORPORATE body tekstā

---

## KT1: Character Split Reveal
**Efekts:** H1 burti ienāk pa vienam no apakšas
**Izmantošana:** EDITORIAL hero, luxury brand statement
**Tone:** premium, measured, cinematic

```css
/* Wrapper slen katram burtam */
.kt-char {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
}
.kt-char span {
  display: inline-block;
  transform: translateY(110%);
  opacity: 0;
  transition: transform 0.7s cubic-bezier(0.76, 0, 0.24, 1),
              opacity 0.7s ease;
}
.kt-char.is-visible span {
  transform: translateY(0);
  opacity: 1;
}
/* Stagger caur JS delay */
```

```js
function initCharSplit(selector, options = {}) {
  const {
    delay = 0,
    stagger = 55,        // ms starp burtiem
    ease = 'cubic-bezier(0.76, 0, 0.24, 1)',
    duration = 700,
    triggerOnScroll = true
  } = options;

  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  elements.forEach(el => {
    const text = el.textContent;
    el.innerHTML = text
      .split('')
      .map((char, i) => {
        const space = char === ' ' ? '&nbsp;' : char;
        return `<span class="kt-char" style="transition-delay:${delay + i * stagger}ms">
                  <span>${space}</span>
                </span>`;
      })
      .join('');

    if (triggerOnScroll) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.kt-char').forEach(c => c.classList.add('is-visible'));
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.2 });
      observer.observe(el);
    } else {
      // Tūlītēja aktivizācija (lapas ielāde)
      requestAnimationFrame(() => {
        el.querySelectorAll('.kt-char').forEach(c => c.classList.add('is-visible'));
      });
    }
  });
}

// Lietošana:
// initCharSplit('.hero__title', { delay: 200, stagger: 45 });
// initCharSplit('.hero__title', { triggerOnScroll: false }); // hero ielādē tūlīt
```

---

## KT2: Word Stagger Reveal
**Efekts:** Vārdi ienāk secīgi ar fade + slide
**Izmantošana:** Hero subheadline, brand tagline, pull quotes
**Tone:** storytelling, organic, human

```css
.kt-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.kt-word.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

```js
function initWordStagger(selector, options = {}) {
  const { stagger = 80, delay = 0 } = options;

  document.querySelectorAll(selector).forEach(el => {
    const words = el.textContent.split(' ');
    el.innerHTML = words
      .map((word, i) =>
        `<span class="kt-word" style="transition-delay:${delay + i * stagger}ms">${word}</span>`
      )
      .join(' ');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.kt-word').forEach(w => w.classList.add('is-visible'));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(el);
  });
}

// Lietošana:
// initWordStagger('.hero__sub', { stagger: 60, delay: 400 });
```

### KT2 Variant: Overflow Clip Slide-Up (SOM stils)

**Atšķirība:** Katrs vārds ietīts `overflow:hidden` konteinerā — vārds slidē no apakšas un nav redzams pirms animācijas. Tīrāks, bez opacity fade.
**Avots:** drink.som — `.anim-word` klase
**Tone:** physical, bold, clean

```css
/* Katrs vārds tiek ietīts .kt-word-wrap konteinerā */
.kt-word-wrap {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  /* Svarīgi: line-height sakrīt ar fonta izmēru */
}
.kt-word-clip {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.7s cubic-bezier(0.19, 1, 0.22, 1);
}
.kt-word-clip.is-visible {
  transform: translateY(0%);
}
```

```js
function initWordClipStagger(selector, options = {}) {
  const { stagger = 70, delay = 0 } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll(selector).forEach(el => {
      el.querySelectorAll('.kt-word-clip').forEach(w => w.classList.add('is-visible'));
    });
    return;
  }

  document.querySelectorAll(selector).forEach(el => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words
      .map((word, i) =>
        `<span class="kt-word-wrap">
           <span class="kt-word-clip" style="transition-delay:${delay + i * stagger}ms">${word}</span>
         </span>`
      )
      .join(' ');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.kt-word-clip').forEach(w => w.classList.add('is-visible'));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
  });
}

// Lietošana:
// initWordClipStagger('.hero__title', { stagger: 60, delay: 0 });
// initWordClipStagger('.section__heading', { stagger: 80, delay: 200 });
```

---

## KT3: Text Scramble (Glitch)
**Efekts:** Teksts "dekodējas" — random burti → īstie burti
**Izmantošana:** TECH_DARK hero, developer tools
**Tone:** technical, cryptic, digital

```js
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise(resolve => this.resolve = resolve);
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      this.queue.push({ from, to, start, end });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span class="kt-scramble-char">${char}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

// CSS papildus:
// .kt-scramble-char { color: var(--color-accent); opacity: 0.6; }

// Lietošana:
// const fx = new TextScramble(document.querySelector('.hero__title'));
// fx.setText('Deployed in seconds.');
// // Vai loop ar vairākiem tekstiem:
// const phrases = ['Ship faster.', 'Scale globally.', 'Zero config.'];
// let counter = 0;
// const next = () => {
//   fx.setText(phrases[counter]).then(() => {
//     setTimeout(next, 2800);
//   });
//   counter = (counter + 1) % phrases.length;
// };
// next();
```

```css
.kt-scramble-char {
  color: var(--color-accent);
  opacity: 0.5;
}
```

---

## KT4: Clip-Path Text Reveal (Wipe)
**Efekts:** Teksts "atklājas" no kreisās/labās puses kā logu aizkars
**Izmantošana:** EDITORIAL hero headline, section headings
**Tone:** editorial, cinematic, deliberate

```css
.kt-wipe {
  overflow: hidden;
}
.kt-wipe-inner {
  display: block;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1);
}
.kt-wipe.is-visible .kt-wipe-inner {
  clip-path: inset(0 0% 0 0);
}

/* Stagger rindām */
.kt-wipe:nth-child(1) .kt-wipe-inner { transition-delay: 0ms; }
.kt-wipe:nth-child(2) .kt-wipe-inner { transition-delay: 120ms; }
.kt-wipe:nth-child(3) .kt-wipe-inner { transition-delay: 240ms; }
```

```js
function initWipeReveal(selector) {
  document.querySelectorAll(selector).forEach(el => {
    // Wrap content
    const content = el.innerHTML;
    el.classList.add('kt-wipe');
    el.innerHTML = `<span class="kt-wipe-inner">${content}</span>`;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });
    observer.observe(el);
  });
}

// Lietošana — katrai rindai atsevišķi (HTML struktūra):
// <h2>
//   <span class="wipe-line">First line of</span>
//   <span class="wipe-line">heading text</span>
// </h2>
// initWipeReveal('.wipe-line');
```

---

## KT5: Scroll-Linked Text Scale
**Efekts:** H1 palielinās/samazinās scrollojot — teksts "dzīvo" kopā ar scroll
**Izmantošana:** EDITORIAL pilnekrāna hero
**Tone:** immersive, editorial, modern

```js
function initScrollScale(selector, options = {}) {
  const {
    scaleStart = 1,
    scaleEnd = 0.7,
    opacityEnd = 0,
    scrollRange = 0.4   // 0–1, fraction of viewport
  } = options;

  const el = document.querySelector(selector);
  if (!el) return;

  let ticking = false;

  function update() {
    const scrolled = window.scrollY;
    const vh = window.innerHeight;
    const progress = Math.min(scrolled / (vh * scrollRange), 1);

    const scale = scaleStart - (scaleStart - scaleEnd) * progress;
    const opacity = 1 - progress * (1 - opacityEnd);

    el.style.transform = `scale(${scale.toFixed(4)})`;
    el.style.opacity = opacity.toFixed(4);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

// Lietošana:
// initScrollScale('.hero__title', { scaleStart: 1, scaleEnd: 0.75, scrollRange: 0.5 });
```

---

## KT6: Typewriter
**Efekts:** Teksts "rakstās" burts pēc burta ar kursoru
**Izmantošana:** TECH_DARK terminal-style lapas, hero subtext
**Tone:** technical, authentic, terminal

```js
function initTypewriter(selector, options = {}) {
  const {
    speed = 45,          // ms per char
    deleteSpeed = 25,
    pauseAfter = 2000,
    loop = true,
    cursor = true,
    texts = null         // array of strings to cycle through
  } = options;

  const els = document.querySelectorAll(selector);
  els.forEach(el => {
    const originalText = texts || [el.textContent.trim()];
    el.textContent = '';
    if (cursor) el.classList.add('kt-typewriter');

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = originalText[textIndex];

      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let wait = isDeleting ? deleteSpeed : speed;

      if (!isDeleting && charIndex === current.length) {
        if (!loop && textIndex === originalText.length - 1) return;
        wait = pauseAfter;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % originalText.length;
      }

      setTimeout(type, wait);
    }

    // Start on IntersectionObserver
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { type(); observer.unobserve(el); }
      });
    });
    observer.observe(el);
  });
}
```

```css
.kt-typewriter::after {
  content: '|';
  animation: kt-blink 1s step-end infinite;
  color: var(--color-accent);
  margin-left: 2px;
}
@keyframes kt-blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
```

---

## KT7: Alphabet Cycle Reveal
**Efekts:** Katrs burts secīgi šķērso alfabētu (A→B→C→...→Z) un apstājas pie pareizā burta. Tīrāks un cinematiskāks par KT3 (random glitch) — tas jūtas kā "locking in" uz vērtību.
**Izmantošana:** EDITORIAL · bold_wellness hero headline, product section reveals
**Tone:** precise, cinematic, performance — katrs burts "nopelna" savu pozīciju
**Source:** drinksom.eu — heading reveal efekts

```js
function initAlphabetCycle(selector, options = {}) {
  const {
    delay     = 0,
    stagger   = 60,    // ms starp burtiem
    cycleSpeed = 40,   // ms uz vienu alfabēta soli
    uppercase = true
  } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll(selector).forEach(el => el.style.opacity = 1);
    return;
  }

  const ALPHA = uppercase
    ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    : 'abcdefghijklmnopqrstuvwxyz';

  document.querySelectorAll(selector).forEach(el => {
    const original = el.textContent.trim();
    el.style.opacity = '1';

    // Sadalīt burtus spans
    el.innerHTML = original
      .split('')
      .map((char, i) => {
        if (char === ' ') return '<span class="kta-char">&nbsp;</span>';
        return `<span class="kta-char" data-char="${char}" data-index="${i}">${char}</span>`;
      })
      .join('');

    el.querySelectorAll('.kta-char[data-char]').forEach((span, i) => {
      const target = span.dataset.char;
      const isLower = target === target.toLowerCase();
      const alpha = isLower ? ALPHA.toLowerCase() : ALPHA;
      const targetIdx = alpha.indexOf(target.toUpperCase()) !== -1
        ? alpha.toUpperCase().indexOf(target.toUpperCase())
        : -1;

      if (targetIdx === -1) return; // Cipari/simboli — izlaist

      setTimeout(() => {
        let step = 0;
        span.textContent = alpha[0];

        const interval = setInterval(() => {
          step++;
          if (step > targetIdx) {
            clearInterval(interval);
            span.textContent = target;
            span.classList.add('kta-locked');
            return;
          }
          span.textContent = alpha[step % alpha.length];
        }, cycleSpeed);

      }, delay + i * stagger);
    });
  });
}

// Lietošana:
// initAlphabetCycle('.hero__title', { stagger: 50, cycleSpeed: 35 });
// initAlphabetCycle('.section__heading', { delay: 200, stagger: 70 });
```

```css
.kta-char {
  display: inline-block;
  transition: color 100ms ease;
}
.kta-char:not(.kta-locked) {
  color: var(--color-muted);   /* Burts "ceļā" = pelēks */
}
.kta-locked {
  color: inherit;              /* Nofiksēts = pilna krāsa */
}
```

```js
// Scroll trigger versija (aktivizē kad redzams):
function initAlphabetCycleOnScroll(selector, options = {}) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        initAlphabetCycle('#' + entry.target.id || selector, options);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(selector).forEach(el => {
    // Pirms redzams — padara neredzamu
    el.style.opacity = '0';
    // Vai izmanto visibility: hidden lai saglabā layout space
    observer.observe(el);
  });
}
// Vieglāk: initAlphabetCycle('selector') ar triggerOnScroll: true opciju
```

---

## Speciālistu kartēšana

| Speciālists | Ieteicamais efekts | Aizliegts |
|-------------|-------------------|-----------|
| EDITORIAL   | KT1 (char split) + KT4 (wipe) | KT3, KT6 |
| LUXURY      | KT4 (wipe) + KT5 (scroll scale) | KT3, KT6 |
| TECH_DARK   | KT3 (scramble) + KT6 (typewriter) | KT1 |
| ORGANIC     | KT2 (word stagger) | KT3, KT6 |
| PLAYFUL     | KT1 (char split, fast) + KT2 | KT3 |
| PREMIUM     | KT2 (word stagger, subtle) | KT3, KT5 |
| CONVERSION  | — (nav) | Visi |
| CORPORATE   | KT2 (minimal) | KT3, KT5, KT6 |
| SWISS_GRID  | KT4 (wipe) | KT3, KT6 |
| NEO_BRUTALIST | KT6 (typewriter, terminal stils) | KT1, KT4, KT5 |
| bold_wellness | KT7 (alphabet cycle) + KT2 Overflow Clip | KT3, KT5 |

---

## Prefers-reduced-motion

**OBLIGĀTS** — visas KT funkcijas jāaptin:

```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  initCharSplit('.hero__title');
  // utt.
}
// Ja reduced → tikai is-visible klase tūlīt, bez animācijas
```
