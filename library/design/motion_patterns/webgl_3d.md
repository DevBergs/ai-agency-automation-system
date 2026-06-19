# WebGL 3D Motion Patterns — Three.js efekti

Three.js canvas-over-DOM animāciju paņēmieni. Katrs ir izmantojams bez GSAP.
**Aizliegts:** GSAP Flip, ScrollSmoother, SplitText — tās prasa GSAP licenci.

---

## WG1: Canvas-Over-DOM Scroll Reveal (Grid Shader)

**Efekts:** DOM attēli ir neredzami (opacity: 0). Three.js pārstāv katru kā PlaneGeometry mesh ar GLSL fragment shader — kad elements kļūst redzams, `uProgress` 0→1 atklāj attēlu caur piksēļu režģi (grid dissolve).

**Izmantošana:** Portfolio galerijas, photography sites, luxury editorial landing pages
**Atslēgvārdi:** webgl, scroll-reveal, grid-dissolve, canvas-overlay, three.js

**Tech:** Three.js + vite-plugin-glsl (vai inline GLSL string)
**Source:** github.com/J0SUKE/gsap-threejs-codrops (J0SUKE × Codrops)

### GLSL Shaders

**vertex.glsl:**
```glsl
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
```

**fragment.glsl (grid dissolve reveal):**
```glsl
uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uContainerRes;
uniform float uProgress;   /* 0 = hidden, 1 = revealed */
uniform vec3 uColor;       /* grid overlay color */
uniform float uGridSize;   /* 20 = default grid cell count */
varying vec2 vUv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  /* Aspect-ratio corrected UVs */
  float imgAr = uResolution.x / uResolution.y;
  float containerAr = uContainerRes.x / uContainerRes.y;
  vec2 squareUvs = vUv;
  if (imgAr > containerAr) {
    float scale = containerAr / imgAr;
    squareUvs.x = (vUv.x - 0.5) * scale + 0.5;
  } else {
    float scale = imgAr / containerAr;
    squareUvs.y = (vUv.y - 0.5) * scale + 0.5;
  }

  /* Grid cell + random offset */
  vec2 gridUv = floor(squareUvs * uGridSize) / uGridSize;
  float r = random(gridUv);

  /* Each cell reveals at slightly different progress */
  float threshold = smoothstep(r - 0.1, r + 0.1, uProgress);

  vec4 image = texture2D(uTexture, squareUvs);
  vec4 grid  = vec4(uColor, 1.0);
  gl_FragColor = mix(grid, image, threshold);
}
```

### Three.js Setup (vanilla JS, bez GSAP)

```javascript
class WebGLCanvas {
  constructor() {
    this.canvas = document.createElement('canvas');
    Object.assign(this.canvas.style, {
      position: 'fixed', top: '0', left: '0',
      width: '100%', height: '100%',
      zIndex: '0', pointerEvents: 'none'
    });
    document.body.prepend(this.canvas);

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true });
    this.scene    = new THREE.Scene();
    this.camera   = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 100);
    this.camera.position.z = 10;

    this.scroll = { current: 0, target: 0 };
    this.medias = [];

    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    this.createMedias();
    this.addEvents();
    this.loop();
  }

  createMedias() {
    document.querySelectorAll('img[data-webgl]').forEach(el => {
      this.medias.push(new WebGLMedia(el, this.scene, this.camera));
    });
  }

  addEvents() {
    window.addEventListener('scroll', () => {
      this.scroll.target = window.scrollY;
    });
    window.addEventListener('resize', () => this.onResize());
  }

  loop() {
    /* Smooth scroll lerp */
    this.scroll.current += (this.scroll.target - this.scroll.current) * 0.08;
    this.medias.forEach(m => m.update(this.scroll.current));
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(() => this.loop());
  }

  onResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
    this.medias.forEach(m => m.onResize());
  }
}
```

### WebGLMedia — DOM attēla atspoguļošana kā Three.js mesh

```javascript
const VERTEX = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`;
const FRAGMENT = /* ielādē fragment.glsl kā string vai inline */;

