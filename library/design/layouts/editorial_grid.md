# Layout: Editorial Grid

**Apraksts:** Aģentūras portfolio lapa ar redakcionālu struktūru. Hero ar teksta kolonnu kreisajā pusē un gradient highlight. Case studies 3-kolonu offsetotā gridā. Footer ar inline "pavedienu" navigāciju.
**Stilu saderība:** neo_editorial.md · luxury_editorial.md · vibrant_directory.md
**Izmantošana:** Dizaina aģentūras · Portfolio · Radošie kolektīvi · Premium B2B service companies
**Source:** 2026 NeoEditorial agency layout

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Krāsas un vizuāls — STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (minimal — logotips kreisajā, links labajā, nav hamburger)
2.  HERO (split: kreisā teksta kolonna 50% + labā: foto vai animācija 50%)
3.  CASE STUDIES GRID (3-kolonu cards ar hover preview)
4.  ABOUT / PHILOSOPHY (viens liels teksta bloks vai 2-col)
5.  PROCESS (numbered list vai simple steps)
6.  CTA (minimal centered — viena virsraksts + email signup vai contact link)
7.  FOOTER (inline "pavedienu" nav links, ne kolonu grid)
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `nav` | Minimal horizontal — text links only |
| S2 | `hero` | H2 (split) — teksts kreisi, vizuāls labi |
| S3 | `case_studies` | 3-col offset grid (šis layout galvenais) |
| S4 | `about` | F2 (alternating) vai tīrs teksts bloks |
| S5 | `process` | F1 (grid) vai numbered list |
| S6 | `cta` | C2 (centered minimal) |

---

## Hero — teksta kolonna ar gradient highlight

```css
.hero--editorial-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 80vh;
  align-items: center;
  gap: 0;
  border-bottom: 1px solid var(--color-border);
}
.hero__text-col {
  padding: 6rem 5rem 6rem 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.hero__visual-col {
  padding: 4rem 0 4rem 5rem;
  display: flex;
  align-items: center;
}

/* Gradient highlight uz atslēgvārdiem H1 */
.hero__title .highlight {
  background: linear-gradient(135deg, #00FFC8, #00B4D8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@media (max-width: 900px) {
  .hero--editorial-split {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .hero__visual-col { display: none; } /* vai rāda kā max-width attēlu */
}
```

---

## Case Studies 3-kolonu grid

```css
.case-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  align-items: start;
  padding: 6rem 0;
}

/* Preview hover efekts */
.case-item {
  display: block;
  text-decoration: none;
  overflow: hidden;
  border: 1px solid var(--color-border);
  transition: transform 300ms cubic-bezier(0.4,0,0.2,1);
}
.case-item:hover {
  transform: translateY(-4px);
}
.case-item__thumb {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  transition: opacity 300ms, transform 300ms;
}
.case-item:hover .case-item__thumb {
  opacity: 0.85;
  transform: scale(1.02);
}
.case-item__meta {
  padding: 1.25rem;
  border-top: 1px solid var(--color-border);
}
.case-item__title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}
.case-item__tags {
  font-size: 0.8125rem;
  opacity: 0.55;
}

@media (max-width: 900px) {
  .case-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .case-grid { grid-template-columns: 1fr; }
}
```

---

## Footer — "pavedienu" navigācija

Teksts ar inline saites — ne kolonnas, ne grid. Plūstoša rinda:

```html
<footer class="footer-thread">
  <div class="footer-thread__body">
    <p>
      Radīts ar mērķi — <a href="/about">par mums</a>,
      <a href="/work">darbi</a>,
      <a href="/services">pakalpojumi</a>,
      <a href="/contact">sazinies</a>.
    </p>
    <p class="footer-thread__copy">© 2026 Studio Name</p>
  </div>
</footer>
```

```css
.footer-thread {
  padding: 4rem 0;
  border-top: 1px solid var(--color-border);
}
.footer-thread__body {
  max-width: 640px;
}
.footer-thread p {
  font-size: 1.125rem;
  line-height: 1.8;
}
.footer-thread a {
  border-bottom: 1px solid currentColor;
  text-decoration: none;
  transition: opacity 200ms;
}
.footer-thread a:hover { opacity: 0.5; }
.footer-thread__copy {
  font-size: 0.8125rem;
  opacity: 0.45;
  margin-top: 1.5rem;
}
```

---

## Mobilā adaptācija

- Hero: single column, visual hidden vai stack zem teksta
- Case grid: 1-2 kolonnas (2 tabletes, 1 mobilajā)
- Footer: neizmainās — teksts jau ir fluid
