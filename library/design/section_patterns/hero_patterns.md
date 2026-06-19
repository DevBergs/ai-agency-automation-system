# Hero Patterns — Varoņsekciju varianti

Katra pattern ir neatkarīgs hero variants. Izmanto kopā ar STILA failu — hero_pattern nosaka STRUKTŪRU, stils nosaka IZSKATA.

---

## H1: Centered Text Hero
**Izmantošana:** SaaS, tools, B2B — skaidrs ziņojums centrā
**Atslēgvārdi:** clean, focused, message-first

```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│         BADGE (optional proof)          │
│                                         │
│      H1: Galvenais apsolījums           │
│      Liels / Bold / Centrēts            │
│                                         │
│    Subheadline (max 2 rindas, 60ch)     │
│                                         │
│    [Primary CTA]    [Secondary CTA]     │
│                                         │
│    Social proof: logos vai count        │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--centered">
  <div class="hero__inner">
    <span class="hero__badge">...</span>
    <h1 class="hero__title">...</h1>
    <p class="hero__sub">...</p>
    <div class="hero__cta">
      <a class="btn btn--primary">...</a>
      <a class="btn btn--ghost">...</a>
    </div>
    <div class="hero__proof">...</div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim — tikai šīs īpašības, krāsas/fonti override atļauts):**
```css
.hero--centered {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  text-align: center;
}
.hero--centered .hero__inner {
  max-width: 720px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}