class WebGLMedia {
  constructor(el, scene, camera) {
    this.el     = el;
    this.scene  = scene;
    this.camera = camera;
    this.progress = 0;
    this.visible  = false;

    const texture = new THREE.TextureLoader().load(el.src);
    texture.minFilter = THREE.LinearFilter;

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture:      { value: texture },
        uProgress:     { value: 0 },
        uGridSize:     { value: 20 },
        uColor:        { value: new THREE.Color(0xffffff) },
        uResolution:   { value: new THREE.Vector2(1, 1) },
        uContainerRes: { value: new THREE.Vector2(1, 1) },
      },
      vertexShader:   VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
    });

    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.material);
    scene.add(this.mesh);

    el.style.opacity = '0'; /* DOM img paslēpts — Three.js rāda */

    this.setSizes();
    this.observe();
  }

  /* Konvertē DOM px pozīciju Three.js pasaules koordinātēs */
  setSizes() {
    const b = this.el.getBoundingClientRect();
    const fov = this.camera.fov * (Math.PI / 180);
    const vh  = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const vw  = vh * this.camera.aspect;

    this.mesh.scale.x = (b.width  / innerWidth)  * vw;
    this.mesh.scale.y = (b.height / innerHeight) * vh;

    this.mesh.position.x =  ((b.left + b.width  / 2) / innerWidth  - 0.5) * vw;
    this.mesh.position.y = -((b.top  + b.height / 2) / innerHeight - 0.5) * vh;

    /* Šo glabā lai shader rēķina pareizas UVs */
    this.scrollOffset = b.top + window.scrollY;

    this.material.uniforms.uContainerRes.value.set(b.width, b.height);
    this.material.uniforms.uResolution.value.set(
      this.mesh.scale.x * 1000,
      this.mesh.scale.y * 1000
    );
  }

  update(scroll) {
    /* Sync mesh Y ar scroll */
    const b = this.el.getBoundingClientRect();
    const fov = this.camera.fov * (Math.PI / 180);
    const vh  = 2 * Math.tan(fov / 2) * this.camera.position.z;
    this.mesh.position.y = -((b.top + b.height / 2) / innerHeight - 0.5) * vh;

    /* Smooth progress lerp */
    const target = this.visible ? 1 : 0;
    this.progress += (target - this.progress) * 0.04;
    this.material.uniforms.uProgress.value = this.progress;
  }

  observe() {
    new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
    }, { threshold: 0.1 }).observe(this.el);
  }

  onResize() { this.setSizes(); }
}
```

### HTML & CSS

```html
<!-- WebGL canvas mount point -->
<canvas id="webgl"></canvas>

<!-- Galerija — imgs ar data-webgl atribūtu -->
<div class="gallery-grid">
  <div class="gallery-grid__item" style="--c:1;--s:4;--r:1;--ar:4/3">
    <img data-webgl src="photo1.jpg" alt="">
  </div>
  <div class="gallery-grid__item" style="--c:6;--s:4;--r:2;--ar:3/4">
    <img data-webgl src="photo2.jpg" alt="">
  </div>
</div>
```

```css
/* 9-kolonnu editorial grid ar CSS variables */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 2rem;
  padding: 10vh 2rem 30vh;
  row-gap: 30vh; /* liela vertikālā atstarpe scroll efektam */
}
.gallery-grid__item {
  grid-column: var(--c) / span var(--s);
  grid-row: var(--r);
  aspect-ratio: var(--ar);
}
.gallery-grid__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0; /* Three.js rāda šo */
}

/* WebGL canvas — aiz visa satura */
canvas#webgl {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
```

### Parametri (pielāgojami)

| Uniform | Default | Efekts |
|---|---|---|
| `uGridSize` | 20 | Mazāks = lielāki pikseļi, rupjāks efekts |
| `uColor` | `#ffffff` | Režģa kvadrātu krāsa (fona krāsa) |
| `uProgress` lerp speed | 0.04 | Mazāks = lēnāks reveal |
| `row-gap` CSS | 30vh | Cik tālu jāritina starp attēliem |

---

## WG2: Hover Grayscale → Color Reveal (CSS + Three.js)

**Efekts:** Attēli ir pelēkā tonī (grayscale), uz hover krāsa atgriežas. Var kombinēt ar WebGL vai izmantot tīri CSS.

**CSS versija (bez Three.js):**
```css
.gallery-grid__item img {
  filter: grayscale(1) brightness(0.9);
  transition: filter 0.5s ease;
}
.gallery-grid__item:hover img {
  filter: grayscale(0) brightness(1);
}
```

**Three.js versija** — pievieno fragmenta shaderim uniform `uGrayscale` (0→1) un iekšā:
```glsl
uniform float uGrayscale;
/* ... pēc image = texture2D ... */
float gray = dot(image.rgb, vec3(0.299, 0.587, 0.114));
image.rgb = mix(image.rgb, vec3(gray), uGrayscale);
```

