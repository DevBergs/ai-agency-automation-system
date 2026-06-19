# Proof Sections — Uzticamības un pierādījumu sekcijas

Klientu logo joslas, case studies, statistika, darbu paraugi. Šīs sekcijas PIERĀDA — ne apraksta. Nav teksta daudzvārdīgas sekcijas, bet skaitļi, logo, reāli projektu piemēri.

**Kodi:** L[N] = Logos · CS[N] = Case Studies · ST[N] = Stats · AB[N] = Articles/Blog

---

## L1: Logo Marquee Josla
**Izmantošana:** "Mūs izmanto" vai "Darba pieredze ar" — ātrs, nekritīgs uzticamības signāls
**Atslēgvārdi:** social proof, B2B, credibility, subtle

```
┌─────────────────────────────────────────────────────────┐
│   Izmanto vadošie Latvijas uzņēmumi                     │
│                                                         │
│  [Logo] [Logo] [Logo] [Logo] [Logo] [Logo] [Logo] ──►  │
│         (scrollo automātiski — bezgalīgs marquee)       │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="logo-bar">
  <p class="logo-bar__label">Izmanto vadošie uzņēmumi</p>
  <div class="logo-bar__track-wrap">
    <div class="logo-bar__track" id="logoTrack">
      <span class="logo-item">Logo 1</span>
      <span class="logo-item">Logo 2</span>
      <span class="logo-item">Logo 3</span>
      <span class="logo-item">Logo 4</span>
      <span class="logo-item">Logo 5</span>
      <span class="logo-item">Logo 6</span>
      <!-- JS dublē šos elementus -->
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.logo-bar { padding: 40px 0; overflow: hidden; }
.logo-bar__label {
  text-align: center; font-size: 11px; font-weight: 500;
  letter-spacing: .18em; text-transform: uppercase;
  opacity: .4; margin-bottom: 28px;
}
.logo-bar__track-wrap {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
}
.logo-bar__track {
  display: flex; gap: 56px; align-items: center;
  width: max-content;
  animation: marquee 28s linear infinite;
}
.logo-item {
  flex-shrink: 0; opacity: .45;
  filter: grayscale(1);
  transition: opacity .2s, filter .2s;
  font-size: 14px; font-weight: 600; letter-spacing: .06em; /* ja nav attēla */
}
.logo-item:hover { opacity: 1; filter: grayscale(0); }
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```

```js
// Dublē elementus bezgalīgam marquee
const track = document.getElementById('logoTrack');
if (track) {
  const clone = track.innerHTML;
  track.innerHTML += clone;  // 2x saturs → seamless loop
}
// Pauze uz hover
track?.parentElement?.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
track?.parentElement?.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
```

---

## L2: Logo Grid ar Metrics
**Izmantošana:** Kad gribi gan logo, gan skaitļus vienā sekcijā
**Atslēgvārdi:** trust + numbers, combined proof

```
┌─────────────────────────────────────────┐
│                                         │
│  50+ projekti    8.3/10 vidēji    48h   │
│  ──────────────────────────────────     │
│  [Logo] [Logo] [Logo] [Logo] [Logo]     │
│  [Logo] [Logo] [Logo] [Logo] [Logo]     │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="logo-metrics">
  <div class="lm-stats">
    <div class="lm-stat">
      <span class="lm-val" data-count="50">0</span><span class="lm-unit">+</span>
      <span class="lm-label">Projekti</span>
    </div>
    <div class="lm-stat">
      <span class="lm-val" data-count="8.3" data-decimals="1">0</span><span class="lm-unit">/10</span>
      <span class="lm-label">Vidējais quality score</span>
    </div>
    <div class="lm-stat">
      <span class="lm-val">48h</span>
      <span class="lm-label">No anketas līdz HTML</span>
    </div>
  </div>
  <div class="lm-logos">
    <span class="logo-item">Klients A</span>
    <!-- × 8-12 -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.logo-metrics { padding: 64px 0; }
.lm-stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 2rem; text-align: center;
  padding-bottom: 48px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 48px;
}
.lm-val { font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 700; line-height: 1; }
.lm-unit { font-size: 1.2rem; opacity: .5; }
.lm-label { display: block; font-size: 11px; opacity: .5; margin-top: 6px; letter-spacing: .06em; }
.lm-logos {
  display: flex; flex-wrap: wrap; gap: 32px 48px;
  align-items: center; justify-content: center;
}
```

