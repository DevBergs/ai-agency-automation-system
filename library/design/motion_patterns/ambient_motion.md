# Motion Patterns: Ambient Motion

Foniskie un ambientālie kustību efekti — nekad netraucē saturam, vienmēr paliek fonā.
Izmantot kā fona slāni papildus PRIMARY motion failam.

---

## 1. floating_elements_system

**Use case:** Organic brand, luxury, wellness, premium supplements, tech/AI backgrounds
**Trigger:** Idle + scroll
**Behavior:** Elementi (ģeometriski, organiskās formas, zvaigznītes, apļi) lēni peld pa ekrāna fonu — nekad nešķērso saturu. Uz scroll elements ietekmējas ar parallax faktoru.

### HTML
```html
<div class="floating-bg" aria-hidden="true">
  <div class="float-el" data-speed="0.3" data-size="120" style="left:10%;top:20%"></div>
  <div class="float-el" data-speed="0.5" data-size="80"  style="left:70%;top:50%"></div>
  <div class="float-el" data-speed="0.2" data-size="200" style="left:40%;top:75%"></div>
  <div class="float-el" data-speed="0.4" data-size="60"  style="left:85%;top:15%"></div>
</div>
```

### CSS
```css
.floating-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.float-el {
  position: absolute;
  border-radius: 50%;
  background: var(--color-accent);
  opacity: 0.04;
  will-change: transform;
  /* Forma pielāgojama — border-radius: 30% 70% 70% 30% / 30% 30% 70% 70% organiskam */
}
@media (prefers-reduced-motion: reduce) {
  .floating-bg { display: none; }
}
```

### JS
```js
function initFloatingElements() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const els = document.querySelectorAll('.float-el');

  // Piešķir izmērus no data atribūta
  els.forEach(el => {
    const size = el.dataset.size || 100;
    el.style.width  = size + 'px';
    el.style.height = size + 'px';
  });

  // Lēna idle animācija (sin/cos orbit)
  let t = 0;
  function idleTick() {
    t += 0.003;
    els.forEach((el, i) => {
      const phase  = i * (Math.PI * 2 / els.length);
      const dx     = Math.sin(t + phase) * 20;
      const dy     = Math.cos(t * 0.7 + phase) * 14;
      el.dataset.idleX = dx;
      el.dataset.idleY = dy;
    });
    requestAnimationFrame(idleTick);
  }
  idleTick();

  // Scroll parallax (papildus idle kustībai)
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    els.forEach(el => {
      const speed  = parseFloat(el.dataset.speed) || 0.3;
      const idleX  = parseFloat(el.dataset.idleX) || 0;
      const idleY  = parseFloat(el.dataset.idleY) || 0;
      el.style.transform = `translate(${idleX}px, ${idleY + y * speed * -1}px)`;
    });
  }, { passive: true });
}

// initFloatingElements();
```

**Noteikumi:**
- Opacity max 0.06 — elementiJābūt gandrīz neredzamiem
- Neizmantot uz `conversion_landing` layout — novērš fokus no CTA
- Formām: apļi luxury/organic; kvadrāti/rombi tech; pusmēness wellness

---

## 2. background_gradient_motion

**Use case:** Hero fons, section fons, globāls ambient — jebkurā stilā
**Trigger:** Idle (CSS animācija, bez JS)
**Behavior:** Gradient fons lēni mainās — krāsu pāreja rotē vai pulsē. Tīri CSS `@keyframes`, bez JS, minimāla CPU slodze.

### CSS
```css
/* Variācija A: Rotējoša conic-gradient */
.gradient-motion-a {
  background: conic-gradient(
    from var(--angle, 0deg) at 50% 50%,
    var(--color-bg)     0deg,
    var(--color-accent) 120deg,
    var(--color-bg)     240deg,
    var(--color-bg)     360deg
  );
  animation: gradient-rotate 12s linear infinite;
}

@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

@keyframes gradient-rotate {
  to { --angle: 360deg; }
}

/* Variācija B: Viļņojošs radial-gradient */
.gradient-motion-b {
  background:
    radial-gradient(ellipse 80% 60% at 20% 30%, var(--color-accent-muted) 0%, transparent 60%),
    radial-gradient(ellipse 60% 80% at 80% 70%, var(--color-secondary-muted) 0%, transparent 60%),
    var(--color-bg);
  background-size: 200% 200%;
  animation: gradient-wave 16s ease-in-out infinite alternate;
}

@keyframes gradient-wave {
  0%   { background-position: 0% 0%, 100% 100%; }
  50%  { background-position: 50% 30%, 60% 70%; }
  100% { background-position: 100% 100%, 0% 0%; }
}

/* Variācija C: Mesh gradient pulse (dark/tech stili) */
.gradient-motion-c {
  background:
    radial-gradient(circle at 30% 50%, rgba(var(--accent-rgb), 0.15) 0%, transparent 50%),
    radial-gradient(circle at 70% 50%, rgba(var(--secondary-rgb), 0.08) 0%, transparent 50%),
    var(--color-bg);
  animation: gradient-pulse 8s ease-in-out infinite alternate;
}

@keyframes gradient-pulse {
  0%   { opacity: 0.6; }
  100% { opacity: 1; }
}

/* Reduced motion — izslēdz animāciju, patur gradientu statiskā stāvoklī */
@media (prefers-reduced-motion: reduce) {
  .gradient-motion-a,
  .gradient-motion-b,
  .gradient-motion-c {
    animation: none;
  }
}
```

