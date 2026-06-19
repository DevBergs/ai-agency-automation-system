# Scroll Reveal Sections — Progresīvas atklāšanas sekcijas

Sekcijas, kur saturs **izpeld pamazām kamēr lietotājs scrollo**. Ne statiskas kartītes — bet sekcijas kas sajūtas dzīvas. Trīs galvenie veidi: sticky scroll (fixēts vizuāls, mainās teksts), blur-fade stagger (elementi parādās secīgi), un process timeline (soļi parādās pa vienam).

**Kodi:** SR[N] = Scroll Reveal patterns

---

## SR1: Sticky Scroll — Fikēts vizuāls, mainās saturs
**Izmantošana:** "Kā tas strādā" ar 3-5 soļiem — **galvenais scroll efekts, ko lietotāji atceras**
**Atslēgvārdi:** immersive, process, how-it-works, storytelling
**Scroll garums:** `min-height: [soļu skaits × 100vh]` — katrs solis = 1 viewport scroll

```
┌─────────────────────────────────────────────────────────┐
│                          SCROLL ↓                       │
│                                                         │
│   ┌────────────────┐   │   ┌────────────────────────┐  │
│   │                │   │   │ Solis 1: Aktīvs         │  │
│   │  Vizuālais     │   │   │                         │  │
│   │  panelis (fix) │   │   │ Virsraksts...           │  │
│   │                │   │   │ Apraksts...             │  │
│   │  [Mainās tikai │   │   │                         │  │
│   │   fons/ikona]  │   │   │ ○ ● ○ ○ ○  (progress)   │  │
│   └────────────────┘   │   └────────────────────────┘  │
│                                                         │
│   (lietotājs scrollo → Solis 2, 3, 4...)                │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="sticky-steps" id="stickySteps">
  <!-- LEFT: Sticky vizuāls panelis -->
  <div class="sticky-steps__visual">
    <div class="sticky-steps__visual-inner" id="stickyVisual">
      <!-- Fons mainās ar JS data-step klasi -->
      <div class="sv-icon" id="svIcon"><!-- SVG vai liels skaitlis --></div>
      <div class="sv-progress">
        <span class="sv-dot active"></span>
        <span class="sv-dot"></span>
        <span class="sv-dot"></span>
        <span class="sv-dot"></span>
      </div>
    </div>
  </div>

  <!-- RIGHT: Scroll steps -->
  <div class="sticky-steps__content">
    <div class="sticky-step" data-step="0">
      <div class="ss-label">01</div>
      <h3 class="ss-title">Pirmais solis</h3>
      <p class="ss-body">Satura apraksts — kas notiek šajā solī, ko lietotājs saņem, kāds ir rezultāts.</p>
      <div class="ss-detail"><!-- Papildu tags, badge, link --></div>
    </div>
    <div class="sticky-step" data-step="1">
      <div class="ss-label">02</div>
      <h3 class="ss-title">Otrais solis</h3>
      <p class="ss-body">...</p>
    </div>
    <div class="sticky-step" data-step="2">
      <div class="ss-label">03</div>
      <h3 class="ss-title">Trešais solis</h3>
      <p class="ss-body">...</p>
    </div>
    <div class="sticky-step" data-step="3">
      <div class="ss-label">04</div>
      <h3 class="ss-title">Ceturtais solis</h3>
      <p class="ss-body">...</p>
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.sticky-steps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  max-width: 1100px;
  margin: 0 auto;
  padding: 80px var(--page-padding, 48px);
}

/* LEFT: sticky panelis */
.sticky-steps__visual {
  position: sticky;
  top: 10vh;
  height: 80vh;
}
.sticky-steps__visual-inner {
  height: 100%;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  border-radius: 16px;
  transition: background .5s ease;
}

/* RIGHT: scroll saturs */
.sticky-steps__content {
  padding-left: 5rem;
}
.sticky-step {
  min-height: 70vh;
  display: flex; flex-direction: column;
  justify-content: center;
  padding: 60px 0;
  opacity: .25;
  transition: opacity .4s ease;
}
.sticky-step.active { opacity: 1; }
.sticky-step:last-child { padding-bottom: 80px; }

.ss-label {
  font-size: 11px; font-weight: 600;
  letter-spacing: .2em; text-transform: uppercase;
  opacity: .4; margin-bottom: 16px;
}
.ss-title { font-size: clamp(1.4rem, 2.5vw, 2rem); font-weight: 600; line-height: 1.2; margin-bottom: 16px; }
.ss-body  { font-size: 15px; line-height: 1.75; opacity: .7; max-width: 42ch; }

/* Progress dots */
.sv-progress { display: flex; gap: 8px; margin-top: 32px; }
.sv-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-border); transition: background .3s, transform .3s; }
.sv-dot.active { background: var(--color-accent); transform: scale(1.3); }

/* Vizuāla fona maiņa pēc stepliem */
.sticky-steps__visual-inner[data-step="0"] { background: var(--step-0-bg, var(--color-surface)); }
.sticky-steps__visual-inner[data-step="1"] { background: var(--step-1-bg, var(--color-surface)); }
.sticky-steps__visual-inner[data-step="2"] { background: var(--step-2-bg, var(--color-surface)); }
.sticky-steps__visual-inner[data-step="3"] { background: var(--step-3-bg, var(--color-surface)); }

@media (max-width: 768px) {
  .sticky-steps { grid-template-columns: 1fr; }
  .sticky-steps__visual { display: none; }  /* mobile: tikai teksts */
  .sticky-steps__content { padding-left: 0; }
  .sticky-step { min-height: auto; opacity: 1; padding: 32px 0; border-bottom: 1px solid var(--color-border); }
}
```