```js
// Count-up animācija (intersection observer)
function initCountUp(selector) {
  const els = document.querySelectorAll(selector + ' [data-count]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || 0);
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);  // ease-out cubic
        el.textContent = (ease * target).toFixed(decimals);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}
// initCountUp('.logo-metrics');
```

---

## CS1: Case Study Cards Grid
**Izmantošana:** Aģentūras, freelancers, SaaS ar case studies — reāli projektu piemēri
**Atslēgvārdi:** portfolio, proof, results-focused

```
┌─────────────────────────────────────────┐
│  Mūsu projekti                  Visi →  │
│                                         │
│  ┌──────────────┐  ┌──────────────┐    │
│  │ [Attēls/bg]  │  │ [Attēls/bg]  │    │
│  │              │  │              │    │
│  │ Klients      │  │ Klients      │    │
│  │ Projekts     │  │ Projekts     │    │
│  │ +42% KPI ↑   │  │ 3× growth ↑  │    │
│  └──────────────┘  └──────────────┘    │
│  ┌──────────────┐  ┌──────────────┐    │
│  │ ...          │  │ ...          │    │
│  └──────────────┘  └──────────────┘    │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="case-studies">
  <div class="cs-header">
    <h2 class="cs-title">Mūsu projekti</h2>
    <a href="/projekti" class="cs-all-link">Visi projekti →</a>
  </div>
  <div class="cs-grid">
    <article class="cs-card">
      <div class="cs-card__visual" style="background:#2D3B2D">
        <!-- SVG / CSS pattern vai attēls -->
        <div class="cs-card__tag">E-commerce</div>
      </div>
      <div class="cs-card__body">
        <div class="cs-card__client">Uzņēmuma nosaukums</div>
        <h3 class="cs-card__title">Projekta nosaukums</h3>
        <div class="cs-card__result">
          <span class="cs-card__kpi">+42%</span>
          <span class="cs-card__kpi-label">konversiju pieaugums</span>
        </div>
      </div>
    </article>
    <!-- × 4 -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.case-studies { padding: 80px 0; }
.cs-header {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 40px;
}
.cs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
.cs-card { overflow: hidden; cursor: pointer; transition: transform .25s; }
.cs-card:hover { transform: translateY(-4px); }
.cs-card__visual {
  aspect-ratio: 16/9;
  position: relative; overflow: hidden;
}
.cs-card__tag {
  position: absolute; top: 16px; left: 16px;
  font-size: 10px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase;
  padding: 4px 10px;
  background: rgba(0,0,0,.4); color: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
}
.cs-card__body { padding: 20px 0 8px; }
.cs-card__client { font-size: 11px; opacity: .45; letter-spacing: .08em; margin-bottom: 4px; }
.cs-card__title  { font-size: 17px; font-weight: 600; margin-bottom: 12px; }
.cs-card__result { display: flex; align-items: baseline; gap: 8px; }
.cs-card__kpi    { font-size: 1.4rem; font-weight: 700; color: var(--color-accent); }
.cs-card__kpi-label { font-size: 12px; opacity: .55; }
@media (max-width: 640px) {
  .cs-grid { grid-template-columns: 1fr; }
}
```

---

## CS2: Case Study Horizontal Scroll
**Izmantošana:** Kad ir 5+ projekti, "magazine" sajūta, zīmola prezentācija
**Atslēgvārdi:** portfolio-forward, immersive, agency