**Source:** github.com/J0SUKE/gsap-threejs-codrops

---

## WG3: Torus Particle Flow — Gem/Rock InstancedMesh

**Efekts:** 1800 daļiņas (rocks + gems) izkārtotas torus formā. Flow zona ceļo pa toru → pārvērš rocks par gems ar bulge + float efektu. Gems izmanto `MeshPhysicalMaterial` ar reālistisku stikla/dārgakmeņu optiku (transmission, IOR, attenuationColor). 3 tēmas ar automātisku lerp transitional.

**Izmantošana:** Produktu hero (jewelry, premium goods), dark editorial hero, SaaS "AI/tech" hero, luxury brand
**Atslēgvārdi:** webgl, three.js, instanced-mesh, particles, torus, gems, physical-material, product-visualization
**Stils:** LUXURY · TECH_DARK · SPATIAL_DEPTH
**Source:** Aivis Karlsbergs / karlsbergs_lv F5 sesija (2026-03-16)

### Arhitektūra

```
PARTICLE_COUNT = 1800
├── rocksGeo: IcosahedronGeometry(0.08, 0)   → MeshStandardMaterial (dark, rough)
├── gemsGeo:  SphereGeometry(0.06, 8, 6)     → MeshPhysicalMaterial (glass/gem)
└── InstancedMesh × 2 — katrai daļiņai savs matrix (pozīcija torus-formā + rand offset)

FLOW ZONE: kustīgs sfēras apgabals (radius ~0.8) → daļiņas zonā:
  → bulge (tiek izstumtas no centra)
  → float (Y oscillācija ar random fāzi)
  → state: ROCK → GEM (MeshPhysicalMaterial aktivizējas)
  → glowLight seko flow zone pozīcijai

TĒMAS: 3 × { bg, rock, gem.color, gem.attenuationColor }
  → lerp transition starp tēmām (50s cycle)
```

### Three.js Setup

```javascript
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const PARTICLE_COUNT = 1800;
const TORUS_R = 2.5;   // liels rādiuss
const TORUS_r = 0.9;   // mazais rādiuss
const FLOW_SPEED = 0.3;
const FLOW_RADIUS = 0.8;

// Tēmas
const THEMES = [
  {
    name: 'Obsidian Amber',
    bg: new THREE.Color(0x0a0804),
    rock: new THREE.Color(0x1a1612),
    gem: new THREE.Color(0xd4680a),
    attenuation: new THREE.Color(0xff8c00),
  },
  {
    name: 'Deep Sapphire',
    bg: new THREE.Color(0x020408),
    rock: new THREE.Color(0x0d1018),
    gem: new THREE.Color(0x1a4fd4),
    attenuation: new THREE.Color(0x0066ff),
  },
  {
    name: 'Dark Emerald',
    bg: new THREE.Color(0x020806),
    rock: new THREE.Color(0x0d1610),
    gem: new THREE.Color(0x0d8c3a),
    attenuation: new THREE.Color(0x00cc44),
  },
];
```

### Daļiņu pozīcija uz torus

```javascript
function torusPosition(angle1, angle2, R, r) {
  // angle1 = pozīcija ap lielo rādiusu, angle2 = pozīcija ap mazo rādiusu
  return new THREE.Vector3(
    (R + r * Math.cos(angle2)) * Math.cos(angle1),
    r * Math.sin(angle2),
    (R + r * Math.cos(angle2)) * Math.sin(angle1)
  );
}

const particles = [];
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const a1 = Math.random() * Math.PI * 2;
  const a2 = Math.random() * Math.PI * 2;
  const basePos = torusPosition(a1, a2, TORUS_R, TORUS_r);
  // rand offset lai nav perfekts torus
  basePos.add(new THREE.Vector3(
    (Math.random() - 0.5) * 0.15,
    (Math.random() - 0.5) * 0.15,
    (Math.random() - 0.5) * 0.15
  ));
  particles.push({
    basePos: basePos.clone(),
    currentPos: basePos.clone(),
    angle1: a1,
    isGem: false,
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.5 + Math.random() * 1.5,
    floatAmp: 0.02 + Math.random() * 0.06,
    scale: 0.7 + Math.random() * 0.6,
  });
}
```

### Material setup