```js
function initStickySteps(sectionId) {
  const section    = document.getElementById(sectionId);
  const steps      = section?.querySelectorAll('.sticky-step');
  const visual     = document.getElementById('stickyVisual');
  const dots       = section?.querySelectorAll('.sv-dot');
  if (!section || !steps) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = parseInt(e.target.dataset.step);

      // Aktivizē soli
      steps.forEach(s => s.classList.remove('active'));
      e.target.classList.add('active');

      // Mainās vizuālais panelis
      if (visual) visual.dataset.step = i;

      // Progress dots
      dots?.forEach((d, j) => d.classList.toggle('active', j === i));
    });
  }, { threshold: 0.5 });

  steps.forEach(s => io.observe(s));
}
// initStickySteps('stickySteps');
```

---

## SR2: Blur-Fade Stagger Reveal
**Izmantošana:** Feature saraksts, priekšrocību list, process soļi — **standarta variants "izpeld pamazām"**
**Atslēgvārdi:** scannable, staggered, clean-reveal, smooth
**Kad:** Jebkura sekcija, kas nav SR1 vai SR3, bet vajag dzīvāku ienākšanu

```
┌─────────────────────────────────────────┐
│  Virsraksts                             │
│                                         │
│  [scroll ↓]                             │
│                                         │
│  01  ←─── parādās                       │
│  Nosaukums                              │
│  Apraksts...                            │
│                                         │
│  02       ←─── parādās 80ms vēlāk       │
│  Nosaukums                              │
│                                         │
│  03              ←─── 160ms vēlāk       │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="blur-reveal-section">
  <div class="br-header">
    <h2>Sekcijas virsraksts</h2>
    <p class="br-sub">Apakšvirsraksts vai ievads.</p>
  </div>
  <div class="br-list" id="blurRevealList">
    <div class="br-item">
      <div class="br-item__num">01</div>
      <div class="br-item__content">
        <h3 class="br-item__title">Pirmā priekšrocība</h3>
        <p class="br-item__body">Apraksts — kas tas ir, kāpēc svarīgi, ko tas nozīmē klientam.</p>
      </div>
    </div>
    <div class="br-item">
      <div class="br-item__num">02</div>
      <div class="br-item__content">
        <h3 class="br-item__title">Otrā priekšrocība</h3>
        <p class="br-item__body">...</p>
      </div>
    </div>
    <!-- × N (ieteicami 4-6 elementi) -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.blur-reveal-section { padding: 80px var(--page-padding, 48px); }
.br-header { max-width: 640px; margin-bottom: 56px; }
.br-sub { font-size: 16px; opacity: .6; margin-top: 12px; line-height: 1.65; }

.br-list { display: flex; flex-direction: column; gap: 0; }
.br-item {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 2rem;
  align-items: start;
  padding: 32px 0;
  border-bottom: 1px solid var(--color-border);

  /* Sākuma stāvoklis — slēpts */
  opacity: 0;
  filter: blur(4px);
  transform: translateY(20px);
  transition:
    opacity    .6s cubic-bezier(0.22, 1, 0.36, 1),
    filter     .6s cubic-bezier(0.22, 1, 0.36, 1),
    transform  .6s cubic-bezier(0.22, 1, 0.36, 1);
}
.br-item:last-child { border-bottom: none; }
.br-item.in { opacity: 1; filter: blur(0); transform: none; }

.br-item__num {
  font-size: 11px; font-weight: 600;
  letter-spacing: .15em; text-transform: uppercase;
  color: var(--color-accent); opacity: .6;
  padding-top: 4px;
}
.br-item__title { font-size: clamp(1rem, 1.8vw, 1.25rem); font-weight: 600; margin-bottom: 8px; }
.br-item__body  { font-size: 14px; line-height: 1.7; opacity: .65; max-width: 60ch; }
```

