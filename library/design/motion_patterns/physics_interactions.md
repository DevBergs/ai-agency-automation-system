# Motion Pattern: Physics Interactions

Fizikas simulācija kā UI elements — objekti, burti, formas ar reālu gravitāciju, sadursmēm un lietotāja interaktivitāti.
**Deps:** Matter.js (fiziku dzinējs) — ~85kb minified.

**Kad izmantot:** 404 lapas · hero playground · interaktīvi brand elementi · error states
**Speciālisti:** TECH_DARK · EDITORIAL · PLAYFUL · NEO_BRUTALIST
**Aizliegts:** CONVERSION · CORPORATE (ātrums > teatralitāte)

---

## Dep: Matter.js

```html
<!-- CDN -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js"></script>
```

```js
// Destrukturē moduļus
const { Engine, Render, Runner, Bodies, Composite, Body, Events, Mouse, MouseConstraint, Svg, Vertices } = Matter;
```

**Alternatīva (npm):** `npm install matter-js`

---

## PI1: Physics Typography (Letter Collision)

**Efekts:** Teksts tiek sadalīts burtiem. Katrs burts — reāls fizikas objekts ar gravitāciju, frikciju, atsitienu. Klikšķis/taps uz jebkura burta izrauj impulsu, kas saduras ar pārējiem — burti "lidinās" un krīt lejā.
**Avots:** tiwis.fr/404 — 404 lapa, balti burti uz tumši zila gradienta fona
**Tech stack:** Matter.js + SVG path vertices + Canvas renderer

### Kā tas darbojas

```
SVG teksts → <path> elementi → Svg.pathToVertices(path, 5) →
Matter.Bodies.fromVertices() → Composite.add(world, body) →
Click event → Body.applyForce() → gravitācija + sadursme → ienākšana grīdā
```

### HTML struktūra

```html
<!-- Canvas konteiners -->
<div class="physics-container" id="physicsContainer">
  <!-- Matter.js ģenerē canvas automātiski -->

  <!-- Slēpts SVG ar tekstu kā path ceļiem -->
  <svg class="physics-svg-source" id="physicsSvgSource"
       aria-hidden="true"
       style="position:absolute;visibility:hidden;pointer-events:none;">
    <!-- Burti kā atsevišķi <path> elementi — ģenerē ar JS vai manuāli no font-to-SVG rīka -->
  </svg>
</div>

<!-- Fallback saturs (piem. 404 teksts) — redzams ja JS aizņemts/attiekts -->
<noscript>
  <h1>404</h1>
</noscript>
```

```css
.physics-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: var(--color-bg, #0a0f1e);  /* Tumšs fons */
  cursor: crosshair;
}

.physics-container canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
}
```

### Pilna JS implementācija

