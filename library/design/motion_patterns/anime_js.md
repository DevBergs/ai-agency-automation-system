# Anime.js v4 — Animāciju bibliotēka

Anime.js v4 ir lightweight (~17kb) JS animāciju bibliotēka ar pilnu JavaScript kontroli, timeline sekvencēm, scroll observeru, spring fiziku un `splitText()`. Izmanto gadījumos, kur CSS animācijas nav pietiekamas.

**Kā importēt (bez bundler):**
```html
<!-- CDN — ES module -->
<script type="module">
  import { animate, createTimeline, createScrollObserver, stagger } from 'https://cdn.jsdelivr.net/npm/animejs@4.3.6/+esm';
</script>

<!-- CDN — globāls (window.anime) -->
<script src="https://cdn.jsdelivr.net/npm/animejs@4.3.6/lib/anime.min.js"></script>
```

**npm:**
```bash
npm install animejs
```
```js
import { animate, createTimeline, stagger } from 'animejs';
```

---

## AJ1: Pamatanimācija — fade + slide

Vienkāršākais ieejas efekts. Aizstāj `IntersectionObserver` + inline CSS pieeju.

```js
import { animate } from 'animejs';

// Vienreizējs reveal
animate('.hero-title', {
  opacity: [0, 1],
  translateY: [24, 0],
  duration: 700,
  easing: 'easeOutQuart'
});

// Ar aizkavi
animate('.hero-sub', {
  opacity: [0, 1],
  translateY: [16, 0],
  duration: 600,
  delay: 200,
  easing: 'easeOutQuart'
});
```

**Salīdzinājums ar vanilla:** Anime.js ietaupa `el.style.cssText` iestatīšanu pirms animācijas — no/to vērtības norāda masīvā `[no, uz]`.

---

## AJ2: Staggered Grid Reveal — kartīšu pakāpeniska parādīšanās

Ideāli bento grid, why-card, step-card sekcijām. Aizstāj `initScrollReveal()` ar elegantu API.

```js
import { animate, stagger } from 'animejs';

animate('.posms-card', {
  opacity: [0, 1],
  translateY: [18, 0],
  duration: 500,
  delay: stagger(80),          // 80ms starp katru
  easing: 'easeOutCubic'
});

// Ar 2D grid stagger (kolonnas + rindas)
animate('.grid-item', {
  opacity: [0, 1],
  scale: [0.94, 1],
  duration: 450,
  delay: stagger(60, { grid: [3, 4], from: 'center' }),
  easing: 'easeOutExpo'
});
```

**Parametri `stagger(value, options)`:**
- `value` — ms starp elementiem
- `grid: [cols, rows]` — 2D sadalījums
- `from: 'first' | 'last' | 'center' | index` — sākumpunkts
- `axis: 'x' | 'y'` — kustības ass

---

## AJ3: Hero Section Timeline

Secīgs hero reveal — logo → h1 → subteksts → poga. Katrs elements ienāk pareizā brīdī.

```js
import { createTimeline } from 'animejs';

const tl = createTimeline({ defaults: { easing: 'easeOutQuart' } });

tl
  .add('.hero-logo',    { opacity: [0, 1], scale: [0.9, 1], duration: 600 })
  .add('.hero h1',      { opacity: [0, 1], translateY: [20, 0], duration: 700 }, '-=200')
  .add('.hero-sub',     { opacity: [0, 1], translateY: [14, 0], duration: 600 }, '-=300')
  .add('.hero-btns',    { opacity: [0, 1], translateY: [10, 0], duration: 500 }, '-=200')
  .add('.hero-scroll',  { opacity: [0, 0.6], duration: 400 }, '-=100');

// Laika nobīde ar '+='  aizstāj aizkavi
// '-=300' = sākt 300ms pirms iepriekšējā beigas (pārklāšanās)
// '+=100' = sākt 100ms PĒC iepriekšējā beigas
```

---

## AJ4: Spring Button Hover

Fiziskās pavasara (spring) easing pogas uz hover — elastīgāk nekā `cubic-bezier`.

```js
import { animate } from 'animejs';

document.querySelectorAll('.btn-p, .btn-s').forEach(btn => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  btn.addEventListener('mouseenter', () => {
    animate(btn, {
      scale: 1.04,
      duration: 400,
      easing: 'spring(1, 90, 12, 0)'
      // spring(mass, stiffness, damping, velocity)
    });
  });

  btn.addEventListener('mouseleave', () => {
    animate(btn, {
      scale: 1,
      duration: 350,
      easing: 'spring(1, 80, 14, 0)'
    });
  });
});
```

**Spring parametri:**
- `mass` — smagums (lielāks = lēnāks)
- `stiffness` — stīvums (lielāks = ātrāks)
- `damping` — amortizācija (lielāks = mazāk atlēkumu)
- `velocity` — sākuma ātrums

---

## AJ5: Scroll-Triggered Reveal (ScrollObserver)

Aizstāj `IntersectionObserver` ar Anime.js natīvo scroll API — precīzāka kontrole ar thresholds.