```js
function initBlurReveal(listId, staggerMs = 80) {
  const list = document.getElementById(listId);
  if (!list) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    list.querySelectorAll('.br-item').forEach(el => el.classList.add('in'));
    return;
  }

  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.br-item')
        .forEach((item, i) => setTimeout(() => item.classList.add('in'), i * staggerMs));
    });
  }, { threshold: 0.1 }).observe(list);
}
// initBlurReveal('blurRevealList', 80);
```

---

## SR3: Process Timeline — Horizontāls scroll
**Izmantošana:** Procesa soļi timeline veidā (pa kreisi → labajā), chronological history
**Atslēgvārdi:** process, timeline, steps, sequential

```
┌─────────────────────────────────────────────────────────┐
│  Process / Timeline                                      │
│                                                         │
│  ①──────────②──────────③──────────④──────────⑤        │
│  │           │           │           │           │       │
│  Solis 1   Solis 2    Solis 3    Solis 4    Solis 5     │
│  Apraksts  Apraksts   Apraksts   Apraksts   Apraksts    │
│                                                         │
│                           ← Scrollo uz priekšu →        │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="process-timeline">
  <div class="pt-header">
    <h2>Darba process</h2>
  </div>
  <div class="pt-track">
    <div class="pt-line" aria-hidden="true"></div>
    <div class="pt-step">
      <div class="pt-step__dot"></div>
      <div class="pt-step__num">01</div>
      <h3 class="pt-step__title">Anketa</h3>
      <p class="pt-step__body">15 minūtes — projekta dati, mērķi, auditorija.</p>
    </div>
    <div class="pt-step">
      <div class="pt-step__dot"></div>
      <div class="pt-step__num">02</div>
      <h3 class="pt-step__title">Stratēģija</h3>
      <p class="pt-step__body">F1 aģents analizē un veido konversijas pamatu.</p>
    </div>
    <!-- × N soļi -->
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.process-timeline { padding: 80px 0; overflow: hidden; }
.pt-header { padding: 0 var(--page-padding, 48px) 48px; }

.pt-track {
  position: relative;
  display: flex; gap: 0;
  overflow-x: auto; scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding: 0 var(--page-padding, 48px) 40px;
}
.pt-track::-webkit-scrollbar { display: none; }

/* Verbinošā horizontālā līnija */
.pt-line {
  position: absolute;
  top: 16px;  /* dot centra augstums */
  left: var(--page-padding, 48px);
  right: var(--page-padding, 48px);
  height: 1px;
  background: var(--color-border);
  pointer-events: none;
}

.pt-step {
  flex: 0 0 220px;
  scroll-snap-align: start;
  padding-top: 48px;  /* vieta virs dot+līnijas */
  padding-right: 32px;
  position: relative;

  opacity: 0; transform: translateY(16px);
  transition: opacity .5s ease, transform .5s ease;
}
.pt-step.in { opacity: 1; transform: none; }

.pt-step__dot {
  position: absolute;
  top: 8px; left: 0;
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  transition: border-color .3s, background .3s;
}
.pt-step.active .pt-step__dot {
  background: var(--color-accent);
  border-color: var(--color-accent);
}
.pt-step__num   { font-size: 10px; font-weight: 600; letter-spacing: .15em; opacity: .4; margin-bottom: 10px; }
.pt-step__title { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
.pt-step__body  { font-size: 13px; line-height: 1.6; opacity: .6; }
```

```js
function initTimeline(selector) {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.pt-step')
        .forEach((s, i) => setTimeout(() => s.classList.add('in', 'active'), i * 100));
    });
  }, { threshold: 0.15 }).observe(document.querySelector(selector));
}
// initTimeline('.process-timeline');
```

