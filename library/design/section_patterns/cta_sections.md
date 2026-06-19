# CTA Sections — Aicinājumu uz darbību sekciju varianti

CTA sekcijas lappuses vidū vai beigās. Stils nosaka vizuālo — šie nosaka STRUKTŪRU.

---

## C1: Centered Banner
**Izmantošana:** Universāls mid-page vai bottom CTA
**Atslēgvārdi:** clean, universal, conversion

```
┌─────────────────────────────────────────┐
│                                         │
│       CTA Headline (max 10 vārdi)       │
│                                         │
│       Supporting line (optional)        │
│                                         │
│       [Primary Button]                  │
│       Small trust note (optional)       │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="cta cta--centered">
  <div class="cta__inner">
    <h2 class="cta__title">...</h2>
    <p class="cta__sub">...</p>
    <a class="btn btn--primary cta__btn">...</a>
    <span class="cta__trust">Bez saistībām · Bezmaksas sākums</span>
  </div>
</section>
```

---

## C2: Split CTA — Text + Form
**Izmantošana:** Lead capture, email signup, B2B inquiry
**Atslēgvārdi:** lead-gen, conversion-focused, efficient

```
┌─────────────────────┬───────────────────┐
│                     │  ┌─────────────┐  │
│  CTA Headline       │  │ input       │  │
│                     │  └─────────────┘  │
│  Short description  │  ┌─────────────┐  │
│  why sign up        │  │ input       │  │
│                     │  └─────────────┘  │
│  ✓ benefit 1        │  [Submit Button]  │
│  ✓ benefit 2        │                   │
│                     │  Privacy note     │
└─────────────────────┴───────────────────┘
```

**HTML struktūra:**
```html
<section class="cta cta--split-form">
  <div class="cta__text">
    <h2 class="cta__title">...</h2>
    <p class="cta__sub">...</p>
    <ul class="cta__benefits">
      <li>...</li>
    </ul>
  </div>
  <div class="cta__form">
    <form>
      <input type="text" name="name" placeholder="Vārds">
      <input type="email" name="email" placeholder="E-pasts">
      <button type="submit" class="btn btn--primary">...</button>
    </form>
    <p class="cta__privacy">...</p>
  </div>
</section>
```

---

## C3: Dark / Accent Background CTA
**Izmantošana:** Sekcija kas vizuāli izceļas starp gaiša fona sekcijām
**Atslēgvārdi:** high-contrast, attention-grabbing, bold

```
████████████████████████████████████████
█                                      █
█    CTA Headline                      █
█    Supporting text                   █
█                                      █
█    [Light Button]  [Ghost Button]    █
█                                      █
████████████████████████████████████████
```

**HTML struktūra:**
```html
<section class="cta cta--dark">
  <div class="cta__inner">
    <h2 class="cta__title">...</h2>
    <p class="cta__sub">...</p>
    <div class="cta__actions">
      <a class="btn btn--light">...</a>
      <a class="btn btn--outline-light">...</a>
    </div>
  </div>
</section>
```

---

## C4: Inline CTA (Mid-Article)
**Izmantošana:** Content pages, blog posts — CTA satura vidū
**Atslēgvārdi:** contextual, soft, non-intrusive

```
┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
  Short punchy line        [Button]
└ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
```

**HTML struktūra:**
```html
<aside class="cta cta--inline">
  <p class="cta__text">...</p>
  <a class="btn btn--primary cta__btn">...</a>
</aside>
```

---

## C5: Final Page CTA — Large Closing
**Izmantošana:** Lapas beigās — pēdējā iespēja konvertēt
**Atslēgvārdi:** closing, decisive, full-width

```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│   Lielākais H2 uz lapas                 │
│   (izaicinājums / solījums)             │
│                                         │
│   [Primary CTA — lielāks par parasto]   │
│                                         │
│   Supporting micro-copy                 │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="cta cta--final">
  <div class="cta__inner">
    <h2 class="cta__title cta__title--large">...</h2>
    <a class="btn btn--primary btn--lg cta__btn">...</a>
    <p class="cta__micro">No credit card required</p>
  </div>
</section>
```

---

## C6: Social Proof CTA
**Izmantošana:** Augsta konversija — proof + CTA vienā sekcijā
**Atslēgvārdi:** trust-first, conversion, validated

```
┌─────────────────────────────────────────┐
│                                         │
│   ★★★★★  4.9/5 no 200+ atsauksmēm       │
│                                         │
│   [Avatar] [Avatar] [Avatar] +200 users │
│                                         │
│   "Join them" CTA Headline              │
│                                         │
│   [Primary Button]                      │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="cta cta--social-proof">
  <div class="cta__proof">
    <div class="stars">★★★★★</div>
    <span class="rating-text">4.9/5 no 200+ atsauksmēm</span>
  </div>
  <div class="cta__avatars">
    <img class="avatar" src="..." alt="">
    <!-- × 3 avatars + count -->
  </div>
  <h2 class="cta__title">...</h2>
  <a class="btn btn--primary">...</a>
</section>
```
