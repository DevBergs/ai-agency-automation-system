# Hover Effects — Interaktīvās hover animācijas

Katalogs ar hover efektiem pa kategorijām. Katram: CSS implementācija (vanilla, bez libs), piemērotie elementi, un kad izmantot.

> **Lietošana F5:** `design_decision.js` izvada `hover_style` → skat. TAXONOMY.md#HOVER

---

## SCALE — Mēroga efekti

### HV-S1: Simple Scale Up
**Elements:** kartes, foto, pogas, logo
**Intensitāte:** smalks — lietošana visur
```css
.hv-scale {
  transition: transform 0.25s ease;
}
.hv-scale:hover { transform: scale(1.04); }

/* Foto klasterī — saglabā proporcijas */
.hv-scale-img {
  overflow: hidden;
  border-radius: inherit;
}
.hv-scale-img img {
  transition: transform 0.4s ease;
  display: block; width: 100%;
}
.hv-scale-img:hover img { transform: scale(1.06); }
```

### HV-S2: Scale Down (Press Effect)
**Elements:** pogas, CTA — "click" sajūta
```css
.hv-press {
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.hv-press:hover  { transform: scale(0.98); }
.hv-press:active { transform: scale(0.95); box-shadow: none; }
```

### HV-S3: Scale + Shadow Lift
**Elements:** kartes — depth sajūta
```css
.hv-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
.hv-lift:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 12px 32px rgba(0,0,0,0.12);
}
```

---

## TILT — 3D perspektīvas efekti

### HV-T1: CSS Pointer Tilt (vanilla JS)
**Elements:** kartes, projektu thumbnails, foto
**Piemērs:** depth_float.md Depth Card
```css
.hv-tilt {
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
  will-change: transform;
}
```
```javascript
document.querySelectorAll('.hv-tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;  // -0.5 līdz 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(600px) rotateY(0) rotateX(0) scale(1)';
  });
});
```

### HV-T2: Subtle Tilt (maigs, ne spēļu UI)
**Intensitāte:** 4–6 grādi (ne 12–20) — piemērots premium, editorial
```javascript
// Izmanto to pašu kodu bet mazinā koeficientu:
// rotateY(${x * 5}deg) rotateX(${-y * 4}deg)
```

### HV-T3: CSS-only Tilt (bez JS — 4 zonas)
**Ierobežojums:** tikai 4 diskrēti leņķi, ne smuds
```css
.hv-tilt-css { transition: transform 0.2s ease; }
.hv-tilt-css:hover { transform: perspective(500px) rotateY(4deg) rotateX(-3deg); }
```

---

## GLOW — Apgaismojuma efekti

### HV-G1: Box Shadow Glow
**Elements:** pogas, kartes, ikonas
```css
/* Noklusējuma krāsa — mainīt pēc stila */
.hv-glow {
  transition: box-shadow 0.3s ease, transform 0.2s ease;
}
.hv-glow:hover {
  box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.3),   /* indigo */
              0 8px 24px rgba(129, 140, 248, 0.2);
  transform: translateY(-2px);
}

/* Variants — zaļš (CTA) */
.hv-glow--green:hover {
  box-shadow: 0 0 0 3px rgba(34,197,94,0.25),
              0 8px 24px rgba(34,197,94,0.15);
}
/* Variants — accent (pēc --color-accent) */
.hv-glow--accent:hover {
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.25),
              0 8px 24px rgba(var(--accent-rgb), 0.15);
}
```

### HV-G2: Radial Gradient Spotlight
**Elements:** dark background kartes — "flashlight" efekts
```css
.hv-spotlight {
  position: relative;
  overflow: hidden;
}
.hv-spotlight::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%),
    rgba(255,255,255,0.06) 0%,
    transparent 60%);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
.hv-spotlight:hover::before { opacity: 1; }
```
```javascript
document.querySelectorAll('.hv-spotlight').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});
```

### HV-G3: Text Glow
**Elements:** virsraksti, ikonas — tumšs fons
```css
.hv-text-glow {
  transition: text-shadow 0.3s ease;
}
.hv-text-glow:hover {
  text-shadow: 0 0 20px rgba(255,255,255,0.6),
               0 0 40px rgba(255,255,255,0.3);
}
```

---

## REVEAL — Satura atklāšanas efekti

### HV-R1: Underline Slide (saites)
**Piemērs:** dramatic_editorial.md
```css
.hv-underline {
  position: relative;
  text-decoration: none;
}
.hv-underline::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 0;
  height: 1px;
  background: currentColor;
  transition: width 0.3s ease;
}
.hv-underline:hover::after { width: 100%; }

/* Variants — no vidus uz malām */
.hv-underline--center::after {
  left: 50%;
  transform: translateX(-50%);
}
```

