# Testimonial Patterns — Atsauksmju sekciju varianti

Uzticamības sekcijas. Stils nosaka vizuālo — šie nosaka STRUKTŪRU un izvietojumu.

---

## T1: Logo Wall + Quotes Grid
**Izmantošana:** B2B SaaS, enterprise — logos kā proof, quotes kā dziļums
**Atslēgvārdi:** credibility-first, B2B, trustworthy

```
┌─────────────────────────────────────────┐
│  Trusted by leading companies:          │
│                                         │
│  [Logo] [Logo] [Logo] [Logo] [Logo]     │
│                                         │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │ "Quote  │ │ "Quote  │ │ "Quote  │  │
│  │ text"   │ │ text"   │ │ text"   │  │
│  │         │ │         │ │         │  │
│  │ Name    │ │ Name    │ │ Name    │  │
│  │ Title   │ │ Title   │ │ Title   │  │
│  └─────────┘ └─────────┘ └─────────┘  │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--logo-grid">
  <div class="logo-wall">
    <img class="logo-wall__logo" src="..." alt="...">
    <!-- × 4-6 logos -->
  </div>
  <div class="testimonials__grid">
    <blockquote class="testimonial-card">
      <p class="testimonial-card__quote">...</p>
      <footer class="testimonial-card__author">
        <img class="testimonial-card__avatar" src="..." alt="">
        <div>
          <strong>Name</strong>
          <span>Title, Company</span>
        </div>
      </footer>
    </blockquote>
  </div>
</section>
```

---

## T2: Featured Quote — Large Single
**Izmantošana:** Premium services, luxury — viena spēcīga atsauksme
**Atslēgvārdi:** editorial, impactful, premium

```
┌─────────────────────────────────────────┐
│                                         │
│              ❝                          │
│                                         │
│   "The most impactful change we made    │
│    to our business this year."          │
│                                         │
│    — Jānis Bērziņš                      │
│      CEO, Latvijas Uzņēmums             │
│                                         │
│              ❞                          │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--featured">
  <blockquote class="testimonial-featured">
    <span class="testimonial-featured__mark" aria-hidden="true">"</span>
    <p class="testimonial-featured__quote">...</p>
    <footer class="testimonial-featured__author">
      <img src="..." alt="">
      <div>
        <strong>...</strong>
        <span>...</span>
      </div>
    </footer>
  </blockquote>
</section>
```

---

## T3: Carousel — Auto-scroll
**Izmantošana:** Many testimonials, consumer brands — dzīvs, dinamisks
**Atslēgvārdi:** social-proof, flowing, dynamic

```
┌─────────────────────────────────────────┐
│                                         │
│  ← [Card 1] [Card 2] [Card 3] [Card 4]→│
│     (auto-scroll vai touch swipe)       │
│                                         │
│              ● ○ ○ ○                    │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--carousel">
  <div class="testimonials__track" role="list">
    <div class="testimonial-card testimonial-card--carousel" role="listitem">
      <div class="testimonial-card__stars">★★★★★</div>
      <p class="testimonial-card__quote">...</p>
      <div class="testimonial-card__author">
        <img src="..." alt=""><span>Name</span>
      </div>
    </div>
  </div>
  <div class="testimonials__dots" aria-hidden="true">
    <span class="dot dot--active"></span>
    <span class="dot"></span>
  </div>
</section>
```

---

## T4: Masonry Wall
**Izmantošana:** B2C, community products, social tools — daudzas atsauksmes, neformāls
**Atslēgvārdi:** abundant, social, organic

```
┌────────┐  ┌───────────┐  ┌──────┐
│ Short  │  │  Longer   │  │Short │
│ quote  │  │  quote    │  │      │
└────────┘  │  with     │  └──────┘
┌───────────┤  more     ├──────────┐
│  Medium   │  content  │  Medium  │
│  quote    └───────────┘  quote   │
└───────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--masonry">
  <div class="testimonials__masonry">
    <div class="testimonial-card testimonial-card--masonry">
      <p class="testimonial-card__quote">...</p>
      <div class="testimonial-card__author">
        <img src="..." alt=""><strong>Name</strong>
      </div>
    </div>
  </div>
</section>
```

---

## T5: Case Study Teaser
**Izmantošana:** Agency, consulting, B2B — dziļi pierādījumi ar skaitļiem
**Atslēgvārdi:** results-focused, B2B, credible

