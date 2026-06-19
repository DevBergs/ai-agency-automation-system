# Navigation Pattern: Descriptive Nav

**Apraksts:** Nav katra saite satur ne tikai nosaukumu, bet arī 1–2 rindu aprakstu un "↗" ikonu. Dod kontekstu apmeklētājam uzreiz bez hover. Piemērots portfolijiem un aģentūrām ar mazām sadaļām (3–6 links).
**Izmantošana:** Personal portfolio · Creative agency · Freelancer sites
**Source:** Davis Workman portfolio exploration, Dribbble 2024
**Atšķirība no mega_menu.md:** Nav dropdown — viss redzams uzreiz; paredzēts max 6 linkam

---

## NV1: Horizontal Descriptive Nav

```
┌──────────────────────────────────────────────────────────┐
│ Logo™         Our Project ↗    About Me ↗    Blog ↗  Contact ↗ │
│               Amazing service.  Do great     Good for   Value from │
│               It sets us apart.  every day.  life.      innovation. │
└──────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<header class="desc-nav">
  <div class="desc-nav__inner">
    <a href="/" class="desc-nav__logo">
      Davis<sup>™</sup> Workman<span class="desc-nav__logo-dot">.</span>
    </a>

    <nav class="desc-nav__links" aria-label="Galvenā navigācija">
      <a href="#work" class="desc-nav__item">
        <span class="desc-nav__item-top">
          <span class="desc-nav__item-name">Our Project</span>
          <span class="desc-nav__item-arrow" aria-hidden="true">↗</span>
        </span>
        <span class="desc-nav__item-desc">Amazing service. It sets us apart.</span>
      </a>
      <a href="#about" class="desc-nav__item">
        <span class="desc-nav__item-top">
          <span class="desc-nav__item-name">About Me</span>
          <span class="desc-nav__item-arrow" aria-hidden="true">↗</span>
        </span>
        <span class="desc-nav__item-desc">Do great things every day.</span>
      </a>
      <a href="#blog" class="desc-nav__item">
        <span class="desc-nav__item-top">
          <span class="desc-nav__item-name">Blog</span>
          <span class="desc-nav__item-arrow" aria-hidden="true">↗</span>
        </span>
        <span class="desc-nav__item-desc">Good for you. Great for life.</span>
      </a>
      <a href="#contact" class="desc-nav__item">
        <span class="desc-nav__item-top">
          <span class="desc-nav__item-name">Contact Me</span>
          <span class="desc-nav__item-arrow" aria-hidden="true">↗</span>
        </span>
        <span class="desc-nav__item-desc">Value from innovation. Real results.</span>
      </a>
    </nav>
  </div>
</header>
```

**CSS (kopēt verbatim):**
```css
.desc-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(0,0,0,0.06);
}
.desc-nav__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px clamp(16px, 4vw, 40px);
  gap: 24px;
}

/* Logo */
.desc-nav__logo {
  font-weight: 700;
  font-size: 15px;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
  padding-top: 2px;
  flex-shrink: 0;
}
.desc-nav__logo sup {
  font-size: 9px;
  font-weight: 400;
  opacity: 0.5;
  vertical-align: super;
}
.desc-nav__logo-dot { color: inherit; }

/* Nav links wrapper */
.desc-nav__links {
  display: flex;
  gap: clamp(8px, 2.5vw, 32px);
  align-items: flex-start;
}

/* Viena saite */
.desc-nav__item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-decoration: none;
  color: inherit;
  min-width: 100px;
  max-width: 160px;
  transition: opacity 0.15s;
}
.desc-nav__item:hover { opacity: 0.7; }

.desc-nav__item-top {
  display: flex;
  align-items: center;
  gap: 3px;
}
.desc-nav__item-name {
  font-size: 13px;
  font-weight: 500;
}
.desc-nav__item-arrow {
  font-size: 11px;
  opacity: 0.6;
  transition: transform 0.15s;
}
.desc-nav__item:hover .desc-nav__item-arrow {
  transform: translate(2px, -2px);
}
.desc-nav__item-desc {
  font-size: 10.5px;
  line-height: 1.4;
  opacity: 0.45;
  max-width: 140px;
}

/* Mobile — kolaps uz hamburger */
@media (max-width: 768px) {
  .desc-nav__links { display: none; } /* → aizstāt ar hamburger logiku */
}
```

**Kad izmantot:**
- Max 4–6 nav sadaļas (vairāk → pārblīvēts)
- Kad apmeklētājs nav pazīstams ar zīmolu — apraksts dod orientāciju bez klikšķa
- Personal brand / creative portfolio
- **NEizmantot:** e-komercija (pārāk daudz sadaļas), corporate (pārāk neformāli)

**Variants — bez apraksta (standarta):**
Izdzēst `.desc-nav__item-desc` un `flex-direction: column` → standarta nav ar tikai nosaukumu + bultu.
