# Motion Pattern: UI Blink

**Filozofija:** "Design tool" / "inspect mode" hover efekts. Elements uz hover flash ar īsu outline — simulē browser devtools "highlight element" vizuāli. Momentāns, precīzs, meta. Nekad dekoratīvs — tikai ja stils ir design-savvy.
**Izmantot ar:** gridatelier.md · system_dashboard.md (abi varianti)
**Source:** 2026 Grid Atelier trend

---

## 1. blinkHighlight — pamata

```css
@keyframes blinkHighlight {
  0%          { outline-color: transparent; box-shadow: none; }
  20%, 60%    { outline-color: #0047FF; box-shadow: 0 0 0 3px rgba(0,71,255,0.12); }
  100%        { outline-color: #0047FF; box-shadow: none; }
}

.ui-blink {
  outline: 1px solid transparent;
  transition: background 200ms;
}
.ui-blink:hover {
  animation: blinkHighlight 400ms ease-out forwards;
  outline: 1px solid #0047FF;
}
```

**Krāsu varianti (mainīt `#0047FF` → akcentkrāsa):**
```css
/* Orange variant (gridatelier primary) */
.ui-blink--orange:hover { animation-name: blinkHighlight; }
@keyframes blinkHighlight-orange {
  0%        { outline-color: transparent; }
  30%, 70%  { outline-color: #FF7B00; box-shadow: 0 0 0 3px rgba(255,123,0,0.12); }
  100%      { outline-color: #FF7B00; }
}
```

---

## 2. Inspect Frame — rāmis parādās uz hover

Pilns rāmis (4 puses) parādās secīgi — top → right → bottom → left:

```css
.inspect-frame {
  position: relative;
  cursor: default;
}
.inspect-frame::before,
.inspect-frame::after {
  content: '';
  position: absolute;
  background: #0047FF;
  opacity: 0;
  transition: opacity 150ms, transform 200ms;
}
/* Top + Bottom */
.inspect-frame::before {
  top: 0; left: 0;
  width: 100%; height: 1px;
  transform: scaleX(0);
  transform-origin: left;
}
/* Left line via box-shadow — nav pseudo-element vajadzīgs */
.inspect-frame:hover {
  box-shadow:
    1px 0 0 0 #0047FF,   /* left */
    -1px 0 0 0 #0047FF;  /* right */
}
.inspect-frame:hover::before {
  opacity: 1;
  transform: scaleX(1);
  transition-delay: 0ms;
}
```

---

## 3. Label tooltip uz hover

Devtools stilā — element type parādās augšējā kreisajā stūrī:

```css
.inspect-label {
  position: relative;
}
.inspect-label::after {
  content: attr(data-type); /* <div class="work-cell" data-type="Project"> */
  position: absolute;
  top: -22px; left: 0;
  background: #0047FF;
  color: #FFFFFF;
  font-family: var(--font-mono, monospace);
  font-size: 9px;
  padding: 2px 6px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms;
}
.inspect-label:hover::after { opacity: 1; }
```

**Lietošana:**
```html
<div class="work-cell inspect-label" data-type="Project">...</div>
<div class="work-cell inspect-label" data-type="Case Study">...</div>
```

---

## 4. Grid stagger reveal (gridatelier papildinājums)

Cards parādās secīgi ar 55ms delay:

```js
function initGridStagger(selector = '.atelier-grid .atelier-cell') {
  document.querySelectorAll(selector).forEach((cell, i) => {
    cell.style.opacity = '0';
    cell.style.transform = 'translateY(8px)';
    cell.style.transition =
      `opacity 300ms ease, transform 300ms ease`;
    cell.style.transitionDelay = `${i * 55}ms`;

    // Trigger po page load
    requestAnimationFrame(() => {
      setTimeout(() => {
        cell.style.opacity = '1';
        cell.style.transform = 'translateY(0)';
      }, 100);
    });
  });
}
document.addEventListener('DOMContentLoaded', () => initGridStagger());
```

---

## Noteikumi

- `forwards` uz animāciju — states paliek hover beigās (outline saglabājas kamēr hover aktīvs)
- Darbojas TIKAI ar design-savvy klientiem. Vispārējai auditorijai nešķitīs "cool" — šķitīs bojāts
- Kombinēt ar `data-type` tooltip tikai ja lapas konteksts ir meta/portfolio
- `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  .ui-blink:hover { animation: none; }
  .inspect-frame::before { transition: none; }
}
```
