# Motion Pattern: Blob Morph

**Filozofija:** CSS `@property` ļauj animēt custom properties ar transition/animation — bezprecedenta iespēja tīrā CSS. Blob forma mainās nemanāmi, bez JavaScript, bez GSAP. "Living" background elements.
**Izmantot ar:** softmotion.md · soft_motion_ai.md · bold_wellness.md
**Source:** 2026 Soft Motion AI / biomorphic UI trend

---

## 1. @keyframes blob_morph (ar CSS @property)

`CSS @property` ļauj animēt border-radius mainīgo — `border-radius` pats par sevi nav animējams kā percentage custom property bez šī.

```css
/* Reģistrē animējamu custom property */
@property --r1 {
  syntax: '<percentage>';
  initial-value: 60%;
  inherits: false;
}
@property --r2 {
  syntax: '<percentage>';
  initial-value: 40%;
  inherits: false;
}
@property --r3 {
  syntax: '<percentage>';
  initial-value: 30%;
  inherits: false;
}
@property --r4 {
  syntax: '<percentage>';
  initial-value: 70%;
  inherits: false;
}

.blob-morph {
  --r1: 60%; --r2: 40%; --r3: 30%; --r4: 70%;
  border-radius: var(--r1) var(--r2) var(--r3) var(--r4) / 60% 30% 70% 40%;
  animation: blob_shape 8s ease-in-out infinite alternate;
  transition: --r1 8s, --r2 8s, --r3 8s, --r4 8s;
}

@keyframes blob_shape {
  0%   { --r1: 60%; --r2: 40%; --r3: 30%; --r4: 70%; }
  25%  { --r1: 40%; --r2: 70%; --r3: 60%; --r4: 30%; }
  50%  { --r1: 70%; --r2: 30%; --r3: 50%; --r4: 60%; }
  75%  { --r1: 30%; --r2: 60%; --r3: 70%; --r4: 40%; }
  100% { --r1: 60%; --r2: 40%; --r3: 30%; --r4: 70%; }
}
```

---

## 2. Hero Blob (pastel gradient + blur)

```css
.hero__blob {
  position: absolute;
  width: clamp(300px, 55vw, 700px);
  aspect-ratio: 1;
  background: linear-gradient(135deg, #D4C5F9 0%, #EEA7C0 50%, #E4FBF2 100%);
  filter: blur(70px);
  opacity: 0.55;
  pointer-events: none;
  z-index: 0;
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blob_shape 8s ease-in-out infinite alternate;
  /* Pozīcija — centrēts vai offset */
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
/* Sekundārais blob — mazāks, citā pozīcijā */
.hero__blob--secondary {
  width: clamp(200px, 30vw, 400px);
  background: linear-gradient(135deg, #E4FBF2, #D4C5F9);
  opacity: 0.4;
  animation-delay: 3s;
  animation-direction: alternate-reverse;
  top: 20%; left: 70%;
}
```

**HTML lietošana:**
```html
<section class="hero hero--biometric">
  <div class="hero__blob"></div>
  <div class="hero__blob hero__blob--secondary"></div>
  <div class="hero__content"> <!-- z-index: 1 --> ... </div>
</section>
```

---

## 3. CTA Button Morph (hover)

Poga mainās formā uz hover — neliels blob efekts:

```css
.btn--morphing {
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0);
  color: #2D2838;
  border: none;
  border-radius: 50px;
  padding: 0.875rem 2.5rem;
  font-weight: 600;
  transition:
    border-radius 400ms cubic-bezier(0.34, 1.56, 0.64, 1),
    transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 300ms;
}
.btn--morphing:hover {
  border-radius: 40% 60% 60% 40% / 50% 50% 50% 50%;
  transform: scale(1.04);
  box-shadow: 0 12px 32px rgba(212,197,249,0.5);
}
.btn--morphing:active {
  transform: scale(0.97);
  border-radius: 50px;
}
```

---

## 4. Simpls variants (bez @property — plašāks browser support)

Ja `@property` nav vajadzīgs (starteriem vai kad atbalsts nav garantēts):

```css
.blob-simple {
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blob_simple 6s ease-in-out infinite;
}
@keyframes blob_simple {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  50%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
}
```

---

## Browser support

```
CSS @property:
  Chrome 85+     ✓
  Safari 15.4+   ✓
  Firefox 128+   ✓
  Edge 85+       ✓

Simpls variants (border-radius animation):
  Visi moderni browseri ✓
```

## Performance

1. `filter: blur(70px)` — GPU intensīvs. `overflow: hidden` uz konteinerā lai novērstu edge clipping
2. `will-change: transform` uz blob elementa — var palīdzēt render performance
3. Vairāki blobs: max 3 vienlaicīgi (katrs blur ir atsevišķs GPU layer)
4. `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  .blob-morph, .hero__blob, .blob-simple {
    animation: none !important;
  }
}
```
