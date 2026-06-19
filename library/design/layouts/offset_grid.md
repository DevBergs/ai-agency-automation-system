# Layout: Offset Grid

**Apraksts:** Asimetrisks grid kur elementi nav izlīdzināti "pareizi" — tas ir dizains. Case study kartītes ir offsetotas (dažas augstāk, dažas zemāk), kolonnas nav vienāda platuma. Brutāls, radošs, nav "corporate standard".
**Stilu saderība:** neo_brutalist · neo_editorial · vibrant_directory
**Izmantošana:** Radošās aģentūras · Portfolio lapas · Case study kolekcijas · Dizaina studijas

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Vizuāls un stils — atsevišķi faili.

---

## Lapas struktūra

```
1.  NAV (ar underline animāciju, minimāls)
2.  HERO (tipogrāfisks vai split, nevis fullbleed foto)
3.  CASE STUDY OFFSET GRID (3-kolonu grid ar vertical offset)
4.  PROCESS / ABOUT (viena kolonna vai asimetrisks split)
5.  TESTIMONIAL (vienkāršs — 1 quote + nav carousel)
6.  CTA (tipogrāfisks, nav hero-lielums)
7.  FOOTER (ar nav links inline)
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `nav` | Horizontal + underline hover |
| S2 | `hero` | H4 (editorial type) vai H1 (centered) |
| S3 | `case_studies` | Offset grid (šis layout galvenais elements) |
| S4 | `process` | F2 (alternating) vai viens liels teksta bloks |
| S5 | `proof` | T3 vai T4 — single quote, nav grid |
| S6 | `cta` | C2 (centered, minimal) |

---

## Offset Grid CSS

```css
/* ━━━ 3-KOLONU OFFSET GRID ━━━ */
.offset-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
  align-items: start; /* KRITISKS — nav stretch */
}

/* Otrā kolonna — offsetota uz leju */
.offset-grid__col:nth-child(2) {
  margin-top: 4rem;
}

/* Trešā kolonna — offsetota uz augšu (vai bez offset) */
.offset-grid__col:nth-child(3) {
  margin-top: 2rem;
}

/* Case study kartīte */
.case-card {
  display: block;
  text-decoration: none;
  overflow: hidden;
  border: 2px solid currentColor; /* Atkarīgs no stila */
  aspect-ratio: 4 / 5;
  position: relative;
}
.case-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 400ms cubic-bezier(0.4, 0, 0.2, 1),
              opacity 400ms;
}
.case-card:hover .case-card__img {
  transform: scale(1.04);
  opacity: 0.85;
}

/* Overlay ar projekta info */
.case-card__info {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%);
  color: #FFFFFF;
  transform: translateY(100%);
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
.case-card:hover .case-card__info {
  transform: translateY(0);
}

@media (max-width: 900px) {
  .offset-grid {
    grid-template-columns: 1fr 1fr;
  }
  .offset-grid__col:nth-child(2) { margin-top: 2rem; }
  .offset-grid__col:nth-child(3) { margin-top: 0; }
}
@media (max-width: 600px) {
  .offset-grid { grid-template-columns: 1fr; }
  .offset-grid__col { margin-top: 0 !important; }
}
```

---

## Asimetrisks hero (tipogrāfisks variants)

```css
.hero--offset-type {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 4rem;
  align-items: end;
  padding: 8rem 0 4rem;
  border-bottom: 2px solid currentColor;
}
.hero--offset-type .hero__title {
  font-size: clamp(3rem, 7vw, 7rem);
  line-height: 0.95;
  font-weight: 800;
}
.hero--offset-type .hero__meta {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: 0.5rem; /* align to baseline */
}
```

---

## Nav ar underline animāciju

```css
.nav__link {
  position: relative;
  text-decoration: none;
  padding-bottom: 2px;
}
.nav__link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 0; height: 1px;
  background: currentColor;
  transition: width 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
.nav__link:hover::after,
.nav__link.active::after {
  width: 100%;
}
```

---

## Noteikumi

1. `align-items: start` uz grid ir OBLIGĀTS — bez tā offset nedarbojas (stretch aizpilda vienādi)
2. Offset magnitudes: 2-kolonu offset: 3–5rem; 3-kolonu: vidus kolonna 4rem, trešā 1–2rem
3. Kartīšu `aspect-ratio: 4/5` — portreta proporcija, ne kvadrāts. Horizontāls foto te neizskatās labi
4. Hover overlay — alternatīva: teksts VISMĒR redzams (bez hover reveal), vienkāršāk mobilajā