### HV-R2: Overlay Reveal (foto info)
**Elementi:** projektu kartes, portfolio grid
```css
.hv-overlay {
  position: relative;
  overflow: hidden;
}
.hv-overlay__info {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.75);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.hv-overlay:hover .hv-overlay__info {
  opacity: 1;
  transform: translateY(0);
}
```

### HV-R3: Clip-Path Wipe Reveal
**Elementi:** foto, kartes ar augstu vizuālo vērtību
```css
.hv-clip {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.hv-clip-trigger:hover .hv-clip,
.hv-clip:hover {
  clip-path: inset(0 0% 0 0);
}
```

### HV-R4: Border Scan
**Elementi:** kartes, pogas — tech/SaaS
```css
.hv-border-scan {
  position: relative;
  border: 1px solid rgba(0,0,0,0.1);
  overflow: hidden;
}
.hv-border-scan::before {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 100%; height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-accent, #6366f1), transparent);
  transition: left 0.4s ease;
}
.hv-border-scan:hover::before { left: 100%; }
```

---

## MAGNETIC — Magnētiskā pievilkšana

### HV-M1: Magnetic Button
**Elementi:** CTA pogas, social ikona, float elementi — tikai 1–2 lapā
**Piemērs:** micro_interactions.md Magnetic Button
```javascript
document.querySelectorAll('.hv-magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r   = btn.getBoundingClientRect();
    const cx  = r.left + r.width  / 2;
    const cy  = r.top  + r.height / 2;
    const dx  = (e.clientX - cx) * 0.35;
    const dy  = (e.clientY - cy) * 0.35;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform 0.1s ease-out';
  });
});
```

### HV-M2: Magnetic Icon (maigāks)
**Intensitāte:** 0.2 koeficients (ne 0.35) — nav spēļu UI
```javascript
// Izmanto HV-M1 kodu ar:  * 0.2  koeficientu
```

---

## COLOR SHIFT — Krāsu pārejas efekti

### HV-C1: Background Fill (poga)
**Elementi:** outline pogas → filled on hover
```css
.hv-fill {
  background: transparent;
  color: var(--color-text);
  border: 1.5px solid currentColor;
  transition: background 0.25s ease, color 0.25s ease;
  cursor: pointer;
}
.hv-fill:hover {
  background: var(--color-text);
  color: var(--color-bg);
}
```

### HV-C2: Gradient Sweep
**Elementi:** premium CTA pogas
```css
.hv-gradient-sweep {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  background-size: 200% 200%;
  background-position: 0% 50%;
  transition: background-position 0.4s ease;
  color: #fff;
}
.hv-gradient-sweep:hover { background-position: 100% 50%; }
```

### HV-C3: Text Color Shift
**Elementi:** nav links, sarakstu items
```css
.hv-color {
  color: var(--color-muted, #888);
  transition: color 0.2s ease;
}
.hv-color:hover { color: var(--color-text, #111); }
```

---

## CURSOR — Pielāgotais kursors

### HV-CU1: Custom Cursor (dot)
**Piemērs:** neo_editorial / luxury_editorial stils
```css
* { cursor: none; }
.cursor {
  position: fixed;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--color-text);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s ease, width 0.2s ease, height 0.2s ease;
}
.cursor.is-hovering {
  width: 40px; height: 40px;
  background: transparent;
  border: 1.5px solid var(--color-text);
}
```
```javascript
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
});
```

---

## Hover × Stils kartēšana

| Stils | Rekomendētie hover |
|---|---|
| minimal_saas | HV-S1 · HV-S3 · HV-R1 · HV-C1 |
| neo_editorial | HV-R1 · HV-R3 · HV-CU1 · HV-T1 |
| luxury_editorial | HV-T2 · HV-G3 · HV-CU1 · HV-R3 |
| aurora_personal | HV-S3 · HV-G1 · HV-M1 · HV-C2 |
| editorial_photo | HV-S1 (foto) · HV-R2 (kartes) |
| organic_brand | HV-S1 · HV-G1 · HV-R1 |
| dark_tech | HV-G2 (spotlight) · HV-G3 · HV-B4 · HV-CU1 |
| brutafresh | HV-C1 · HV-S2 · HV-R4 |
| sport_local | HV-S3 · HV-G1 · HV-C2 |
| conversion_direct | HV-S2 · HV-C1 · HV-S3 |

**AIZLIEGTS:** vairāk par 3 dažādiem hover tipiem vienā lapā · HV-M1 vairāk par 2 elementiem