---

## SR4: Large Text Progressive Reveal
**Izmantošana:** Manifesta sekcija, misijas teksts, "kāpēc mēs eksistējam" — **labi editorial/luxury stilam**
**Atslēgvārdi:** manifesto, editorial, brand-statement, impactful

```
┌─────────────────────────────────────────┐
│                                         │
│  ── scroll ↓ ──                         │
│                                         │
│  Mēs ticam,       ← parādās vārds pēc  │
│  ka labs           vārda vai teikums    │
│  dizains sākas     pēc teikuma          │
│  ar jautājumu,                          │
│  nevis atbildi.                         │
│                                         │
└─────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="manifesto-reveal">
  <div class="mr-inner">
    <p class="mr-text" id="manifestoText">
      <!-- JS sadalīs pa vārdiem un pievienos animāciju klases -->
      Mēs ticam, ka labs dizains sākas ar jautājumu, nevis atbildi. Ka katra mājaslapa ir stāsts. Ka process, kurā tā tiek radīta, nosaka rezultātu — ne dizaineris viens.
    </p>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.manifesto-reveal { padding: 120px var(--page-padding, 48px); }
.mr-inner { max-width: 820px; margin: 0 auto; }
.mr-text {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  line-height: 1.5; font-weight: 300;
}
.mr-word {
  display: inline;
  opacity: .15;
  transition: opacity .4s ease;
}
.mr-word.lit { opacity: 1; }
```

```js
function initManifestoReveal(id) {
  const el = document.getElementById(id);
  if (!el) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.querySelectorAll('.mr-word').forEach(w => w.classList.add('lit'));
    return;
  }

  // Sadalīt pa vārdiem
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => `<span class="mr-word">${w} </span>`).join('');
  const spans = el.querySelectorAll('.mr-word');

  // Scroll-driven reveal
  function update() {
    const rect = el.getBoundingClientRect();
    const h = window.innerHeight;
    const progress = 1 - (rect.bottom / (h + rect.height));
    const lit = Math.floor(progress * spans.length * 1.4);  // 1.4× overscan
    spans.forEach((s, i) => s.classList.toggle('lit', i < lit));
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}
// initManifestoReveal('manifestoText');
```

---

---

## SR5: Timeline Year Journey
**Izmantošana:** Zīmola/uzņēmuma vēsture — gadi kā primārais vizuāls elements, katrs gads atšķirīgā izmērā
**Atslēgvārdi:** brand history, journey, fashion, editorial, milestones, luxury
**Source:** JUUN.J "OUR JOURNEY" sekcija 2024

```
┌─────────────────────────────────────────────────────────┐
│                   OUR JOURNEY                           │
│  ─────────────────────────────────────────────          │
│  1999  ────────────────  [foto]  ──  Zīmola sākums...   │
│  ─────────────────────────────────────────────          │
│  2007  ────────────────  [foto]  ──  Pirmais paris...   │
│  ─────────────────────────────────────────────          │
│  2012  ────────────────  [foto]  ──  Starptautiski...   │  ← LIELĀKAIS skaitlis
│  ─────────────────────────────────────────────          │
│  2016  ────────────────            Sadarbība...         │
│  ─────────────────────────────────────────────          │
│  2020  ────────────────            Ilgtspēja...         │
│  ─────────────────────────────────────────────          │
│  TAGAD ────────────────  [foto]  ──  Turpinās...        │
└─────────────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="timeline-journey">
  <h2 class="timeline-journey__heading">OUR JOURNEY</h2>

  <div class="timeline-journey__list">
    <div class="timeline-journey__row" data-year="1999">
      <div class="timeline-journey__year">1999</div>
      <div class="timeline-journey__divider"></div>
      <div class="timeline-journey__photo">
        <!-- Opcija: foto vai tukšs -->
      </div>
      <div class="timeline-journey__text">
        <p>Pirmais sasniegums — īss apraksts vienā vai divos teikumos.</p>
      </div>
    </div>

    <div class="timeline-journey__row timeline-journey__row--key" data-year="2012">
      <div class="timeline-journey__year">2012</div>
      <div class="timeline-journey__divider"></div>
      <div class="timeline-journey__photo">
        <img src="images/2012.jpg" alt="2012" loading="lazy">
      </div>
      <div class="timeline-journey__text">
        <p>Izšķirošais moments — garāks apraksts. Šī rinda ir lielākā vizuāli.</p>
      </div>
    </div>

    <div class="timeline-journey__row timeline-journey__row--present" data-year="present">
      <div class="timeline-journey__year">TAGAD</div>
      <div class="timeline-journey__divider"></div>
      <div class="timeline-journey__photo">
        <img src="images/present.jpg" alt="Tagad" loading="lazy">
      </div>
      <div class="timeline-journey__text">
        <p>Šodienas stāvoklis — kas notiek tagad.</p>
      </div>
    </div>
  </div>
</section>
```

