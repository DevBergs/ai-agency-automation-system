# Style: Spatial Depth

**Apraksts:** Trīsdimensionāls web estētika ar paralaksa dziļumu un neona akcentiem uz tumša fona. Lapa jūtas kā pārtelpiska vide — nav flat, bet arī nav WebGL. Diagonālas sekciju pārejas, "depth blur" līmeņi, CSS `translateZ` animācijas. Futuristisks inovāciju centrs.
**Industry Fit:** AI/XR studijas · Inovāciju centri · VR/AR produkti · Tech startapi (next-gen) · Game studijas · Crypto/Web3
**Specialist Base:** TECH_DARK (ar dziļumu un telpu)
**Motion Tone:** depth_float — lēna, nepārtraukta Z-ass kustība + adaptive scroll inertia

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/stack_diagonal.md

---

## Variant 1: Spatial Depth

**Source inspiration:** 2026 web design tendences — 3D depth UI, XR studio aesthetic
**Tone:** futuristisks · inovācija · telpa · dziļums · "technology beyond the screen"

**Visual Identity:**
- Dziļi tumši foni (navy → onyx) — divi līmeņi rada dziļuma ilūziju
- Neona akcenti (aqua + violet) — gaismas efekts, kā LED glow, nav flat krāsa
- Diagonālas sekciju robežas — `clip-path: polygon` rada "sagrieztu" iespaidu
- Hero: video/foto background ar blur parallax slāņiem (vismaz 2 depth planes)
- Section transitions: diagonāls "mask out" starp sekcijām (nav taisna horizontāla robeža)
- Wide uppercase fonti — platums = telpa, komprimētais nav piemērots

**Hero Visual Style:**
- Fullscreen video/foto background ar "depth blur" (tuvais priekšplāns sharp, fons blur)
- Centrēts H1 — wide uppercase, liels
- Scroll sync efekts: scroll → fona blur palielinās
- Neona glow aplis vai geometric shape kā vizuāls accent

**Colors:**
- Deep navy: #0B1120
- Surface navy: #1F2C45
- Accent violet: #5E33FF
- Accent aqua: #71FAFF
- Text muted: #B8B8C2
- Text: #FFFFFF

```css
:root {
  --color-bg:        #0B1120;
  --color-surface:   #1F2C45;
  --color-accent-1:  #5E33FF;  /* violet */
  --color-accent-2:  #71FAFF;  /* aqua */
  --color-text:      #FFFFFF;
  --color-muted:     #B8B8C2;
  --color-border:    rgba(113,250,255,0.15);

  /* Satini Neue → Bebas Neue (bezmaksas Google Fonts) / Space Grotesk */
  --font-display: 'Bebas Neue', 'Arial Black', sans-serif;
  --font-body:    'Space Grotesk', 'Inter', sans-serif;

  --easing-depth:  cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --duration-base: 400ms;
  --duration-float: 3000ms;
}
```

**Typography:**
- H1: Bebas Neue (wide uppercase), clamp(4rem, 10vw, 10rem), letter-spacing 0.08em
- H2: Bebas Neue, 2.5–5rem, uppercase, neon color variants uz akcentiem
- Body: Space Grotesk 400, 16–18px, line-height 1.6, color: #B8B8C2
- Labels: Space Grotesk 500, 11px, uppercase, letter-spacing 0.12em, aqua tint

**Neon glow efekti:**
```css
/* Glow text */
.neon-aqua {
  color: #71FAFF;
  text-shadow: 0 0 20px rgba(113,250,255,0.6), 0 0 40px rgba(113,250,255,0.3);
}
.neon-violet {
  color: #5E33FF;
  text-shadow: 0 0 20px rgba(94,51,255,0.8), 0 0 60px rgba(94,51,255,0.4);
}

/* Glow border */
.glow-border {
  border: 1px solid rgba(113,250,255,0.3);
  box-shadow: 0 0 20px rgba(113,250,255,0.1), inset 0 0 20px rgba(94,51,255,0.05);
}

/* Glow button */
.btn--neon {
  background: transparent;
  border: 1px solid #71FAFF;
  color: #71FAFF;
  padding: 0.875rem 2rem;
  transition: box-shadow 300ms, background 300ms;
}
.btn--neon:hover {
  background: rgba(113,250,255,0.08);
  box-shadow: 0 0 30px rgba(113,250,255,0.4);
}
```

**Diagonālas sekciju robežas:**
```css
.section--diagonal-top {
  clip-path: polygon(0 4%, 100% 0, 100% 100%, 0 100%);
  margin-top: -4%;
  padding-top: calc(4% + 4rem);
}
.section--diagonal-bottom {
  clip-path: polygon(0 0, 100% 0, 100% 96%, 0 100%);
  padding-bottom: calc(4% + 4rem);
}
```

**Depth float animācija:**
```css
@keyframes depth_float {
  0%   { transform: translateY(0px) translateZ(0px); }
  50%  { transform: translateY(-15px) translateZ(40px); }
  100% { transform: translateY(0px) translateZ(0px); }
}
.depth-float {
  animation: depth_float var(--duration-float) ease-in-out infinite;
  perspective: 1000px;
}
/* Dažādas ātruma variācijas dziļumam */
.depth-float--slow  { animation-duration: 5000ms; }
.depth-float--fast  { animation-duration: 2000ms; }
.depth-float--delay { animation-delay: 1500ms; }
```

**Scroll blur depth efekts:**
```js
// Parallax blur uz scroll
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const blurAmount = Math.min(scrollY / 200, 6); // max 6px blur
  document.querySelector('.hero__bg').style.filter = `blur(${blurAmount}px)`;
});
```

**UI Characteristics:**
- Kartes: `background: #1F2C45; border: 1px solid rgba(113,250,255,0.15)` + glow hover
- Nav: transparent → scroll down → `#0B1120` bg, aqua aktīvais link
- Buttons: ghost ar neon border, glow hover efekts
- Sections: diagonālas robežas — nav flat horizontal separator

**Notes:**
- Satini Neue ir komercials. Bebas Neue = bezmaksas, wide uppercase Google Font
- `translateZ` efekts darbojas labāk ar `transform-style: preserve-3d` uz parent elementa
- Pārmērīgs blur/glow → lēna renderēšana. Limitēt simultāno glow elementu skaitu < 5
- Diagonālas robežas ar `clip-path` var radīt "white line" aliasing Safari — testēt
