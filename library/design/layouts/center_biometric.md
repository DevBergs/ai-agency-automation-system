# Layout: Center Biometric

**Apraksts:** Centrēts, organiskās kustības lapa. Hero ar animētu blob fonu un centrētu CTA. Testimonials kā motion carousel ar pointer follow efektu. Sekcijas mīkstas, "breathing" — nav strikta grid.
**Stilu saderība:** softmotion.md · organic_brand.md · bold_wellness.md
**Izmantošana:** Consumer AI produkti · Wellness apps · Mental health tech · Biotech · No-code rīki
**Source:** 2026 Soft Motion AI / biomorphic UI layout

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Krāsas, blob animācija — STILA uzdevums (softmotion.md).

---

## Lapas struktūra

```
1.  NAV (pill-shaped nav links, transparent bg)
2.  HERO (centrēts — blob fons, H1 light weight, CTA pill)
3.  SOCIAL PROOF BAR (logotipi vai skaitļi — narrow, centrēts)
4.  FEATURES (3-col icon grid vai 2-col soft cards)
5.  TESTIMONIALS (motion carousel ar pointer follow)
6.  HOW IT WORKS (numbered — 3 soļi, centrēts)
7.  CTA (centrēts, blob accent fons)
8.  FOOTER (minimal, pill links)
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `nav` | Pill nav links, transparent |
| S2 | `hero` | H1 (Centered) + blob bg animācija |
| S3 | `proof_bar` | F6 (stats) vai logo strip |
| S4 | `features` | F1 (3-col) ar glass cards |
| S5 | `testimonials` | T2 (carousel) + pointer follow JS |
| S6 | `how_it_works` | Numbered list, centrēts, max 3 soļi |
| S7 | `cta` | C2 (centered) + blob bg |

---

## Hero — centrēts ar blob fonu

```css
.hero--biometric {
  position: relative;
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 6rem 2rem;
}
.hero__blob-container {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 0;
}
.hero__blob {
  width: clamp(300px, 60vw, 700px);
  aspect-ratio: 1;
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0, #E4FBF2);
  filter: blur(80px);
  opacity: 0.55;
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blob_breathe 8s ease-in-out infinite alternate;
}
@keyframes blob_breathe {
  from { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  to   { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
}
.hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  max-width: 680px;
}
```

---

## Testimonials Carousel ar Pointer Follow

```html
<section class="testimonials-carousel">
  <div class="carousel__track" id="testimonialTrack">
    <div class="carousel__card">
      <p class="testimonial__quote">...</p>
      <div class="testimonial__author">
        <img src="..." class="testimonial__avatar">
        <span>Name, Title</span>
      </div>
    </div>
    <!-- vairāk cards -->
  </div>
  <div class="carousel__controls">
    <button class="carousel__btn" data-dir="-1">←</button>
    <button class="carousel__btn" data-dir="1">→</button>
  </div>
</section>
```

```css
.testimonials-carousel { overflow: hidden; padding: 4rem 0; }
.carousel__track {
  display: flex;
  gap: 1.5rem;
  transition: transform 500ms cubic-bezier(0.45, 0, 0.55, 1);
}
.carousel__card {
  flex: 0 0 clamp(280px, 80vw, 420px);
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(212,197,249,0.3);
  border-radius: 20px;
  padding: 2rem;
  transition: transform 300ms cubic-bezier(0.34,1.56,0.64,1);
}
/* Pointer follow tilt efekts */
.carousel__card:hover {
  transform: perspective(1000px) rotateY(3deg) rotateX(-2deg) translateY(-4px);
}
```

```js
// Minimal pointer follow tilt
document.querySelectorAll('.carousel__card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left - width/2) / (width/2);
    const y = (e.clientY - top - height/2) / (height/2);
    card.style.transform =
      `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
```

---

## How It Works — numbered steps

```css
.how-it-works {
  padding: 6rem 0;
  text-align: center;
  max-width: 760px;
  margin: 0 auto;
}
.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 3rem;
}
.step { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.step__num {
  width: 48px; height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 1.125rem; color: #2D2838;
}
@media (max-width: 600px) {
  .steps-grid { grid-template-columns: 1fr; gap: 2rem; }
}
```

---

## Mobilā adaptācija

- Hero blob saglabājas — tas ir galvenais vizuāls
- Carousel: 1 card redzams, swipe horizontāli
- Features: 1-kolonna
- Steps: 1-kolonna