```
┌─────────────────────────────────────────────────────────┐
│  Darba piemēri                                ← →       │
│                                                         │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ...  │
│  │ Liels att. │  │ Liels att. │  │ Liels att. │       │
│  │            │  │            │  │            │       │
│  │ Klients    │  │ Klients    │  │ Klients    │       │
│  │ +KPI       │  │ +KPI       │  │ +KPI       │       │
│  └────────────┘  └────────────┘  └────────────┘       │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="cs-scroll">
  <div class="cs-scroll__header">
    <h2>Darba piemēri</h2>
    <div class="cs-scroll__nav">
      <button class="cs-btn" id="csPrev">←</button>
      <button class="cs-btn" id="csNext">→</button>
    </div>
  </div>
  <div class="cs-scroll__track" id="csTrack">
    <article class="cs-item">
      <div class="cs-item__visual" style="background:#111"><!-- --></div>
      <div class="cs-item__meta">
        <span class="cs-item__tag">Industry</span>
        <h3 class="cs-item__title">Projekts</h3>
        <p class="cs-item__result">+67% online pārdošanas pieaugums</p>
      </div>
    </article>
    <!-- × N -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.cs-scroll { padding: 80px 0 80px var(--page-padding, 48px); }
.cs-scroll__header {
  display: flex; align-items: center; justify-content: space-between;
  padding-right: var(--page-padding, 48px); margin-bottom: 32px;
}
.cs-scroll__track {
  display: flex; gap: 20px;
  overflow-x: auto; scroll-snap-type: x mandatory;
  scrollbar-width: none; -ms-overflow-style: none;
  padding-right: var(--page-padding, 48px);
}
.cs-scroll__track::-webkit-scrollbar { display: none; }
.cs-item {
  flex: 0 0 400px; scroll-snap-align: start;
  cursor: pointer; transition: opacity .2s;
}
.cs-item__visual { height: 260px; }
.cs-item__meta { padding: 16px 0; }
.cs-item__tag { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; opacity: .4; }
.cs-item__title { font-size: 16px; font-weight: 600; margin: 6px 0; }
.cs-item__result { font-size: 13px; color: var(--color-accent); font-weight: 500; }
.cs-btn { background: none; border: 1px solid var(--color-border); width: 36px; height: 36px; cursor: pointer; font-size: 16px; transition: all .15s; }
.cs-btn:hover { background: var(--color-text); color: var(--color-bg); }
```

```js
const track = document.getElementById('csTrack');
document.getElementById('csPrev')?.addEventListener('click', () => track.scrollBy({ left: -420, behavior: 'smooth' }));
document.getElementById('csNext')?.addEventListener('click', () => track.scrollBy({ left:  420, behavior: 'smooth' }));
```

---

## ST1: Stats Row — 4 skaitļi
**Izmantošana:** Ātrs metrics snapshot — virs vai zem hero, pirms feature sekcijas
**Atslēgvārdi:** numbers, credibility, impact, above-fold

```
┌─────────────────────────────────────────┐
│                                         │
│  8.3/10      11        48h       50+    │
│  Quality   Aģenti   Izstrāde  Projekti  │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="stats-row">
  <div class="stats-row__inner">
    <div class="stat-item">
      <div class="stat-item__val"><span data-count="8.3" data-decimals="1">0</span><span class="stat-unit">/10</span></div>
      <div class="stat-item__label">Vidējais quality score</div>
    </div>
    <div class="stat-divider" aria-hidden="true"></div>
    <div class="stat-item">
      <div class="stat-item__val"><span data-count="11">0</span></div>
      <div class="stat-item__label">Specializēti AI aģenti</div>
    </div>
    <div class="stat-divider" aria-hidden="true"></div>
    <div class="stat-item">
      <div class="stat-item__val">48<span class="stat-unit">h</span></div>
      <div class="stat-item__label">No anketas līdz HTML</div>
    </div>
    <div class="stat-divider" aria-hidden="true"></div>
    <div class="stat-item">
      <div class="stat-item__val"><span data-count="50">0</span><span class="stat-unit">+</span></div>
      <div class="stat-item__label">Projekti pabeigti</div>
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.stats-row { border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); }
.stats-row__inner {
  display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
  align-items: center; padding: 40px var(--page-padding, 48px);
}
.stat-item { text-align: center; padding: 0 24px; }
.stat-item__val { font-size: clamp(1.8rem, 3.5vw, 2.8rem); font-weight: 700; line-height: 1; margin-bottom: 6px; }
.stat-unit { font-size: .55em; font-weight: 400; opacity: .55; }
.stat-item__label { font-size: 11px; opacity: .5; letter-spacing: .04em; line-height: 1.4; }
.stat-divider { width: 1px; height: 40px; background: var(--color-border); }
@media (max-width: 640px) {
  .stats-row__inner { grid-template-columns: 1fr 1fr; }
  .stat-divider { display: none; }
  .stats-row { border: none; }
}
```

---

## ST2: Stats + Context Bloks
**Izmantošana:** Kad katrs skaitlis prasa skaidrojumu — "8.3/10 jo mēs..." vai "48h, tas ietver..."
**Atslēgvārdi:** substantiated, B2B, enterprise, proof with context

