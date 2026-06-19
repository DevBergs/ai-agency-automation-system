# Layout: Chapter Narrative

**Apraksts:** Lapa kā stāsts ar skaidru dramaturģiju. Nav tradicionālas sekciju secības — ir prologs, numurētas nodaļas un epilogs. Katrai nodaļai ir nosaukums, numurs un naratīvs mērķis. Nav satura padeve, nav grid ar feature kartītēm pēc kārtas — ir pieredze.
**Izmantot ar:** `narrative_cinematic.md` stilu (obligāti) · var arī ar `luxury_editorial`
**Tipiskā industrijā:** Agencies · Ambitious SaaS · Consulting · AI Products · Brands ar stāstu

---

## Sekciju secība

```
0. NAV               ← fixed/sticky, rāda aktīvo nodaļu nosaukumu (JS tracking)
1. PROLOGUE          ← pilnekrāns hero, teksts apakšā vai centrā, scroll hint
2. CHAPTER 01        ← problēma / sāpes / kāpēc tagadēja situācija neder
3. CHAPTER 02        ← risinājums / sistēma / process — pipeline vai steps
4. CHAPTER 03        ← rezultāts / proof / metrics — skaitļi + quotes
5. EPILOGUE / CTA    ← aicinājums, vienkāršs, dramātisks
6. FOOTER            ← minimal
```

**Iespējas paplašināt:**
- `CHAPTER 04` = testimoniāls / klients stāsts (ja daudz proof)
- `INTERLUDE` = izolēts quote sekcija starp nodaļām (viena rindkopa, centrēta, lielā fonts)

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.
Šis layout ir dramaturģisks — slotu skaits var mainīties (min S1–S5, max S1–S7).

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `prologue` | H4 / H6 (pilnekrāns, teksts apakšā, scroll hint) |
| S2 | `chapter_problem` | — (chapter bloks Variant A: 2-col ar pain list) |
| S3 | `chapter_solution` | — (chapter bloks Variant B: pilna platuma pipeline) |
| S4 | `chapter_proof` | — (Variant C: teksts + metrics) / CS1 / ST1 |
| S4b | `interlude` *(optional)* | T2 (izolēts citāts starp nodaļām) |
| S5 | `epilogue` | C1 (centrēts, dramatisks, minimāls) |

**OBLIGĀTI:** S1 (prologue) + S5 (epilogue) — bez tiem layout zaudē dramaturģiju.
**Nav atļauts:** parastu hero, features grid, sarakstu CTA — iznīcina nodaļu stāstu.

---

## 0. Nav — Chapter Tracker

```html
<nav id="mainNav">
  <div class="nav-logo">BRAND</div>
  <div class="nav-ch" id="chDisp">Prologs</div>
  <a href="#epilogue" class="nav-cta">Sākt projektu</a>
</nav>
```

```css
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  padding: 24px 56px;
  display: flex; align-items: center; justify-content: space-between;
  transition: all .3s;
}
nav.scrolled {
  background: rgba(8,9,10,.9);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(232,226,217,.12);
}
.nav-ch { font-size: 11px; color: rgba(232,226,217,.45); letter-spacing: .12em; }
```

```js
const sects = [
  { id: 'sect-prologue', name: 'Prologs' },
  { id: 'sect-01',       name: '01 · [Nodaļas nosaukums]' },
  { id: 'sect-02',       name: '02 · [Nodaļas nosaukums]' },
  { id: 'sect-03',       name: '03 · [Nodaļas nosaukums]' },
  { id: 'epilogue',      name: 'Epilogs' },
];
const disp = document.getElementById('chDisp');
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 40);
  for (let i = sects.length - 1; i >= 0; i--) {
    const el = document.getElementById(sects[i].id);
    if (el && el.getBoundingClientRect().top <= 80) {
      disp.textContent = sects[i].name; break;
    }
  }
});
```

---

## 1. Prologue

```html
<section class="prologue" id="sect-prologue">
  <!-- bg grid vai glow → stils nosaka -->
  <div class="prologue-content">
    <div class="ch-label">Prologs</div>
    <h1 class="prologue-title"><!-- H1 ar em italic --></h1>
    <div class="prologue-meta">
      <p class="prologue-sub"><!-- Tagline, 15-18px --></p>
      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span>Ritini</span>
      </div>
    </div>
  </div>
</section>
```

```css
.prologue {
  min-height: 100vh;
  display: flex; flex-direction: column;
  justify-content: flex-end;  /* teksts apakšā */
  padding: 0 64px 80px;
  position: relative; overflow: hidden;
}
.prologue-content { position: relative; max-width: 1060px; }
.prologue-meta    { display: flex; align-items: flex-end; gap: 48px; }
.scroll-hint      { margin-left: auto; display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 9px; letter-spacing: .18em; text-transform: uppercase; color: var(--dim); }
.scroll-line      { width: 1px; height: 52px; background: linear-gradient(var(--dim), transparent); animation: pulse 2s ease-in-out infinite; }
@keyframes pulse  { 0%,100%{opacity:.3} 50%{opacity:1} }
```