```js
function initPhysicsTypography(containerSelector, options = {}) {
  const {
    letters       = '404',            // Teksts — burti kā fizikas objekti
    letterColor   = '#ffffff',         // Burtu krāsa (fill)
    fontSize      = null,              // px — auto ja null (% no viewport)
    fontSizeVW    = 0.18,              // 18vw = lieli burti
    gravity       = 1.2,              // Gravitācija (1 = reāla)
    friction      = 0.1,              // Virsmas berze
    restitution   = 0.6,              // Atsitiena koeficients (0–1)
    density       = 0.001,            // Burtu masa
    clickForce    = 0.08,             // Impulsa spēks uz klikšķa
    duplicates    = 3,                // Cik reizes burtus dublēt
    wireframes    = false,            // Debug: true = tikai kontūras
    background    = 'transparent'     // Canvas fons (vai 'transparent')
  } = options;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  const W = container.clientWidth;
  const H = container.clientHeight;

  // ── 1. Engine ──────────────────────────────────────────────────────────
  const engine = Engine.create({ gravity: { y: gravity } });
  const world  = engine.world;

  const render = Render.create({
    element: container,
    engine: engine,
    options: {
      width: W,
      height: H,
      wireframes: wireframes,
      background: background,
      pixelRatio: Math.min(window.devicePixelRatio, 2)
    }
  });

  Render.run(render);
  const runner = Runner.create();
  Runner.run(runner, engine);

  // ── 2. Sienas (statiskas) ──────────────────────────────────────────────
  const wallOpts = { isStatic: true, render: { fillStyle: 'transparent', strokeStyle: 'transparent' } };
  const walls = [
    Bodies.rectangle(W / 2, H + 50, W * 2, 100, wallOpts),   // Grīda
    Bodies.rectangle(W / 2, -50,    W * 2, 100, wallOpts),   // Griesti
    Bodies.rectangle(-50,    H / 2, 100, H * 2, wallOpts),   // Kreisā
    Bodies.rectangle(W + 50, H / 2, 100, H * 2, wallOpts),   // Labā
  ];
  Composite.add(world, walls);

  // ── 3. Burti kā SVG vertices ───────────────────────────────────────────
  const actualFontSize = fontSize || Math.round(W * fontSizeVW);

  // Ģenerē SVG path no teksta (izmanto canvas 2D measureText + font outline)
  // Alternatīvi: izmanto opentype.js vai manuāli eksportētus SVG ceļus
  function createLetterBodies(text, spawnY = -100) {
    const bodies = [];
    const letterSpacing = actualFontSize * 0.7;
    const totalWidth = text.length * letterSpacing;
    const startX = (W - totalWidth) / 2;

    text.split('').forEach((char, i) => {
      if (char === ' ') return;

      // Spawn pozīcija — ar nejaušu izkliedi
      const x = startX + i * letterSpacing + (Math.random() - 0.5) * actualFontSize * 0.3;
      const y = spawnY - Math.random() * H * 0.4;

      // Vienkāršota versija: rectangles kā proxy (lai nav vajadzīgs font parsing)
      // Pilnā versijā: aizstāt ar Bodies.fromVertices(x, y, svgVertices, bodyOpts)
      const body = Bodies.rectangle(x, y, actualFontSize * 0.55, actualFontSize * 0.9, {
        friction: friction,
        restitution: restitution,
        density: density,
        angle: (Math.random() - 0.5) * 0.4,  // Neliela sākotnējā rotācija
        label: char,
        render: {
          fillStyle: letterColor,
          // Pilnā versijā: sprite vai custom render ar canvas.font
        }
      });

      // Sākotnējā rotācijas impulse — nejaušs
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
      bodies.push(body);
    });

    return bodies;
  }

  // Spawn dublicētus burtus
  const allBodies = [];
  for (let d = 0; d < duplicates; d++) {
    const batchBodies = createLetterBodies(letters, -50 - d * H * 0.25);
    allBodies.push(...batchBodies);
  }
  Composite.add(world, allBodies);

  // ── 4. Klikšķa impulss ────────────────────────────────────────────────
  const mouse = Mouse.create(render.canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false }
    }
  });
  Composite.add(world, mouseConstraint);

  // Klikšķis → impulss visiem tuvumā esošajiem ķermeņiem
  render.canvas.addEventListener('click', (e) => {
    const rect   = render.canvas.getBoundingClientRect();
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const mx     = (e.clientX - rect.left) * scaleX;
    const my     = (e.clientY - rect.top)  * scaleY;

    allBodies.forEach(body => {
      const dx = body.position.x - mx;
      const dy = body.position.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = actualFontSize * 2.5;  // Ietekmē burtus šajā radiusā

      if (dist < radius) {
        const factor = (1 - dist / radius) * clickForce;
        Body.applyForce(body, body.position, {
          x: (dx / dist) * factor * body.mass,
          y: (dy / dist) * factor * body.mass - factor * 0.5  // Nedaudz uz augšu
        });
      }
    });
  });

  // ── 5. Responsive resize ──────────────────────────────────────────────
  function onResize() {
    const nW = container.clientWidth;
    const nH = container.clientHeight;
    render.canvas.width  = nW;
    render.canvas.height = nH;
    render.options.width  = nW;
    render.options.height = nH;
    Render.setPixelRatio(render, Math.min(window.devicePixelRatio, 2));

    // Atjaunina sienu pozīcijas
    Body.setPosition(walls[0], { x: nW / 2, y: nH + 50 });
    Body.setPosition(walls[1], { x: nW / 2, y: -50 });
    Body.setPosition(walls[2], { x: -50,    y: nH / 2 });
    Body.setPosition(walls[3], { x: nW + 50, y: nH / 2 });
  }

  window.addEventListener('resize', onResize, { passive: true });

  // ── 6. Cleanup ────────────────────────────────────────────────────────
  return () => {
    Render.stop(render);
    Runner.stop(runner);
    Engine.clear(engine);
    render.canvas.remove();
    window.removeEventListener('resize', onResize);
  };
}

// Lietošana:
// initPhysicsTypography('#physicsContainer', {
//   letters: '404',
//   letterColor: '#ffffff',
//   fontSizeVW: 0.22,
//   gravity: 1.5,
//   duplicates: 3,
//   clickForce: 0.07
// });
```