```
┌─────────────────────────────────────────┐
│  [Company Logo]                         │
│                                         │
│  +240% revenue      -60% churn rate     │
│                                         │
│  "Short impactful quote here"           │
│  — Name, Title                          │
│                                         │
│  [Lasīt case study →]                   │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--case-study">
  <div class="case-study-card">
    <img class="case-study-card__logo" src="..." alt="">
    <div class="case-study-card__metrics">
      <div class="metric">
        <span class="metric__number">+240%</span>
        <span class="metric__label">Revenue</span>
      </div>
    </div>
    <blockquote class="case-study-card__quote">...</blockquote>
    <a class="case-study-card__link">Lasīt case study →</a>
  </div>
</section>
```

---

## T6: Avatar Cards Grid — Personal Testimonials
**Izmantošana:** Freelanceri, consultants, personal brand — personiski klienti ar avatariem
**Atslēgvārdi:** personal, freelancer, human, portfolio, warm
**Source:** Minimalist portfolio screenshot 2024

```
┌─────────────────────────────────────────────────────────┐
│  Industry leaders choose to work with me                 │
│                                                         │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐│
│  │ [○ Avatar]    │  │ [○ Avatar]    │  │ [○ Avatar]    ││
│  │ Name          │  │ Name          │  │ Name          ││
│  │ Title         │  │ Title         │  │ Title         ││
│  │ Company ★★★★★ │  │ Company ★★★★★ │  │ Company ★★★★★ ││
│  │               │  │               │  │               ││
│  │ "Quote text   │  │ "Quote text   │  │ "Quote text   ││
│  │ from client"  │  │ from client"  │  │ from client"  ││
│  └───────────────┘  └───────────────┘  └───────────────┘│
│  ┌───────────────┐  ┌───────────────┐                   │
│  │ ...           │  │ ...           │                   │
│  └───────────────┘  └───────────────┘                   │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="testimonials testimonials--avatar-grid">
  <div class="testimonials-ag__header">
    <p class="testimonials-ag__label">Testimonials</p>
    <h2 class="testimonials-ag__title">
      Industry leaders choose to work with me —<br>see what they have to say
    </h2>
  </div>

  <div class="testimonials-ag__grid">
    <article class="tav-card">
      <div class="tav-card__author">
        <img class="tav-card__avatar" src="images/client-1.jpg" alt="Klients" width="40" height="40" loading="lazy">
        <div class="tav-card__meta">
          <strong class="tav-card__name">Vārds Uzvārds</strong>
          <span class="tav-card__role">Amats · Uzņēmums</span>
        </div>
        <div class="tav-card__stars" aria-label="5 stars">★★★★★</div>
      </div>
      <blockquote class="tav-card__quote">
        <p>"Atsauksmes teksts — konkrēts, personiski adresēts, ar rezultātu."</p>
      </blockquote>
    </article>
    <!-- × 4-6 kartītes -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.testimonials--avatar-grid { padding: 80px 0; }

.testimonials-ag__header {
  text-align: center;
  margin-bottom: 48px;
}
.testimonials-ag__label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.4;
  margin-bottom: 12px;
}
.testimonials-ag__title {
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 600;
  line-height: 1.3;
  max-width: 540px;
  margin: 0 auto;
}

.testimonials-ag__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* Karte */
.tav-card {
  background: #fff;
  border-radius: 10px;
  padding: 20px 22px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: box-shadow 0.2s;
}
.tav-card:hover {
  box-shadow: 0 6px 20px rgba(0,0,0,0.09), 0 0 0 1px rgba(0,0,0,0.05);
}

/* Autors augšā */
.tav-card__author {
  display: flex;
  align-items: center;
  gap: 10px;
}
.tav-card__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}
.tav-card__meta {
  flex: 1;
  min-width: 0;
}
.tav-card__name {
  display: block;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tav-card__role {
  display: block;
  font-size: 11px;
  opacity: 0.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tav-card__stars {
  font-size: 11px;
  color: #f59e0b;
  flex-shrink: 0;
}

/* Quote */
.tav-card__quote p {
  font-size: 13px;
  line-height: 1.65;
  opacity: 0.75;
  margin: 0;
}

@media (max-width: 900px) {
  .testimonials-ag__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 540px) {
  .testimonials-ag__grid { grid-template-columns: 1fr; }
}
```

**Kad izmantot:**
- Freelancer vai personīgā portfolio lapā (ne korporatīvā)
- Minimum 4, optimāli 5-6 atsauksmes
- Avatar obligāts — bez tā → T1 vai T2 vietā
- Zvaigznes opcija — tikai ja ir reāls rating (nav dekoratīvi)

**Variants — bez zvaigznēm (B2B):**
Izdzēst `.tav-card__stars` elementu; `.tav-card__role` rādīt pilnu amatu + uzņēmumu.