```javascript
// Rocks — tumšs, rupjš
const rockMat = new THREE.MeshStandardMaterial({
  color: THEMES[0].rock,
  roughness: 0.9,
  metalness: 0.1,
});

// Gems — stikla fiziskais material
const gemMat = new THREE.MeshPhysicalMaterial({
  color: THEMES[0].gem,
  transmission: 1.0,        // pilna caurspīdīgums
  ior: 1.8,                 // dārgakmeņu laušanas koeficients
  thickness: 0.3,
  roughness: 0.05,
  metalness: 0.0,
  attenuationColor: THEMES[0].attenuation,
  attenuationDistance: 0.3,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  reflectivity: 1.0,
});

// PMREM environment map — vajadzīgs transmission efektam
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envTexture = pmremGenerator.fromScene(new THREE.RoomEnvironment()).texture;
scene.environment = envTexture;
gemMat.envMap = envTexture;
gemMat.envMapIntensity = 1.5;
```

### InstancedMesh + flow animācija

```javascript
const rocksGeo = new THREE.IcosahedronGeometry(0.08, 0);
const gemsGeo = new THREE.SphereGeometry(0.06, 8, 6);

const rocksMesh = new THREE.InstancedMesh(rocksGeo, rockMat, PARTICLE_COUNT);
const gemsMesh  = new THREE.InstancedMesh(gemsGeo, gemMat, PARTICLE_COUNT);
scene.add(rocksMesh, gemsMesh);

const dummy = new THREE.Object3D();
let flowAngle = 0; // 0→2π pozīcija ap toru

function updateParticles(time) {
  // Flow zone pozīcija uz tora
  flowAngle = (flowAngle + FLOW_SPEED * 0.01) % (Math.PI * 2);
  const flowPos = torusPosition(flowAngle, 0, TORUS_R, TORUS_r);

  particles.forEach((p, i) => {
    const dist = p.currentPos.distanceTo(flowPos);
    const inZone = dist < FLOW_RADIUS;
    p.isGem = inZone;

    if (inZone) {
      // Bulge — izstumšana no flow zonas centra
      const dir = p.currentPos.clone().sub(flowPos).normalize();
      const bulge = (1 - dist / FLOW_RADIUS) * 0.4;
      p.currentPos.lerp(p.basePos.clone().add(dir.multiplyScalar(bulge)), 0.15);
      // Float efekts
      p.currentPos.y += Math.sin(time * p.floatSpeed + p.floatPhase) * p.floatAmp * 0.1;
    } else {
      // Atgriešanās bāzes pozīcijā
      p.currentPos.lerp(p.basePos, 0.05);
    }

    dummy.position.copy(p.currentPos);
    dummy.scale.setScalar(inZone ? p.scale * 1.3 : p.scale);
    dummy.rotation.set(
      time * 0.2 + p.floatPhase,
      time * 0.3 + p.floatPhase,
      0
    );
    dummy.updateMatrix();

    rocksMesh.setMatrixAt(i, inZone ? new THREE.Matrix4() : dummy.matrix); // rocks paslēpti zonā
    gemsMesh.setMatrixAt(i, inZone ? dummy.matrix : new THREE.Matrix4());  // gems redzami zonā
  });

  rocksMesh.instanceMatrix.needsUpdate = true;
  gemsMesh.instanceMatrix.needsUpdate = true;

  // glowLight seko flow zonai
  glowLight.position.copy(flowPos);
}
```

### Apgaismojums

```javascript
// Ambient
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// Directional
const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// Glow — seko flow zone
const glowLight = new THREE.PointLight(THEMES[0].attenuation, 3.0, 4.0);
scene.add(glowLight);
```

### Tēmu lerp transition

```javascript
const THEME_DURATION = 50000; // ms
let themeIndex = 0;

function updateTheme(time) {
  const cycle = (time % THEME_DURATION) / THEME_DURATION;
  const nextIndex = (themeIndex + 1) % THEMES.length;
  const t = cycle;

  if (t > 0.95 && t < 0.99) {
    // Nākamā tēma
  } else if (cycle < 0.05) {
    themeIndex = nextIndex;
  }

  const from = THEMES[themeIndex];
  const to   = THEMES[(themeIndex + 1) % THEMES.length];

  // Lerp krāsas
  renderer.setClearColor(new THREE.Color().lerpColors(from.bg, to.bg, t));
  rockMat.color.lerpColors(from.rock, to.rock, t);
  gemMat.color.lerpColors(from.gem, to.gem, t);
  gemMat.attenuationColor.lerpColors(from.attenuation, to.attenuation, t);
  glowLight.color.lerpColors(from.attenuation, to.attenuation, t);
}
```

