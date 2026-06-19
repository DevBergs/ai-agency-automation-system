# Motion Pattern: Clip Snaps

**Filozofija:** Asas, momentānas pārejas ar `clip-path` — nav smooth fade, nav slide. "Hard cuts" starp sekcijām un elementiem rada brutālu, direktu sajūtu. Katrs elements parādās uzreiz, ar stingru loģiku.
**Izmantot ar:** brutafresh.md · neo_brutalist.md · vibrant_directory.md
**Source:** 2026 Brutalist Fresh trend

---

## 1. Section Clip Reveal (scroll trigger)

Sekcija "saguļas" no augšas uz leju — nav fade, nav translateY:

```css
[data-clip-reveal] {
  clip-path: polygon(0 0, 100% 0, 100% 0, 0 0); /* sākas aizvērts */
  transition: clip-path 500ms cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
[data-clip-reveal].revealed {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); /* pilns */
}

/* Variants — "wipe from left" */
[data-clip-wipe] {
  clip-path: polygon(0 0, 0 0, 0 100%, 0 100%);
  transition: clip-path 400ms cubic-bezier(0.4, 0, 0.2, 1);
}
[data-clip-wipe].revealed {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
```

```js
function initClipReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-clip-reveal], [data-clip-wipe]')
    .forEach(el => obs.observe(el));
}
initClipReveal();
```

---

## 2. Hover "Snap" efekts uz kartītēm

Kartīte reaģē ar "press-in" kustību — nav smooth spring, bet snap:

```css
.snap-card {
  border: 2px solid currentColor;
  cursor: pointer;
  transition:
    transform 150ms cubic-bezier(0.68, -0.55, 0.27, 1.55),
    box-shadow 150ms cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
.snap-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 4px 4px 0 currentColor;
}
.snap-card:active {
  transform: translate(0, 0);
  box-shadow: none;
  transition-duration: 80ms;
}
```

---

## 3. Nav Underline Slide

Navigācijas link aktīvais stāvoklis — underline ienāk no kreisās puses:

```css
.nav-snap__link {
  position: relative;
  padding-bottom: 4px;
  text-decoration: none;
}
.nav-snap__link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 0; height: 2px;
  background: currentColor;
  transition: width 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-snap__link:hover::after,
.nav-snap__link.active::after {
  width: 100%;
}
```

---

## 4. Section "Hard Cut" pāreja (clip-path starp sekcijām)

```css
/* Sekcija ar diagonālu apakšējo malu — pārejas artefakts */
.section-cut {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 3vw), 0 100%);
  margin-bottom: -3vw;
  padding-bottom: calc(3vw + 4rem);
}
.section-cut + .section-cut {
  padding-top: calc(3vw + 4rem);
}
```

---

## 5. Image Reveal "Curtain" (hover vai scroll)

Attēls atklājas no kreisās — kā teātra aizkars:

```css
.curtain-wrap {
  position: relative;
  overflow: hidden;
}
.curtain-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor; /* vai sekcijas fona krāsa */
  transform: translateX(0);
  transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
}
.curtain-wrap.revealed::after {
  transform: translateX(101%);
}
```

---

## Performance noteikumi

1. `clip-path` ar `polygon()` — GPU accelerated. Drošs priekš skaita < 20 elementu
2. `clip-path` var radīt "aliasing" uz retina ekrāniem — pārbaudīt Safari
3. `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  [data-clip-reveal], [data-clip-wipe], .snap-card {
    clip-path: none !important;
    transition: none !important;
    transform: none !important;
  }
}
```