```
┌─────────────────────────────────────────┐
│                                         │
│  ┌────────────────┐  ┌────────────────┐ │
│  │  8.3/10        │  │  48h           │ │
│  │  Quality score │  │  Izstrādes cikls│ │
│  │                │  │                │ │
│  │  Mēs uzskatām, │  │  No anketas    │ │
│  │  ka katrs darbs│  │  līdz gatavam  │ │
│  │  ir 8+.        │  │  HTML failam.  │ │
│  └────────────────┘  └────────────────┘ │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="stats-context">
  <div class="stats-context__grid">
    <div class="stat-ctx">
      <div class="stat-ctx__val">8.3<span>/10</span></div>
      <div class="stat-ctx__name">Quality score</div>
      <p class="stat-ctx__body">Katrai fāzei ir automātisks vērtējums. Zemāk par 6 — process apstājas un koriģē.</p>
    </div>
    <div class="stat-ctx">
      <div class="stat-ctx__val">48<span>h</span></div>
      <div class="stat-ctx__name">Izstrādes cikls</div>
      <p class="stat-ctx__body">No aizpildītas anketas līdz deploy-ready HTML/CSS/JS failiem publiskajos hostingos.</p>
    </div>
    <div class="stat-ctx">
      <div class="stat-ctx__val">11</div>
      <div class="stat-ctx__name">AI aģenti</div>
      <p class="stat-ctx__body">Katrs specializējas vienā disciplīnā — stratēģija, UX, copy, dizains, SEO, e-commerce.</p>
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.stats-context { padding: 80px 0; }
.stats-context__grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1px; background: var(--color-border); border: 1px solid var(--color-border);
}
.stat-ctx { background: var(--color-bg); padding: 40px 36px; }
.stat-ctx__val { font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 700; line-height: 1; margin-bottom: 6px; }
.stat-ctx__val span { font-size: .45em; opacity: .5; font-weight: 400; }
.stat-ctx__name { font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; opacity: .5; margin-bottom: 16px; }
.stat-ctx__body { font-size: 14px; line-height: 1.7; opacity: .65; }
@media (max-width: 768px) { .stats-context__grid { grid-template-columns: 1fr; } }
```

---

## AB1: Article / Blog Cards
**Izmantošana:** Blog, case studies, resursi — "Pēdējie raksti"
**Atslēgvārdi:** content-rich, SEO, expertise, editorial

```
┌─────────────────────────────────────────┐
│  Pēdējie raksti                 Visi →  │
│                                         │
│  ┌──────────┐ ┌──────────┐ ┌─────────┐ │
│  │[Attēls]  │ │[Attēls]  │ │[Attēls] │ │
│  │Kategorija│ │Kategorija│ │Kategorija│ │
│  │Virsraksts│ │Virsraksts│ │Virsraksts│ │
│  │Datums    │ │Datums    │ │Datums   │ │
│  └──────────┘ └──────────┘ └─────────┘ │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="articles">
  <div class="articles__header">
    <h2>Pēdējie raksti</h2>
    <a href="/blog" class="articles__more">Visi raksti →</a>
  </div>
  <div class="articles__grid">
    <article class="art-card">
      <a href="/raksts/slug" class="art-card__link">
        <div class="art-card__thumb" style="background:#2D3B2D">
          <!-- img vai CSS bg -->
        </div>
        <div class="art-card__body">
          <span class="art-card__cat">Kategorija</span>
          <h3 class="art-card__title">Raksta virsraksts — kopsavilkums</h3>
          <div class="art-card__meta">
            <span class="art-card__date">13. marts, 2026</span>
            <span class="art-card__read">4 min</span>
          </div>
        </div>
      </a>
    </article>
    <!-- × 3 -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.articles { padding: 80px 0; }
.articles__header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 36px; }
.articles__more { font-size: 13px; opacity: .5; text-decoration: none; transition: opacity .2s; }
.articles__more:hover { opacity: 1; }
.articles__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.art-card { }
.art-card__link { text-decoration: none; color: inherit; display: block; }
.art-card__thumb { aspect-ratio: 16/10; overflow: hidden; margin-bottom: 16px; }
.art-card__thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s ease; }
.art-card:hover .art-card__thumb img { transform: scale(1.04); }
.art-card__cat { font-size: 10px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; opacity: .45; }
.art-card__title { font-size: 16px; font-weight: 600; line-height: 1.4; margin: 6px 0 12px; }
.art-card__meta { display: flex; gap: 12px; font-size: 11px; opacity: .4; }
@media (max-width: 768px) { .articles__grid { grid-template-columns: 1fr; } }
```