### OrbitControls + render loop

```javascript
const controls = new OrbitControls(camera, renderer.domElement);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.3;
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableZoom = false;

camera.position.set(0, 2, 7);

function animate() {
  requestAnimationFrame(animate);
  const time = performance.now() * 0.001;
  controls.update();
  updateParticles(time);
  updateTheme(performance.now());
  renderer.render(scene, camera);
}
animate();
```

### HTML integrācija

```html
<!-- Canvas pilnekrāna, aiz DOM satura -->
<canvas id="bg-canvas" style="
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
"></canvas>

<!-- Hero saturs virs canvas -->
<section class="hero">
  <h1>Produkta nosaukums</h1>
  <p>Premium tagline</p>
  <a href="#shop">Iegādāties →</a>
</section>
```

### Pielāgošana

| Parametrs | Default | Efekts |
|---|---|---|
| `PARTICLE_COUNT` | 1800 | Mazāks = vieglāks (mobile: 600) |
| `TORUS_R` | 2.5 | Lielāks tors = plašāks efekts |
| `FLOW_SPEED` | 0.3 | Lēnāk = mierīgāks |
| `FLOW_RADIUS` | 0.8 | Lielāks = vairāk gems vienlaikus |
| `gemMat.ior` | 1.8 | 1.5 = stikls, 2.4 = dimants |
| `THEME_DURATION` | 50s | Ātrāks/lēnāks tēmu maiņas cikls |
| Mobile fallback | — | Samazināt PARTICLE_COUNT → 400, izslēgt OrbitControls |

### Ātrās tēmu kombinācijas

| Projekts | Tēma | Efekts |
|---|---|---|
| Jewelry / luxury | Obsidian Amber | Zelta dārgakmeņi uz melna |
| Tech / SaaS | Deep Sapphire | Zils kristāls uz tumšzila |
| Organic / premium | Dark Emerald | Zaļš dārgakmens uz meža tumšas |
| Custom | { bg, rock, gem, attenuation } | Pilna pielāgošana |

### Implementācijas atšķirības (v2 — gaismas fons)

Reālajā versijā (karlsbergs_lv, 2026-03-16) ir vairākas atšķirības no iepriekšējā koncepta:

**Fons:** Gaišs (radial-gradient `#f5f2eb` → `#d6d0c4`) nevis tumšs — tēmas mainās ar CSS custom properties.
**Torus orientācija:** XY plaknē (nevis XZ) — `z = randomRadius * sin(v)`, rotācija ap Z asi.
**PMREM:** Manuāli izveidota `envScene` ar 3 gaismas plātnēm (baltas + zila) — ne `RoomEnvironment`.
**TORUS_RADIUS:** 15, **TUBE_RADIUS:** 3.5 — lielāks par konceptu (viewport scale).
**gemGeometry:** `SphereGeometry(0.7, 64, 64)` — augsta poligonu skaita sfēra.
**rockMaterial:** `flatShading: true, metalness: 0.5` — faceted izskats.
**Flow zone:** Aprēķina ar `angleDistance()` (toroīdālā distance pa U asi), nevis 3D distance.
**Tēmu maiņa:** Manuāla ar pogu (`theme-toggle`), nevis auto cycle — `lerp 0.04` katrā frame.
**CDN:** `importmap` ar `three@0.170.0` — darbojas tieši HTML failā bez build rīkiem.

```javascript
// Kritiskās atšķirības — torus pozīcijas aprēķins
const u = Math.random() * Math.PI * 2;
const v = Math.random() * Math.PI * 2;
const randomRadius = Math.cbrt(Math.random()) * TUBE_RADIUS; // cbrt = vienmērīga sadalījuma

let x = (TORUS_RADIUS + randomRadius * Math.cos(v)) * Math.cos(u);
let y = (TORUS_RADIUS + randomRadius * Math.cos(v)) * Math.sin(u); // Y, nevis Z
let z = randomRadius * Math.sin(v);

// Flow zone distance — toroīdāla kārtošana
function angleDistance(a, b) {
  let d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? (Math.PI * 2) - d : d;
}

// Flow zone robežas ar noise
const boundaryNoise = Math.sin(p.v * 3.0 + time) * 0.15;
const distanceToFlow = angleDistance(p.u, flowAngle);
const inZone = distanceToFlow < (zoneWidth + boundaryNoise);
```
