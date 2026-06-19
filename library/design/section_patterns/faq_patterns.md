# FAQ Patterns — Biežo jautājumu sekciju varianti

Informatīvās sekcijas uzticamības veidošanai. Stils nosaka vizuālo — šie nosaka STRUKTŪRU.

---

## Q1: Accordion — Single Column
**Izmantošana:** Universāls, mobilajam draudzīgs
**Atslēgvārdi:** clean, accessible, space-efficient

```
┌─────────────────────────────────────────┐
│  FAQ / Biežāk uzdotie jautājumi         │
│                                         │
│  ┌─────────────────────────────────┬──┐ │
│  │ Jautājums 1                     │ +│ │
│  └─────────────────────────────────┴──┘ │
│  ┌─────────────────────────────────┬──┐ │
│  │ Jautājums 2                     │ −│ │
│  ├─────────────────────────────────┴──┤ │
│  │ Atbilde uz jautājumu 2             │ │
│  │ (expanded)                         │ │
│  └────────────────────────────────────┘ │
│  ┌─────────────────────────────────┬──┐ │
│  │ Jautājums 3                     │ +│ │
│  └─────────────────────────────────┴──┘ │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="faq faq--accordion">
  <h2 class="faq__title">Biežāk uzdotie jautājumi</h2>
  <div class="faq__list">
    <details class="faq-item">
      <summary class="faq-item__question">Jautājums?</summary>
      <div class="faq-item__answer">
        <p>Atbilde...</p>
      </div>
    </details>
    <!-- × N items -->
  </div>
</section>
```

---

## Q2: Two-Column Grid
**Izmantošana:** Daudz jautājumu, desktop-first
**Atslēgvārdi:** efficient, desktop, comprehensive

```
┌─────────────────────┬───────────────────┐
│  FAQ                │                   │
│                     │                   │
│  ┌───────────────┐  │  ┌─────────────┐  │
│  │ Q: Jautājums? │  │  │Q: Jautājums?│  │
│  │ A: Atbilde    │  │  │A: Atbilde   │  │
│  └───────────────┘  │  └─────────────┘  │
│  ┌───────────────┐  │  ┌─────────────┐  │
│  │ Q: Jautājums? │  │  │Q: Jautājums?│  │
│  │ A: Atbilde    │  │  │A: Atbilde   │  │
│  └───────────────┘  │  └─────────────┘  │
└─────────────────────┴───────────────────┘
```

**HTML struktūra:**
```html
<section class="faq faq--grid">
  <div class="faq__header">
    <h2>...</h2>
  </div>
  <div class="faq__grid">
    <div class="faq-item faq-item--static">
      <h3 class="faq-item__question">...</h3>
      <p class="faq-item__answer">...</p>
    </div>
    <!-- × 6 items (3×2 grid) -->
  </div>
</section>
```

---

## Q3: Sidebar Navigation FAQ
**Izmantošana:** Garāks FAQ ar kategorijām — produkti, pakalpojumi
**Atslēgvārdi:** navigable, categorized, documentation-style

```
┌──────────────┬──────────────────────────┐
│ Kategorijas  │  Aktīvais saturs         │
│              │                          │
│ > Cenas      │  H2: Cenas               │
│   Produkts   │                          │
│   Atbalsts   │  Q: Jautājums?           │
│   Norēķini   │  A: Atbilde šeit         │
│              │                          │
│              │  Q: Jautājums?           │
│              │  A: Atbilde              │
│              │                          │
└──────────────┴──────────────────────────┘
```

**HTML struktūra:**
```html
<section class="faq faq--sidebar">
  <nav class="faq__nav">
    <ul>
      <li><a href="#pricing" class="faq__nav-link faq__nav-link--active">Cenas</a></li>
      <li><a href="#product" class="faq__nav-link">Produkts</a></li>
    </ul>
  </nav>
  <div class="faq__content">
    <div class="faq__section" id="pricing">
      <h2>Cenas</h2>
      <details class="faq-item">
        <summary>...</summary>
        <p>...</p>
      </details>
    </div>
  </div>
</section>
```

---

## Q4: Minimal List (No Expansion)
**Izmantošana:** Īsi FAQ — luxury vai minimal dizains
**Atslēgvārdi:** minimal, editorial, luxury-appropriate

```
┌─────────────────────────────────────────┐
│                                         │
│  Jautājumi                              │
│                                         │
│  Kā tas darbojas?                       │
│  Ar mākslīgā intelekta palīdzību...     │
│                                         │
│  Cik tas maksā?                         │
│  Cenas sākas no €49...                  │
│                                         │
│  Vai ir bezmaksas izmēģinājums?         │
│  Jā, 14 dienas bez maksas...            │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="faq faq--minimal">
  <h2 class="faq__title">Jautājumi</h2>
  <dl class="faq__list">
    <dt class="faq-item__question">Kā tas darbojas?</dt>
    <dd class="faq-item__answer">...</dd>
    <!-- × N pairs -->
  </dl>
</section>
```

---

## Q5: Contact + FAQ Combined
**Izmantošana:** FAQ + iespēja rakstīt — servisa lapas
**Atslēgvārdi:** helpful, supportive, contact-ready

```
┌────────────────────┬────────────────────┐
│  FAQ               │  Nav atbildes?     │
│                    │                    │
│  ┌──────────────┐  │  Rakstiet mums     │
│  │ Q + A        │  │                    │
│  └──────────────┘  │  [E-pasts]         │
│  ┌──────────────┐  │  [Ziņa]            │
│  │ Q + A        │  │  [Sūtīt]           │
│  └──────────────┘  │                    │
│                    │  Vai: Chat / Phone │
└────────────────────┴────────────────────┘
```

**HTML struktūra:**
```html
<section class="faq faq--with-contact">
  <div class="faq__questions">
    <h2>Biežāk uzdotie jautājumi</h2>
    <div class="faq__list">
      <details class="faq-item">
        <summary>...</summary>
        <p>...</p>
      </details>
    </div>
  </div>
  <div class="faq__contact">
    <h3>Nav atbildes?</h3>
    <form class="faq__form">
      <input type="email" placeholder="E-pasts">
      <textarea placeholder="Jūsu jautājums"></textarea>
      <button type="submit">Sūtīt</button>
    </form>
  </div>
</section>
```