---

## CS3: Photo Scatter Collage
**Izmantošana:** Zīmola "About" / "Mūsu stāsts" sekcija — attēli brīvi peldoši, nav grid
**Atslēgvārdi:** fashion, brand story, asymmetric, editorial, luxury, photographer portfolio
**Source:** JUUN.J About page — "THE DESIGNER" sekcija 2024

```
┌─────────────────────────────────────────────────────────┐
│  ┌────────┐                                             │
│  │[foto1] │          ZĪMOLS IR [VĀRDS UZVĀRDS]         │
│  │        │                                             │
│  └────────┘    ┌──────────────────┐                    │
│                │  [foto2 — liels] │                    │
│  THE DESIGNER  │                  │                    │
│  ──────────── │                  │                    │
│  Teksts...    │                  │                    │
│               └──────────────────┘                    │
│                          ┌──────────┐                  │
│  ┌──────────────┐        │ [foto3 — │                  │
│  │ [foto4 —     │        │ detaļa]  │                  │
│  │ portrets]    │        └──────────┘                  │
│  └──────────────┘                                       │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="scatter-collage">
  <div class="scatter-collage__inner">
    <!-- Lielie elementi — pozicionēti ar CSS grid + manual offsets -->
    <div class="scatter-collage__statement">
      <p class="scatter-collage__statement-text">ZĪMOLS IR PERSONAS VĀRDS</p>
    </div>

    <figure class="scatter-collage__photo scatter-collage__photo--sm scatter-collage__photo--tl">
      <img src="images/portrait-group.jpg" alt="Komanda" loading="lazy">
    </figure>

    <figure class="scatter-collage__photo scatter-collage__photo--lg scatter-collage__photo--cr">
      <img src="images/portrait-main.jpg" alt="Dizaineris" loading="lazy">
    </figure>

    <div class="scatter-collage__annotation scatter-collage__annotation--bl">
      <p class="scatter-collage__annotation-label">DIZAINERIS</p>
      <p class="scatter-collage__annotation-body">
        Zīmola dibinātāja stāsts — divos trijos teikumos. Kad, kur, kāpēc.
      </p>
    </div>

    <figure class="scatter-collage__photo scatter-collage__photo--md scatter-collage__photo--br">
      <img src="images/detail.jpg" alt="Detaļa" loading="lazy">
    </figure>

    <figure class="scatter-collage__photo scatter-collage__photo--md scatter-collage__photo--ml">
      <img src="images/portrait-3q.jpg" alt="Portrets" loading="lazy">
    </figure>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.scatter-collage {
  position: relative;
  padding: 80px 4vw 120px;
  background: #fff;
  overflow: hidden;
}
.scatter-collage__inner {
  position: relative;
  min-height: 80vh;
}

/* Galvenais statement */
.scatter-collage__statement {
  text-align: center;
  padding: 4rem 0 2rem;
}
.scatter-collage__statement-text {
  font-family: 'Barlow Condensed', 'Bebas Neue', Arial Black, sans-serif;
  font-size: clamp(5vw, 7vw, 8vw);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  line-height: 1;
  margin: 0;
}

/* Fotogrāfijas — brīvi peldoši izmēri */
.scatter-collage__photo {
  margin: 0;
  display: inline-block;
  position: relative;
}
.scatter-collage__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1);
}

/* Izmēri */
.scatter-collage__photo--sm { width: clamp(120px, 18vw, 200px); }
.scatter-collage__photo--md { width: clamp(200px, 28vw, 320px); }
.scatter-collage__photo--lg { width: clamp(300px, 38vw, 480px); }

/* Pozicionēšana — manual collage layout */
.scatter-collage__grid {
  display: grid;
  grid-template-columns: 1fr 1.6fr 1fr;
  grid-template-rows: auto auto auto;
  gap: 2rem 3rem;
  align-items: start;
}

/* Anotācija — peldoša etiķete */
.scatter-collage__annotation {
  max-width: 200px;
}
.scatter-collage__annotation-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
  opacity: 0.5;
}
.scatter-collage__annotation-body {
  font-size: 12px;
  line-height: 1.6;
  opacity: 0.7;
}

@media (max-width: 768px) {
  .scatter-collage__statement-text { font-size: clamp(8vw, 12vw, 14vw); }
  .scatter-collage__photo--lg { width: 85vw; }
  .scatter-collage__photo--md { width: 55vw; }
  .scatter-collage__photo--sm { width: 38vw; }
}
```