**Layout CSS (kopēt verbatim):**
```css
.prologue {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  position: relative;
  overflow: hidden;
}
```

---

## 2. Chapter (universāls bloks — atkārto ar ID sect-01, sect-02, sect-03...)

```html
<section class="chapter" id="sect-01">
  <div class="ch-inner">
    <div class="ch-label">01 · Nodaļas nosaukums</div>
    <div class="ch-bg-num">01</div>  <!-- dekoratīvs, opacity .05 -->

    <!-- Variants A: 2-kolonnu grid (problēma ar list) -->
    <div class="ch-grid-split">
      <div class="ch-left"><!-- virsraksts + ievadteksts --></div>
      <div class="ch-right"><!-- pain list / proof list / pipeline --></div>
    </div>

    <!-- Variants B: pilna platuma (virsraksts + steps/pipeline) -->
    <div class="ch-full"><!-- virsraksts + horizontālais pipeline --></div>

    <!-- Variants C: 2-kolonnu (teksts + metrics grid) -->
    <div class="ch-grid-split">
      <div class="ch-left"><!-- teksts + CTA --></div>
      <div class="ch-right"><!-- metrics 2×2 grid --></div>
    </div>
  </div>
</section>
```

```css
.chapter { padding: 140px 64px; }
.ch-inner { max-width: 1060px; margin: 0 auto; }

/* Variants A & C: 2-kolonnu split */
.ch-grid-split {
  display: grid;
  grid-template-columns: 1fr 1.45fr;
  gap: 5rem;
  align-items: start;
}

/* Variants B: pilna platuma */
.ch-full { max-width: 1060px; }
```

**Layout CSS (kopēt verbatim):**
```css
.chapter {
  padding: 140px 64px;
}
.ch-grid-split {
  display: grid;
  grid-template-columns: 1fr 1.45fr;
  gap: 5rem;
  align-items: start;
}
```

---

## 3. Epilogue / CTA

```html
<section class="epilogue" id="epilogue">
  <!-- bg glow vai gradient overlay -->
  <div class="epilogue-inner">
    <div class="ch-label" style="justify-content:center;">Epilogs · Tava kārta</div>
    <h2 class="epilogue-title"><!-- 3 rindas, italic em --></h2>
    <p class="epilogue-sub"><!-- 1-2 rindkopas --></p>
    <a href="#" class="btn-primary">Aizpildīt anketu →</a>
  </div>
</section>
```

```css
.epilogue {
  min-height: 80vh;
  display: flex; flex-direction: column;
  justify-content: center;
  padding: 120px 64px;
  text-align: center;
  border-top: 1px solid var(--dim);
  position: relative; overflow: hidden;
}
.epilogue-inner { position: relative; max-width: 660px; margin: 0 auto; }
```

**Layout CSS (kopēt verbatim):**
```css
.epilogue {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.epilogue-inner {
  position: relative;
  max-width: 660px;
  margin: 0 auto;
}
```

---

## Reveal animācijas (standarts šim layoutam)

```js
// Universālais reveal
const io = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) x.target.classList.add('in');
}), { threshold: 0.1 });
document.querySelectorAll('.r').forEach(el => io.observe(el));

// Stagger funkcija (list items, pipeline phases, metrics)
function staggerReveal(listSelector, itemSelector, delayMs = 80) {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting)
        e.target.querySelectorAll(itemSelector)
          .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * delayMs));
    });
  }, { threshold: 0.1 }).observe(document.querySelector(listSelector));
}
// Piemēri:
// staggerReveal('.pain-list', '.pain-item', 90);
// staggerReveal('.pipeline', '.pipe-ph', 55);
// staggerReveal('.metrics', '.metric', 70);
```

```css
/* Base reveal klase */
.r { opacity: 0; transform: translateY(32px); transition: opacity .7s ease, transform .7s ease; }
.r.in { opacity: 1; transform: none; }

/* Pain items — slide from right */
.pain-item { opacity: 0; transform: translateX(18px); transition: all .45s ease; }
.pain-item.in { opacity: 1; transform: none; }

/* Pipeline phases — slide from bottom */
.pipe-ph { opacity: 0; transform: translateY(14px); transition: all .35s ease; }
.pipe-ph.in { opacity: 1; transform: none; }

/* Metrics — scale in */
.metric { opacity: 0; transform: scale(.95); transition: all .4s ease; }
.metric.in { opacity: 1; transform: none; }
```

---

## Noteikumi

- Katrai nodaļai **obligāts** ir `.ch-label` ar numuru un nosaukumu (vizuāls naratīva lēciens)
- Prologs + Epilogs ir dramaturģijas stūrakmeņi — neaizstāt ar parastu hero + CTA
- Nav chapter tracking JS ir **obligāts** — bez tā lietotājs zaudē orientāciju garā lapā
- Sekciju bg jāmainās pa nodaļām (pat minimāli) — vienas krāsas lapa iznīcina nodaļu atdalīšanas efektu
- Katrai nodaļai savs `id="sect-[xx]"` — nav tracker nepieciešams
- Mobilajā versijā: `.ch-grid-split` → `grid-template-columns: 1fr`, `.pipeline` → `flex-wrap:wrap`