### Izmantošana
```html
<!-- Hero fons: -->
<section class="hero gradient-motion-b">
  <!-- ... -->
</section>

<!-- Globāls body ambient: -->
<body class="gradient-motion-c">
  <!-- ... -->
</body>
```

**Noteikumi:**
- Variācija A: Luxury/organic — subtils krāsu rotācija
- Variācija B: Organic brand, premium — "dzīvs" fons
- Variācija C: Tech/dark — dziļuma efekts bez distraction
- `@property --angle` atbalstu pārbaudi (Chrome/Edge 93+, Firefox 128+)
- Opacity/alpha — max 15% akcentkrāsai fonā

---

## 3. scroll_snap_sections

**Use case:** Storytelling lapas, premium produkti, editorial — kur katrs "lappuses pagrieziens" ir vēstījuma punkts
**Trigger:** Scroll
**Behavior:** Lapas sekcijas "snap" uz pilnekrānu kā PowerPoint slides. Scroll ir tikai iedarbinātājs — fiziski lapa lec no sekcijas uz sekciju.

### HTML
```html
<div class="snap-container">
  <section class="snap-section" id="s1"><!-- Hero --></section>
  <section class="snap-section" id="s2"><!-- Content --></section>
  <section class="snap-section" id="s3"><!-- CTA --></section>
</div>

<!-- Navigācija (dots) -->
<nav class="snap-nav" aria-label="Sekciju navigācija">
  <button class="snap-dot active" data-target="s1" aria-label="1. sekcija"></button>
  <button class="snap-dot" data-target="s2" aria-label="2. sekcija"></button>
  <button class="snap-dot" data-target="s3" aria-label="3. sekcija"></button>
</nav>
```

### CSS
```css
.snap-container {
  height: 100dvh;
  overflow-y: scroll;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  overscroll-behavior-y: contain;
}

.snap-section {
  height: 100dvh;
  scroll-snap-align: start;
  scroll-snap-stop: always; /* Neļauj priekšlaicīgi izlaist sekcijas */
  overflow: hidden;
  position: relative;
}

/* Navigācijas dots */
.snap-nav {
  position: fixed;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.snap-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-text);
  opacity: 0.25;
  border: none;
  cursor: pointer;
  transition: opacity 250ms ease, transform 250ms ease;
}
.snap-dot.active {
  opacity: 1;
  transform: scale(1.5);
}

/* Mobile: snap var būt smagāks — piedāvā 'proximity' alternatīvu */
@media (max-width: 768px) {
  .snap-container {
    scroll-snap-type: y proximity; /* Mazāk agresīvs mobilajam */
  }
}

@media (prefers-reduced-motion: reduce) {
  .snap-container {
    scroll-snap-type: none;
    scroll-behavior: auto;
  }
}
```

### JS
```js
function initScrollSnap(containerSel, dotSel) {
  const container = document.querySelector(containerSel);
  const dots      = document.querySelectorAll(dotSel);
  const sections  = container ? container.querySelectorAll('.snap-section') : [];

  if (!container || !sections.length) return;

  // Aktivizē dot uz IntersectionObserver
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        const id = entry.target.id;
        dots.forEach(d => d.classList.toggle('active', d.dataset.target === id));
      }
    });
  }, { root: container, threshold: 0.5 });

  sections.forEach(s => io.observe(s));

  // Dot click → scroll
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// initScrollSnap('.snap-container', '.snap-dot');
```

**Noteikumi:**
- `scroll-snap-stop: always` — neļauj "priekšlaicīgi izlaist" sekcijas (svarīgi stāstījumam)
- Mobile: `proximity` vietā `mandatory` var būt pārāk agresīvs — test on device
- Footer var iziet ārpus snap sistēmas (parasts scroll)
- Neizmantot ar `sticky-expand` sektijām — konflikts starp scroll sistēmām
- Kombinē ar `dramatic_editorial.md` clip-path / text-stagger efektiem katrai sekcijai