### Versija ar SVG path vertices (tuvāk tiwis.fr oriģinālam)

Īstie burtu kontūras kā fizikas objekti — precīza forma, nevis rectangle proxy.
Nepieciešams: burtu SVG ceļi (ģenerēti ar `opentype.js` vai eksportēti manuāli).

```js
// Ar opentype.js (npm install opentype.js)
// vai <script src="https://cdn.jsdelivr.net/npm/opentype.js@1.3.4/dist/opentype.min.js"></script>

async function createLetterBodyFromFont(fontUrl, char, x, y, scale, bodyOptions) {
  const font = await opentype.load(fontUrl);
  const path = font.getPath(char, 0, 0, 100);  // Burt ceļš 100px izmērā

  // Konvertē SVG path uz DOM elementu
  const svgNS = 'http://www.w3.org/2000/svg';
  const svgEl = document.createElementNS(svgNS, 'svg');
  const pathEl = document.createElementNS(svgNS, 'path');
  pathEl.setAttribute('d', path.toPathData());
  svgEl.appendChild(pathEl);
  document.body.appendChild(svgEl);

  // Matter.js vertices no SVG path
  const vertices = Matter.Svg.pathToVertices(pathEl, 5);

  document.body.removeChild(svgEl);

  if (!vertices || vertices.length < 3) return null;

  // Skalē vertices
  const scaledVertices = vertices.map(v => ({
    x: v.x * scale,
    y: v.y * scale
  }));

  return Matter.Bodies.fromVertices(x, y, scaledVertices, {
    ...bodyOptions,
    render: {
      fillStyle: '#ffffff',
      strokeStyle: 'transparent',
      lineWidth: 0
    }
  });
}

// Burtu fizikas parametri (tiwis.fr vērtības):
const LETTER_PHYSICS = {
  friction:    0.1,
  density:     0.001,
  restitution: 0.6,    // Atsitiena koeficients
  frictionAir: 0.01    // Gaisa pretestība
};

// Skalēšana pēc viewport:
// Desktop: fontSize ≈ viewport.width * 0.30
// Mobile:  fontSize ≈ viewport.width * 0.60
const scale = window.innerWidth < 768
  ? window.innerWidth * 0.006
  : window.innerWidth * 0.003;
```

### Dizaina varianti

| Variants | Fons | Burti | Gravitācija | Raksturs |
|----------|------|-------|-------------|----------|
| Dark Deep Blue (tiwis.fr) | `#0a1628` radial gradient | `#ffffff` fill | 1.5 | Premium, drama |
| Chalk Board | `#1a1a1a` | `#f5f0e8` | 1.2 | Editorial, warm |
| Neon Physics | `#0a0a0a` | `#39ff14` (neon) | 2.0 | TECH_DARK, high energy |
| Pastel Playful | `#fef9f0` | Multi-color | 0.8 | PLAYFUL, soft |
| Wireframe | `#111` | wireframes: true | 1.5 | Developer/debug estetika |

### Tiwis.fr fona replikācija (Gradient Mesh)

```css
.physics-container {
  background:
    radial-gradient(ellipse 80% 60% at 30% 40%, #1a3a6e 0%, transparent 60%),
    radial-gradient(ellipse 60% 80% at 70% 60%, #0d2044 0%, transparent 60%),
    radial-gradient(ellipse 100% 100% at 50% 50%, #0a1628 0%, #060d1a 100%);
}
```

### Prefers-reduced-motion

```js
// Obligāts! Ja reduced motion — rāda statisku tekstu
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = `<div class="physics-fallback">${options.letters || '404'}</div>`;
  return;
}
```

```css
.physics-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 20vw;
  font-weight: 900;
  color: var(--color-text);
  letter-spacing: -0.02em;
}
```

---

## PI2: Scatter on Click (DOM elementi)

**Efekts:** Izkliede bez canvas — DOM elementi (kartītes, cipari, ikoniņas) ar CSS transforms un JS fizikas aprēķinu. Vieglāks alternatīvs PI1 bez Matter.js deps.
**Kad:** PLAYFUL hero elements · pārsteidzoša CTA · "šķiest" efekts uz hover