**Implementācijas padoms:**
- Faktiskā scatter pozicionēšana: CSS Grid + negatīvais `margin-top` uz dažiem foto
- Alternatīvi: `position: absolute` ar `top/left` vērtībām — lielāka kontrole, grūtāk responsive
- Mix-blend-mode: multiply → B&W foto uz balta fona sajaucas ar tekstu
- Foto skaits: 3–5 optimāls; vairāk kļūst haotisks

---

## Izmantošanas noteikumi

- **L1** = gandrīz vienmēr ieteicams B2B projektiem tūlīt aiz hero vai pēc stats
- **ST1** = ātrs metrics bloks, labi starp hero un features
- **ST2** = kad produkts prasa pamatojumu (B2B, premium)
- **CS1** vai **CS2** = kad ir reāli darbu piemēri — pievienot PIRMS vai PĒC testimonials
- **CS4** = kad portfolio IS produkts — dizaineris, studija, produktu dizains
- **AB1** = tikai ja klients ražo saturu; nav jāpievieno ja nav blog
- Count-up animācija (`data-count`) — obligāti pievienot JS helper `initCountUp()` script.js

**Izvēles kodi chief_agent SOLIS 3:** `L[1-2]` · `CS[1-4]` · `ST[1-2]` · `AB1`

---

## CS4: Asymmetric Works Scatter
**Izmantošana:** Dizaina studija · Produktu portfolio · Industrial design — projekti kā galvenais saturs
**Atslēgvārdi:** portfolio, studio, product-design, scatter, asymmetric, minimal
**Source:** Mirko/Littre design studio portfolio 2024

```
┌────────────────────────────────────────────────────────┐
│                                                        │
│                    [foto] [foto] [foto]                │
│                  [foto]  [foto]                        │
│                         [foto] [foto]                  │
│                                                        │
│  works                                                 │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="works-scatter">
  <div class="works-scatter__grid">
    <!-- Katra kartīte = projekts -->
    <article class="works-card" data-index="1">
      <button class="works-card__trigger" aria-label="Atvērt projektu Kombo" data-project="kombo">
        <div class="works-card__img-wrap">
          <img class="works-card__img" src="images/kombo-thumb.jpg" alt="Kombo — Wireless Charger" loading="lazy" width="360" height="260">
        </div>
      </button>
      <div class="works-card__meta">
        <span class="works-card__name">Kombo</span>
        <span class="works-card__cat">Wireless Charger</span>
      </div>
    </article>

    <article class="works-card" data-index="2">
      <button class="works-card__trigger" aria-label="Atvērt projektu Mushroom" data-project="mushroom">
        <div class="works-card__img-wrap">
          <img class="works-card__img" src="images/mushroom-thumb.jpg" alt="Mushroom — Wireless Charger" loading="lazy" width="280" height="320">
        </div>
      </button>
      <div class="works-card__meta">
        <span class="works-card__name">Mushroom</span>
        <span class="works-card__cat">Product Design</span>
      </div>
    </article>
    <!-- × 4–9 projekti -->
  </div>

  <!-- Masīvais "works" teksts apakšā kreisajā -->
  <div class="works-scatter__label" aria-hidden="true">works</div>
</section>

<!-- Projekta overlay modālis -->
<div class="project-modal" id="project-modal" role="dialog" aria-modal="true" aria-label="Projekts" hidden>
  <button class="project-modal__close" aria-label="Aizvērt">Close</button>

  <div class="project-modal__content">
    <!-- Split-panel foto -->
    <div class="project-modal__photos">
      <div class="project-modal__photo-primary">
        <img id="modal-photo-1" src="" alt="" loading="lazy">
      </div>
      <div class="project-modal__photo-secondary">
        <img id="modal-photo-2" src="" alt="" loading="lazy">
      </div>
    </div>

    <!-- Projekta info -->
    <div class="project-modal__info">
      <div class="project-modal__meta-left">
        <span class="project-modal__meta-label">Designed for</span>
        <span id="modal-client" class="project-modal__meta-value">Firm Design</span>
      </div>
      <div class="project-modal__meta-title">
        <h2 id="modal-title">Kombo</h2>
        <p id="modal-desc" class="project-modal__desc">…</p>
      </div>
      <div class="project-modal__meta-right">
        <span id="modal-date" class="project-modal__date">October 5th, 2022</span>
        <span id="modal-cat" class="project-modal__cat">Product Design · Industrial Design</span>
      </div>
    </div>

    <!-- Nākamais projekts -->
    <button class="project-modal__next" id="modal-next">
      <span class="project-modal__next-label">Next:</span>
      <span id="modal-next-name">Mushroom</span>
      <span class="project-modal__next-cat" id="modal-next-cat">Wireless charger</span>
    </button>
  </div>
</div>
<div class="project-modal__overlay" id="modal-overlay"></div>
```