**Layout CSS (kopēt verbatim):**
```css
.timeline-journey {
  padding: 80px 4vw;
  background: #fff;
  color: #000;
}

.timeline-journey__heading {
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  font-weight: 400;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-align: center;
  margin: 0 0 48px;
}

.timeline-journey__list {
  display: flex;
  flex-direction: column;
}

/* Katra rinda */
.timeline-journey__row {
  display: grid;
  grid-template-columns: 140px 1fr auto auto;
  align-items: center;
  gap: 0 24px;
  border-top: 1px solid #e0e0e0;
  padding: 20px 0;
  transition: background 0.2s;
}
.timeline-journey__row:last-child {
  border-bottom: 1px solid #e0e0e0;
}

/* Gads — galvenais vizuālais elements */
.timeline-journey__year {
  font-family: 'Barlow Condensed', 'Bebas Neue', Arial Black, sans-serif;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

/* Atslēgas gads — lielāks, dominē */
.timeline-journey__row--key .timeline-journey__year {
  font-size: clamp(3.5rem, 7vw, 6rem);
  margin: -0.3em 0;
}

/* Neesošs foto — tukšs */
.timeline-journey__divider {
  height: 1px;
  background: #e0e0e0;
  flex: 1;
}

/* Foto — center kolonna */
.timeline-journey__photo {
  width: clamp(80px, 14vw, 160px);
  flex-shrink: 0;
}
.timeline-journey__photo img {
  display: block;
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  filter: grayscale(1);
}

/* Teksts labajā */
.timeline-journey__text {
  max-width: 300px;
  min-width: 180px;
}
.timeline-journey__text p {
  font-size: 12px;
  line-height: 1.6;
  opacity: 0.65;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .timeline-journey__row {
    grid-template-columns: 80px 1fr;
    grid-template-rows: auto auto;
  }
  .timeline-journey__photo { display: none; }
  .timeline-journey__text { grid-column: 2; max-width: 100%; }
}
```

```js
// Scroll reveal — katrs row parādās ienākot viewport
(function initTimelineReveal() {
  const rows = document.querySelectorAll('.timeline-journey__row');
  if (!rows.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  rows.forEach(row => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(16px)';
    row.style.transition = 'opacity 500ms ease, transform 500ms ease';
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'none';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  rows.forEach(row => io.observe(row));
})();
```

---

## Izvēles noteikumi

| Pattern | Kad izmantot | Izmantot kopā ar |
|---|---|---|
| **SR1** Sticky steps | "Kā tas strādā" ar 3-5 soļiem | F3 alt, H2 split hero |
| **SR2** Blur-fade stagger | Jebkura priekšrocību/features list | Jebkurš stils |
| **SR3** Timeline | Vēsture, chronological process, roadmap | editorial, corporate stili |
| **SR4** Manifesto | Brand statement, misija, "kāpēc mēs" | organic, luxury, editorial stili |
| **SR5** Year Journey | Zīmola vēsture ar gadskaitļiem, fashion/editorial | luxury_editorial V4, editorial_story |

**Performance noteikumi:**
- SR1: `will-change: opacity` uz `.sticky-step` — ne `transform` (sticky context ierobežojumi)
- SR2: `filter: blur()` ar GPU layer — pievienot `will-change: filter, opacity, transform`
- SR4: `passive: true` scroll listener — obligāts; vārdu skaits > 100 → pārskatīt performance
- SR5: `IntersectionObserver` ar `threshold: 0.15` — viegls, nav jāoptimizē papildu
- Vienmēr: `prefers-reduced-motion` pārbaude — ja `reduce`, parādīt visu uzreiz bez animācijas

**Izvēles kodi chief_agent SOLIS 3:** `SR[1-5]`