.hero--centered .hero__cta {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
```

---

## H2: Split Hero — Text Left, Visual Right
**Izmantošana:** Product apps, software tools — visual + message vienlaicīgi
**Atslēgvārdi:** balanced, product-forward, professional

```
┌────────────────────┬────────────────────┐
│                    │                    │
│  H1 Liels teksts   │   Product          │
│  2-3 rindas        │   Screenshot /     │
│                    │   Illustration     │
│  Subheadline       │                    │
│  1-2 rindas        │   (glow/shadow     │
│                    │    efekts)         │
│  [CTA Primary]     │                    │
│  [CTA Secondary]   │                    │
│                    │                    │
└────────────────────┴────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--split">
  <div class="hero__text">
    <h1 class="hero__title">...</h1>
    <p class="hero__sub">...</p>
    <div class="hero__cta">...</div>
  </div>
  <div class="hero__visual">
    <img class="hero__img" src="..." alt="...">
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-height: 100vh;
  gap: 4rem;
}
.hero--split .hero__text {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.hero--split .hero__visual {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
.hero--split .hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 768px) {
  .hero--split {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .hero--split .hero__visual { order: -1; }
}
```

---

## H3: Fullbleed Photo Hero
**Izmantošana:** Luxury, hospitality, lifestyle brands
**Atslēgvārdi:** immersive, emotional, photo-first

```
┌─────────────────────────────────────────┐
│ [FOTO PILNĀ PLATUMĀ + AUGSTUMĀ]        │
│                                         │
│ ░░░░░░░░░░░░░░░░░░░░ (overlay)          │
│                                         │
│              H1 Teksts                  │
│           (uz foto, balts)              │
│                                         │
│           [CTA Button]                  │
│                                         │
└─────────────────────────────────────────┘
  ↓ scroll indicator
```

**HTML struktūra:**
```html
<section class="hero hero--fullbleed">
  <img class="hero__bg" src="..." alt="">
  <div class="hero__overlay"></div>
  <div class="hero__content">
    <h1 class="hero__title">...</h1>
    <a class="btn btn--light">...</a>
  </div>
  <div class="hero__scroll-hint">↓</div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--fullbleed {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.hero--fullbleed .hero__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
.hero--fullbleed .hero__overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
}
.hero--fullbleed .hero__content {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}
.hero--fullbleed .hero__scroll-hint {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}
```

---

## H4: Editorial Type Hero
**Izmantošana:** Agency, creative studio, media — dizains IR saturs
**Atslēgvārdi:** typographic, bold, design-forward

```
┌─────────────────────────────────────────┐
│                                         │
│  MASSIVE H1                             │
│  (80–120px, fills width)                │
│                          ┌───────────┐  │
│  H1 continued            │ small     │  │
│                          │ visual or │  │
│  Subline                 │ accent    │  │
│  (small, right-aligned)  └───────────┘  │
│                                         │
│  [CTA text link →]                      │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--editorial">
  <div class="hero__type">
    <h1 class="hero__title hero__title--massive">...</h1>
  </div>
  <div class="hero__meta">
    <p class="hero__sub">...</p>
    <a class="hero__link">Skatīt darbus →</a>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--editorial {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-bottom: 4rem;
  position: relative;
  overflow: hidden;
}
.hero--editorial .hero__title--massive {
  font-size: clamp(4rem, 12vw, 14rem);
  line-height: 0.9;
  white-space: nowrap;
  overflow: hidden;
}
.hero--editorial .hero__meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 2rem;
}
```

---

## H5: Code / Data Visual Hero
**Izmantošana:** Dev tools, API products, technical SaaS
**Atslēgvārdi:** technical, credible, developer-first

```
┌────────────────────┬────────────────────┐
│                    │ ┌────────────────┐ │
│  H1 Teksts         │ │ $ curl ...     │ │
│  (developer tone)  │ │ > response:    │ │
│                    │ │   { "ok": true}│ │
│  Tech subline      │ └────────────────┘ │
│                    │                    │
│  [Get API Key]     │  Terminal / Code   │
│  [View Docs →]     │  block vizuāls     │
│                    │                    │
└────────────────────┴────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--code">
  <div class="hero__text">
    <h1 class="hero__title">...</h1>
    <p class="hero__sub">...</p>
    <div class="hero__cta">...</div>
  </div>
  <div class="hero__code">
    <pre class="code-block"><code>...</code></pre>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--code {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-height: 100vh;
  gap: 4rem;
}
.hero--code .hero__text {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.hero--code .hero__code {
  position: relative;
}
.hero--code .code-block {
  width: 100%;
  overflow-x: auto;
}
@media (max-width: 768px) {
  .hero--code {
    grid-template-columns: 1fr;
  }
  .hero--code .hero__code { order: -1; }
}
```

---

## H6: Minimal Statement Hero
**Izmantošana:** Luxury boutique, premium consulting — less is more
**Atslēgvārdi:** restrained, confident, luxury-minimal

```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│                                         │
│   H1 (max 5 vārdi, liels)               │
│                                         │
│   ─────────  (thin divider)             │
│                                         │
│   Short subline                         │
│                                         │
│   [CTA — text link only, no button]     │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--minimal">
  <div class="hero__inner">
    <h1 class="hero__title">...</h1>
    <hr class="hero__divider">
    <p class="hero__sub">...</p>
    <a class="hero__cta-link">Uzzināt vairāk</a>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--minimal {
  min-height: 100vh;
  display: flex;
  align-items: center;
}
.hero--minimal .hero__inner {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 560px;
}
.hero--minimal .hero__divider {
  width: 4rem;
  border: none;
  border-top: 1px solid currentColor;
  margin: 0;
}
.hero--minimal .hero__cta-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}
```

---

## H7: Asymmetric Split Slider Hero
**Izmantošana:** Local business, sport/activity brand — uzņēmuma enerģija + foto vienlaicīgi
**Atslēgvārdi:** asymmetric, slider, sport, local-business, photo-first

```
┌────────────┬──────────────────────────────────┐
│            │                                  │
│  Logo      │  [PHOTO 1 / fullheight slider]   │
│            │                                  │
│  H1        │                                  │
│  (bold,    │   ← foto mainās automātiski →    │
│  uppercase)│                                  │
│            │            [↑ prev]              │
│  Subtext   │            [↓ next]              │
│  [CTA]     │          (labajā pusē)           │
│            │                                  │
└────────────┴──────────────────────────────────┘
   33% width         67% width
```

**HTML struktūra:**
```html
<section class="hero hero--split-slider">
  <div class="hero__panel hero__panel--content">
    <div class="hero__logo">...</div>
    <h1 class="hero__title">...</h1>
    <p class="hero__sub">...</p>
    <a class="btn btn--primary">...</a>
  </div>
  <div class="hero__panel hero__panel--slider">
    <div class="hero__slider">
      <img class="hero__slide hero__slide--active" src="..." alt="">
      <!-- more slides -->
    </div>
    <button class="hero__nav hero__nav--prev">↑</button>
    <button class="hero__nav hero__nav--next">↓</button>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.hero--split-slider {
  display: grid;
  grid-template-columns: 1fr 2fr; /* 33/67 split */
  min-height: 100vh;
}
.hero__panel--content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem;
}
.hero__panel--slider {
  position: relative;
  overflow: hidden;
}
.hero__slide {
  width: 100%; height: 100%;
  object-fit: cover;
  position: absolute; top: 0; left: 0;
  opacity: 0; transition: opacity 400ms;
}
.hero__slide--active { opacity: 1; }
.hero__nav {
  position: absolute;
  right: 1rem;
  z-index: 10;
  background: rgba(0,0,0,0.5);
  color: #fff;
  border: none;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
}
.hero__nav--prev { top: calc(50% - 2.5rem); }
.hero__nav--next { top: calc(50% + 0.5rem); }
```

**Source:** biciklifumic.hr