**CSS (kopēt verbatim):**
```css
/* ── Works Scatter sekcija ── */
.works-scatter {
  position: relative;
  padding: clamp(48px, 8vw, 96px) clamp(24px, 5vw, 48px);
  overflow: hidden;
}

/* Masīvais "works" label */
.works-scatter__label {
  font-family: var(--font-display, 'Helvetica Neue', sans-serif);
  font-weight: 700;
  font-size: var(--display-size, clamp(10vw, 18vw, 22vw));
  line-height: 0.85;
  letter-spacing: -0.04em;
  color: #0A0A0A;
  text-transform: lowercase;
  margin-top: clamp(16px, 3vw, 32px);
  user-select: none;
}

/* Asimetriskais grid — CSS columns */
.works-scatter__grid {
  columns: 3;
  column-gap: clamp(8px, 1.5vw, 16px);
}

/* Katra kartīte */
.works-card {
  break-inside: avoid;
  margin-bottom: clamp(8px, 1.5vw, 16px);
}
.works-card__trigger {
  display: block;
  width: 100%;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;
  overflow: hidden;
}
.works-card__img-wrap {
  overflow: hidden;
  line-height: 0;
}
.works-card__img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.45s ease;
}
.works-card__trigger:hover .works-card__img {
  transform: scale(1.03);
}
.works-card__meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 8px 0 0;
}
.works-card__name {
  font-size: 13px;
  font-weight: 500;
}
.works-card__cat {
  font-size: 11px;
  opacity: 0.45;
  letter-spacing: 0.04em;
}

/* ── Projekta overlay modālis ── */
.project-modal__overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 200;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}
.project-modal__overlay.is-open {
  opacity: 1;
  pointer-events: auto;
}

.project-modal {
  position: fixed;
  inset: 0;
  background: #fff;
  z-index: 201;
  overflow-y: auto;
  overscroll-behavior: contain;
  opacity: 0;
  transform: translateY(20px);
  pointer-events: none;
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.project-modal.is-open {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.project-modal[hidden] { display: none; }

/* Aizvērt poga */
.project-modal__close {
  position: fixed;
  top: clamp(12px, 2vw, 24px);
  right: clamp(16px, 3vw, 32px);
  background: none;
  border: none;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.15s;
  z-index: 10;
  padding: 8px;
}
.project-modal__close:hover { opacity: 1; }

/* Saturs */
.project-modal__content {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(48px, 8vw, 96px) clamp(24px, 5vw, 48px) clamp(48px, 8vw, 96px);
}

/* Split-panel foto */
.project-modal__photos {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: clamp(8px, 1.5vw, 16px);
  margin-bottom: clamp(24px, 4vw, 48px);
}
.project-modal__photo-primary,
.project-modal__photo-secondary {
  overflow: hidden;
  line-height: 0;
}
.project-modal__photo-primary img,
.project-modal__photo-secondary img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.project-modal__photo-primary  { aspect-ratio: 16/9; }
.project-modal__photo-secondary { aspect-ratio: 3/4; }

/* Meta josla */
.project-modal__info {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 24px;
  align-items: start;
  padding: clamp(16px, 3vw, 32px) 0;
  border-top: 1px solid #E5E5E5;
  border-bottom: 1px solid #E5E5E5;
  margin-bottom: clamp(32px, 5vw, 64px);
}
.project-modal__meta-label {
  display: block;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.4;
  margin-bottom: 4px;
}
.project-modal__meta-value,
.project-modal__date,
.project-modal__cat { font-size: 13px; }
.project-modal__meta-right { text-align: right; }
.project-modal__meta-right .project-modal__date { display: block; opacity: 0.45; }
.project-modal__meta-right .project-modal__cat  { display: block; font-size: 11px; opacity: 0.4; margin-top: 2px; }

.project-modal__info h2 {
  font-size: clamp(1.4rem, 3vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
}
.project-modal__desc {
  font-size: 14px;
  line-height: 1.7;
  opacity: 0.65;
  max-width: 560px;
}

/* "Next: Project" navigācija */
.project-modal__next {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  background: none;
  border: none;
  cursor: pointer;
  text-align: right;
  padding: 0;
  margin-left: auto;
  transition: opacity 0.2s;
}
.project-modal__next:hover { opacity: 0.6; }
.project-modal__next-label {
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.4;
}
.project-modal__next #modal-next-name {
  font-size: clamp(1.2rem, 2.5vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.project-modal__next-cat {
  font-size: 11px;
  opacity: 0.4;
}

/* Mobile */
@media (max-width: 768px) {
  .works-scatter__grid { columns: 2; }
  .project-modal__photos { grid-template-columns: 1fr; }
  .project-modal__photo-secondary { display: none; }
  .project-modal__info { grid-template-columns: 1fr 1fr; }
  .project-modal__info > div:nth-child(2) { grid-column: 1 / -1; order: -1; }
}
@media (max-width: 480px) {
  .works-scatter__grid { columns: 1; }
}
```