```js
function initScatterOnClick(containerSelector, options = {}) {
  const {
    gravity    = 0.5,     // px/frame² lejup
    friction   = 0.95,    // ātrmuma samazinājums
    bounce     = 0.4,     // atsitiena koeficients pret sienām
    maxVelocity = 25      // max sākotnējais ātrums
  } = options;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Atrodi visus "daļiņu" elementus
  const particles = [...container.querySelectorAll('[data-scatter]')];

  // Katram elements — fizikas stāvoklis
  const states = particles.map(el => {
    const rect = el.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();
    return {
      el,
      x: rect.left - cRect.left,
      y: rect.top  - cRect.top,
      vx: 0,
      vy: 0,
      angle: 0,
      av: 0,           // Leņķa ātrums
      active: false
    };
  });

  // Pozicionē absolūti
  particles.forEach((el, i) => {
    el.style.position = 'absolute';
    el.style.left = states[i].x + 'px';
    el.style.top  = states[i].y + 'px';
    el.style.willChange = 'transform';
  });
  container.style.position = 'relative';

  function scatter() {
    const cW = container.clientWidth;
    const cH = container.clientHeight;

    states.forEach(s => {
      s.vx = (Math.random() - 0.5) * maxVelocity;
      s.vy = -Math.random() * maxVelocity * 0.8;  // Vairāk uz augšu
      s.av = (Math.random() - 0.5) * 15;
      s.active = true;
    });

    let animId;

    function animate() {
      let anyActive = false;

      states.forEach(s => {
        if (!s.active) return;

        s.vy += gravity;
        s.vx *= friction;
        s.vy *= friction;
        s.av *= friction;

        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.av;

        const elW = s.el.offsetWidth;
        const elH = s.el.offsetHeight;

        // Sānu sienas
        if (s.x < 0)           { s.x = 0;        s.vx = Math.abs(s.vx) * bounce; }
        if (s.x > cW - elW)    { s.x = cW - elW; s.vx = -Math.abs(s.vx) * bounce; }
        // Grīda
        if (s.y > cH - elH) {
          s.y = cH - elH;
          s.vy = -Math.abs(s.vy) * bounce;
          s.av *= 0.7;
          if (Math.abs(s.vy) < 1) { s.vy = 0; s.vx *= 0.8; }
        }

        s.el.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.angle}deg)`;

        if (Math.abs(s.vx) > 0.1 || Math.abs(s.vy) > 0.1 || s.y < cH - elH) {
          anyActive = true;
        } else {
          s.active = false;
        }
      });

      if (anyActive) {
        animId = requestAnimationFrame(animate);
      }
    }

    cancelAnimationFrame(animId);
    animId = requestAnimationFrame(animate);
  }

  container.addEventListener('click', scatter);

  return scatter; // Var izsaukt arī programmatiski
}

// Lietošana:
// initScatterOnClick('#heroSection');
// HTML: <span data-scatter>A</span><span data-scatter>I</span>
```

---

## Speciālistu kartēšana

| Speciālists | Izmanto | Iestatījumi |
|-------------|---------|-------------|
| TECH_DARK | PI1 (SVG vertices) | gravity: 1.5 · neon krāsas |
| EDITORIAL | PI1 (light) | gravity: 0.8 · serif fonts |
| PLAYFUL | PI1 + PI2 | restitution: 0.9 (lec vairāk) |
| NEO_BRUTALIST | PI2 (scatter) | overflow: visible · no bounce |
| LUXURY | — | Fizikas nav — pārāk haotisks |
| CONVERSION | — | Aizliegts — novirza no CTA |

---

## Tehniskie ierobežojumi

- **Matter.js svars:** ~85kb — izmanto tikai tur kur fizika IR galvenais UI elements
- **Canvas vs DOM:** Canvas (PI1) = veiktspēja. DOM (PI2) = vieglāks, mazāk preciizs
- **Mobile:** `clickForce` samazināt 50% uz touch; gravity: 1.0 (lietotājs neredz tik ilgi)
- **SVG vertices:** `Svg.pathToVertices` prasa `pathseg` polyfill vecākās pārlūkos — pārbaudīt
- **Performance:** `will-change: transform` uz visiem daļiņu elementiem — GPU layer
- **Maks. objekti:** ~200 bez lag uz vidēja datora; lielāks skaits → samazināt `duplicates`