```js
import { animate, createScrollObserver } from 'animejs';

// Opcija A: atskaņot ienākot viewport
createScrollObserver('.step-card', {
  onEnter: (el) => {
    animate(el, {
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 480,
      easing: 'easeOutCubic'
    });
  }
});

// Opcija B: scroll-linked animācija (% progress)
createScrollObserver('.sec-h2', {
  sync: true,                 // animācija saistīta ar scroll pozīciju
  enter: 'bottom 80%',        // sākt kad elements 80% no loga apakšas
  leave: 'top 20%',
  animation: animate('.sec-h2', {
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 1,              // duration:1 = scroll kontrolē progress
    autoplay: false
  })
});
```

---

## AJ6: splitText — Burti/vārdi animācija

Natīvs Anime.js rīks teksta sadalīšanai. Aizstāj manuālo `<span>` ģenerēšanu.

```js
import { animate, stagger, utils } from 'animejs';
// Piezīme: splitText pieejams kā utils.splitText vai atsevišķs import

// Teksta sadalīšana pa burtiem
const { chars } = utils.splitText('.hero h1');

animate(chars, {
  opacity: [0, 1],
  translateY: [-20, 0],
  delay: stagger(30),         // 30ms starp katru burtu
  duration: 600,
  easing: 'easeOutExpo'
});

// Pa vārdiem (elegantāk virsrakstiem)
const { words } = utils.splitText('.sec-h2');

animate(words, {
  opacity: [0, 1],
  translateX: [-16, 0],
  delay: stagger(60),
  duration: 500,
  easing: 'easeOutQuart'
});
```

---

## AJ7: Number Counter animācija

Animē skaitļus (stats, score, procenti). Piemērots "Why" sekcijas indikatoros.

```js
import { animate } from 'animejs';

// Vienkāršs skaitītājs
const counter = { value: 0 };
animate(counter, {
  value: 87,
  duration: 1800,
  easing: 'easeOutExpo',
  onUpdate: () => {
    document.querySelector('.stat-num').textContent = Math.round(counter.value) + '%';
  }
});

// Vairāki vienlaicīgi
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  const obj = { v: 0 };
  animate(obj, {
    v: target,
    duration: 1600,
    easing: 'easeOutQuart',
    onUpdate: () => { el.textContent = Math.round(obj.v); }
  });
});
```

---

## AJ8: Draggable ar Spring atlaidi

Interaktīvs elements ar fiziku — piesvilkts pēc atlaišanas. Piemēram, "procesa karte" ko var vilkt.

```js
import { createDraggable } from 'animejs';

createDraggable('.draggable-card', {
  releaseMass: 1,
  releaseStiffness: 200,
  releaseDamping: 20,
  releaseVelocity: 1,      // saglabā inerci pēc atlaišanas
  onGrab: (el) => {
    animate(el, { scale: 1.05, duration: 200, easing: 'easeOutQuart' });
  },
  onRelease: (el) => {
    animate(el, { scale: 1, duration: 300, easing: 'spring(1, 100, 20, 0)' });
  }
});
```

---

## Izmantošanas vadlīnijas

| Pattern | Piemērots | Kad NEIZMANTOT |
|---------|-----------|----------------|
| AJ1 Fade+Slide | Visur | — |
| AJ2 Stagger Grid | Bento grid, kartītes | Nav grid — izmantot AJ1 |
| AJ3 Hero Timeline | Hero sekcija | Vienkāršiem hero — lieks |
| AJ4 Spring Button | Premium, Tech stili | CONVERSION (novērš klikšķus) |
| AJ5 ScrollObserver | Garu lapu sadaļas | Īsas lapas — nav nepieciešams |
| AJ6 splitText | Virsraksti, hero H1 | Body teksts, FAQ, gari teksti |
| AJ7 Counter | Stats sekcijas | Nav skaitļu — lieks |
| AJ8 Draggable | Interaktīvi UI elementi | Statiskas lapas |

## `prefers-reduced-motion` aizsargs

**Vienmēr** pirkt animācijas iesaiņot:
```js
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Parādīt elementus bez animācijas
  document.querySelectorAll('.animated').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  return; // Neatstāt animāciju kodu
}
```

## Salīdzinājums ar esošajām pattern bibliotēkām

| Iespēja | Vanilla CSS | `subtle_functional.md` | Anime.js |
|---------|------------|------------------------|----------|
| Scroll trigger | IntersectionObserver | ✓ (manuals) | ✓ (natīvs API) |
| Stagger | CSS `:nth-child` | Ar loop | ✓ (viena rindiņa) |
| Timeline | ❌ | ❌ | ✓ |
| Spring easing | ❌ | ❌ | ✓ |
| Text split | ❌ | ❌ | ✓ |
| Number counter | ❌ | Ar JS | ✓ |
| Draggable | ❌ | ❌ | ✓ |
| Faila izmērs | 0kb | 0kb | ~17kb (min.gz ~6kb) |

**Ieteikums:** Izmantot Anime.js tikai tad, kad nepieciešams timeline, stagger grid, spring vai splitText. Vienkāršiem hover un scroll efektiem — paturēt vanilla CSS/JS.