**JS — modal atvēršana/aizvēršana + "Next" navigācija:**
```javascript
// Projektu datu bāze — pielāgot katram projektam
const PROJECTS = [
  {
    id: 'kombo',
    name: 'Kombo',
    cat: 'Product Design · Industrial Design',
    client: 'Firm Design',
    date: 'October 5th, 2022',
    desc: 'Littre creates a small piece just for you, dedicated to the concentration of study to your work from home.',
    photo1: 'images/kombo-1.jpg',
    photo2: 'images/kombo-2.jpg',
    next: 'mushroom'
  },
  {
    id: 'mushroom',
    name: 'Mushroom',
    cat: 'Wireless Charger',
    client: 'Littre',
    date: 'March 12th, 2023',
    desc: 'Organic form wireless charger inspired by mushroom silhouettes.',
    photo1: 'images/mushroom-1.jpg',
    photo2: 'images/mushroom-2.jpg',
    next: 'kombo'
  }
];

const modal   = document.getElementById('project-modal');
const overlay = document.getElementById('modal-overlay');

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;

  document.getElementById('modal-photo-1').src  = p.photo1;
  document.getElementById('modal-photo-2').src  = p.photo2;
  document.getElementById('modal-title').textContent    = p.name;
  document.getElementById('modal-desc').textContent     = p.desc;
  document.getElementById('modal-client').textContent   = p.client;
  document.getElementById('modal-date').textContent     = p.date;
  document.getElementById('modal-cat').textContent      = p.cat;

  const next = PROJECTS.find(x => x.id === p.next);
  if (next) {
    document.getElementById('modal-next-name').textContent = next.name;
    document.getElementById('modal-next-cat').textContent  = next.cat;
    document.getElementById('modal-next').dataset.next     = next.id;
  }

  modal.hidden = false;
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    overlay.classList.add('is-open');
  });
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  overlay.classList.remove('is-open');
  setTimeout(() => { modal.hidden = true; document.body.style.overflow = ''; }, 350);
}

document.querySelectorAll('.works-card__trigger').forEach(btn => {
  btn.addEventListener('click', () => openProject(btn.dataset.project));
});
document.querySelector('.project-modal__close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', closeModal);
document.getElementById('modal-next').addEventListener('click', function() {
  openProject(this.dataset.next);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
```

**Kad izmantot:**
- Dizaina studijas, produktu dizaineri, industrial designers
- Kad portfolio darbi IR produkti/vizuālie projekti (ne pakalpojumi)
- Optimāli 4–9 projekti (mazāk → CS1; vairāk → CS2 horizontāls scroll)
- Kopā ar `studio_minimal.md` stilu
