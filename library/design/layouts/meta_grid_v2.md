# Layout: Meta Grid v2

**Apraksts:** Modulāra multi-kolonu grid ar marķētām sekcijām. Katrai sekcijai monospace meta-label (Header · Meta · Work · Journal). Hover: "design inspect" efekts. Lapa jūtas kā sava pati dokumentācija.
**Stilu saderība:** gridatelier.md · system_dashboard.md · neo_editorial.md
**Izmantošana:** Dizaina aģentūras · Premium portfolio · Design system showcase · B2B ar design-savvy auditoriju
**Source:** 2026 Grid Atelier layout trend

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Krāsas, marķējums — STILA uzdevums (gridatelier.md).

---

## Lapas struktūra

```
1.  NAV (meta-bar ar monospace logo + section locators)
2.  HEADER (meta-labeled hero — lapa atver ar meta info redzamu)
3.  WORK (12-col grid — case studies/projekti ar numbered labels)
4.  META / ABOUT (asimetrisks split — 8+4 kolonnas)
5.  JOURNAL / THOUGHTS (saraksts vai 2-col tiles)
6.  CONTACT / CTA (viena rinda, ļoti minimāls)
7.  FOOTER (meta-labeled, inline links)
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `meta_nav` | Monospace nav bar ar section refs |
| S2 | `header` | Tipogrāfisks hero ar meta label augšā |
| S3 | `work` | 12-col grid, cells ar UI blink hover |
| S4 | `meta_about` | Asimetrisks 8+4 teksts + info |
| S5 | `journal` | 2-col tiles vai saraksts ar datumiem |
| S6 | `contact` | Viena rindiņa — email + social links |

---

## Meta Nav bar

```html
<nav class="meta-nav">
  <div class="meta-nav__brand">
    <span class="meta-nav__logo">STUDIO</span>
    <span class="meta-nav__status">— v2026</span>
  </div>
  <div class="meta-nav__links">
    <a href="#work" class="meta-nav__link">
      <span class="meta-nav__num">01</span> Work
    </a>
    <a href="#about" class="meta-nav__link">
      <span class="meta-nav__num">02</span> About
    </a>
    <a href="#journal" class="meta-nav__link">
      <span class="meta-nav__num">03</span> Journal
    </a>
    <a href="#contact" class="meta-nav__link meta-nav__link--cta">Contact</a>
  </div>
</nav>
```

```css
.meta-nav {
  position: sticky; top: 0; z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  height: 52px;
  background: #FFFFFF;
  border-bottom: 1px solid #E8E8E8;
}
.meta-nav__logo {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
}
.meta-nav__status {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-muted);
  margin-left: 0.5rem;
}
.meta-nav__links { display: flex; gap: 0.25rem; align-items: center; }
.meta-nav__link {
  display: flex; align-items: center; gap: 0.375rem;
  font-size: 13px; font-weight: 500;
  padding: 0.375rem 0.75rem;
  text-decoration: none;
  transition: background 200ms;
}
.meta-nav__link:hover { background: #F7F9FA; }
.meta-nav__num {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--color-accent-1); /* oranžs */
  opacity: 0.7;
}
.meta-nav__link--cta {
  background: var(--color-text);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
```

---

## Sekciju meta-label sistēma

```html
<!-- Katras sekcijas augšā -->
<div class="section-meta">
  <span>Work</span>
  <span class="section-meta__count">12 projekti</span>
</div>
```

```css
.section-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-muted);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.75rem;
  margin-bottom: 3rem;
}
```

---

## Work Grid — 12-kolonu sistēma ar UI inspect hover

```css
.work-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
}
.work-cell {
  background: #FFFFFF;
  padding: 2rem;
  transition: background 200ms;
  cursor: pointer;
  position: relative;
}
/* UI inspect hover — blink highlight */
.work-cell:hover {
  background: var(--color-surface);
  outline: 1px solid var(--color-accent-2); /* zils */
}
/* Lieluma varianti */
.work-cell--6  { grid-column: span 6; }
.work-cell--4  { grid-column: span 4; }
.work-cell--8  { grid-column: span 8; }
.work-cell--12 { grid-column: span 12; }

.work-cell__num {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-accent-1);
  display: block;
  margin-bottom: 1rem;
}
.work-cell__title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.work-cell__tags {
  font-size: 0.8125rem;
  color: var(--color-muted);
}

@media (max-width: 1024px) {
  .work-grid { grid-template-columns: repeat(6, 1fr); }
  .work-cell--8, .work-cell--6 { grid-column: span 6; }
  .work-cell--4 { grid-column: span 3; }
}
@media (max-width: 600px) {
  .work-grid { grid-template-columns: 1fr; }
  .work-cell { grid-column: span 1 !important; }
}
```

---

## Meta/About — asimetrisks split

```css
.meta-about {
  display: grid;
  grid-template-columns: 8fr 4fr;
  gap: 4rem;
  align-items: start;
  padding: 6rem 0;
  border-top: 1px solid var(--color-border);
}
@media (max-width: 900px) {
  .meta-about { grid-template-columns: 1fr; }
}
```

---

## Mobilā adaptācija

- Meta nav: logo + contact CTA, citi links slēpjas aiz hamburger
- Work grid: 1-2 kolonnas
- Meta/About split: stacked single column
