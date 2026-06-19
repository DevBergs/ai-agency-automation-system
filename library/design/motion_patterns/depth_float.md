# Motion Pattern: Depth Float

**Filozofija:** CSS `translateZ` + `translateY` kombinācija rada trīsdimensionālu "levitācijas" efektu bez WebGL. Katram elementam var iestatīt dažādu dziļuma līmeni un ātrumu — radot parallax ilūziju ar vairākiem slāņiem.
**Izmantot ar:** spatial_depth.md · dark_tech.md · webgl_3d.md (papildina 3D bez libs)
**Source:** 2026 Spatial Depth trend

---

## 1. @keyframes depth_float (pamata)

```css
@keyframes depth_float {
  0%   { transform: translateY(0px) translateZ(0px); }
  33%  { transform: translateY(-12px) translateZ(30px); }
  66%  { transform: translateY(-6px) translateZ(50px); }
  100% { transform: translateY(0px) translateZ(0px); }
}

.depth-float {
  animation: depth_float 4s ease-in-out infinite;
  will-change: transform;
}
/* Slāņu varianti — dažāds dziļums un ātrums */
.depth-float--near   { animation-duration: 3s; }
.depth-float--far    { animation-duration: 6s; animation-delay: 1s; }
.depth-float--deep   { animation-duration: 8s; animation-delay: 2.5s; }
.depth-float--micro  { animation: depth_float_micro 3s ease-in-out infinite; }
```

```css
/* Smalks variants — mazāka kustība UI elementiem */
@keyframes depth_float_micro {
  0%   { transform: translateY(0px); }
  50%  { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
}
```

**Perspective konteiners (obligāts):**
```css
.depth-scene {
  perspective: 1200px;
  transform-style: preserve-3d;
}
```

---

## 2. Multi-layer Parallax (scroll sync)

Dažādi slāņi pārvietojas dažādā ātrumā uz scroll:

```js
function initDepthParallax() {
  const layers = document.querySelectorAll('[data-depth]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    layers.forEach(layer => {
      const depth = parseFloat(layer.dataset.depth); // 0.1 = lēns, 1.0 = ātrs
      const yMove = scrollY * depth * -0.3;
      layer.style.transform = `translateY(${yMove}px)`;
    });
  }, { passive: true });
}
initDepthParallax();
```

**Lietošana:**
```html
<!-- Dziļuma hierarhija: mazāks depth = tālāk (lēnāk) -->
<div class="depth-scene">
  <img src="bg-far.jpg"    data-depth="0.1" class="parallax-layer layer--bg">
  <img src="bg-mid.jpg"    data-depth="0.3" class="parallax-layer layer--mid">
  <div data-depth="0.0" class="parallax-layer layer--content">
    <!-- Galvenais saturs — nekustīgs -->
  </div>
</div>
```

---

## 3. Scroll Blur Depth

Fons paliek blurots, kamēr lietotājs scrollo uz leju:

```js
function initScrollBlur(selector = '.depth-bg') {
  const bg = document.querySelector(selector);
  if (!bg) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const maxBlur = 8; // px
    const blurAmount = Math.min(scrollY / 150, maxBlur);
    bg.style.filter = `blur(${blurAmount}px)`;
  }, { passive: true });
}
initScrollBlur();
```

```css
.depth-bg {
  position: absolute;
  inset: 0;
  transition: filter 100ms linear;
  will-change: filter;
}
```

---

## 4. Float + Glow kombinācija (spatial_depth)

```css
.hero-object {
  animation: depth_float 5s ease-in-out infinite;
  filter: drop-shadow(0 20px 40px rgba(113,250,255,0.3));
  transition: filter 300ms;
}
.hero-object:hover {
  filter: drop-shadow(0 30px 60px rgba(113,250,255,0.6));
}
```

---

## Performance noteikumi

1. `will-change: transform` uz animētiem elementiem — informē browseri par gaidāmo kustību
2. Vienlaicīgi `depth_float` elementi: max 5–6 (vairāk = GPU pārslodze uz mid-range)
3. `filter: blur()` uz `depth-bg` — pievienot `transform: translateZ(0)` lai aktivizētu GPU layer
4. `prefers-reduced-motion` — apturēt visas animācijas:
```css
@media (prefers-reduced-motion: reduce) {
  .depth-float, [data-depth] {
    animation: none !important;
    transform: none !important;
  }
}

---

## 5. Depth Card — Pointer Tilt (faux 3D, bez WebGL)

Karte reaģē uz peles kustību ar vieglu 3D rotāciju — `perspective + rotateX/Y`:

```html
<div class="depth-card" data-tilt>
  <div class="depth-card__bg"></div>
  <div class="depth-card__content">
    <h3>AI platform launch</h3>
    <p>Immersive 3D walkthrough used as the main launch story.</p>
    <span class="depth-card__tag">Case study</span>
  </div>
</div>
```

```css
.depth-card {
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  will-change: transform;
  transition: transform 600ms cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer;
}
.depth-card__bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  z-index: 0;
}
.depth-card__content {
  position: relative;
  z-index: 1;
  padding: 2rem;
  color: #e5e7eb;
}
.depth-card__tag {
  display: inline-block;
  margin-top: 1rem;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #71faff;
}
```

```js
document.querySelectorAll("[data-tilt]").forEach((card) => {
  const maxTilt = 10;

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform =
      `perspective(900px) rotateX(${y * -maxTilt}deg) rotateY(${x * maxTilt}deg)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
    card.style.transition =
      "transform 600ms cubic-bezier(0.23, 1, 0.32, 1)";
  });
});
```

**Noteikumi:**
- `maxTilt: 10` — labs sākuma vērtība. Mazāk = subtilāk, vairāk = pārspīlēts
- `will-change: transform` — paziņo browser GPU layer (smooth)
- `pointerleave` — atgriežas sākotnējā pozīcijā ar spring easing
- Darbojas gan ar peli, gan touch (`pointermove` = unificēts event)
- Kombinēt ar `depth_float` animāciju uz pārējo elementa saturu (parallax papildinājums)
```
