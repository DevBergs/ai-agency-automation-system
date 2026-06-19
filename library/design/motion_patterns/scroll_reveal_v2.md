# Motion Pattern: Scroll Reveal v2

**Filozofija:** Redakcionāls reveal — teksts un elementi "parādās" no apakšas ar vārdu stagger delay. Easing `cubic-bezier(0.18, 0.72, 0.24, 1)` rada slight overshoot sajūtu. Nav vienkāršs fade — elements "ienāk ar nodomu".
**Izmantot ar:** neo_editorial.md · luxury_editorial.md · narrative_cinematic.md
**Source:** 2026 NeoEditorial agency trend

---

## 1. Word-by-Word Editorial Reveal

**Use case:** H1/H2 virsraksti — katrs vārds ienāk atsevišķi ar delay
**Trigger:** IntersectionObserver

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
function initWordReveal(selector = '[data-word-reveal]') {
  document.querySelectorAll(selector).forEach(el => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words
      .map((w, i) =>
        `<span class="editorial-reveal__word" style="transition-delay:${i * 55}ms">${w}&nbsp;</span>`)
      .join('');
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.editorial-reveal__word')
          .forEach(w => w.classList.add('revealed'));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(selector).forEach(el => obs.observe(el));
}
initWordReveal();
```

**Lietošana:**
```html
<h1 data-word-reveal>Radām digitālo identitāti</h1>
<h2 data-word-reveal>Case Studies</h2>
```

---

## 2. Block Reveal (sekcijas, cards, teksta bloki)

**Use case:** Sekcijas, kartītes, attēli — viens elements ienāk kā viens bloks
**Trigger:** IntersectionObserver

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 500ms cubic-bezier(0.18, 0.72, 0.24, 1),
    transform 500ms cubic-bezier(0.18, 0.72, 0.24, 1);
}
[data-reveal].revealed {
  opacity: 1;
  transform: translateY(0);
}
/* Stagger varianti */
[data-reveal][data-delay="100"] { transition-delay: 100ms; }
[data-reveal][data-delay="200"] { transition-delay: 200ms; }
[data-reveal][data-delay="300"] { transition-delay: 300ms; }
```

```js
function initBlockReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
}
initBlockReveal();
```

**Lietošana:**
```html
<div data-reveal>Sekcijas saturs</div>
<div class="case-card" data-reveal data-delay="100">...</div>
<div class="case-card" data-reveal data-delay="200">...</div>
<div class="case-card" data-reveal data-delay="300">...</div>
```

---

## 3. Case Study Grid Stagger

**Use case:** 3-kolonu grid — cards ienāk ar stagger virzienā kreisi → labi → vai augšā → apakšā

```js
function initGridStagger(gridSelector = '.case-grid') {
  document.querySelectorAll(gridSelector).forEach(grid => {
    const items = grid.querySelectorAll('.case-item, [data-grid-item]');
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * 80}ms`;
      item.setAttribute('data-reveal', '');
    });
  });
  initBlockReveal(); // pievieno observer
}
initGridStagger();
```

---

## Easing reference

```
cubic-bezier(0.18, 0.72, 0.24, 1)
— Editorial easing: ātri uz priekšu, nedaudz overshoot, ātri nostabilizējas
— Izmantot: reveal animācijām
— Nav piemērots: exit animācijām (izmantot 0.4, 0, 1, 1)

cubic-bezier(0.4, 0, 0.2, 1)
— Material standard: vienmērīgs, universāls
— Izmantot: hover states, transitions

cubic-bezier(0.68, -0.55, 0.27, 1.55)
— Spring snap: bounce efekts
— Izmantot: brutafresh hover, modal pop-in
```

---

## `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  [data-reveal], .editorial-reveal__word {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
```
