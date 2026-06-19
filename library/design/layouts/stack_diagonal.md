# Layout: Stack Diagonal

**Apraksts:** Sekcijas pārkārtojas ar diagonālām robežām — `clip-path: polygon()` rada "sagrieztu" pāreju. Nav taisnas horizontālas robežas starp sekcijām. Piemērots futuristiskiem, dramatiskiem zīmoliem.
**Stilu saderība:** spatial_depth · dark_tech · narrative_cinematic
**Izmantošana:** XR/AI studijas · Tech startapi (next-gen) · Premium landing pages ar dramatismu

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Krāsas, fonti, vizuāls — STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (sticky, transparent → fills on scroll)
2.  HERO (fullscreen — video/foto bg, depth blur efekts, centrēts teksts)
    ↓ diagonal cut (bottom-right to bottom-left)
3.  PROCESS/FEATURES (tumšs bg, diagonal top + bottom)
    ↓ diagonal cut
4.  SHOWCASE (kontrastējošs fons — gaišs vai akcents)
    ↓ diagonal cut
5.  TESTIMONIALS / PROOF
    ↓ diagonal cut
6.  CTA (fullbleed, tumšs)
7.  FOOTER
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `nav` | Transparent → scroll fills |
| S2 | `hero` | H3 (fullbleed) + depth blur scroll |
| S3 | `features` | F1 vai F3 — uz tumša bg, diagonal framing |
| S4 | `showcase` | F2 (alternating) vai F5 (bento) |
| S5 | `proof` | T1 vai T2 (testimonials) |
| S6 | `cta` | C1 vai C3 (fullbleed CTA) |

---

## Diagonālo robežu CSS sistēma

```css
/* ━━━ DIAGONAL CUT SISTĒMA ━━━ */

/* Sekcija ar diagonālu augšējo robežu */
.section--diag-top {
  clip-path: polygon(0 5%, 100% 0, 100% 100%, 0 100%);
  margin-top: -5%;
  padding-top: calc(5% + 5rem);
}

/* Sekcija ar diagonālu apakšējo robežu */
.section--diag-bottom {
  clip-path: polygon(0 0, 100% 0, 100% 95%, 0 100%);
  padding-bottom: calc(5% + 5rem);
}

/* Sekcija ar abu pušu diagonālēm (vidū stāvošas sekcijas) */
.section--diag-both {
  clip-path: polygon(0 5%, 100% 0, 100% 95%, 0 100%);
  margin-top: -5%;
  padding-top: calc(5% + 5rem);
  padding-bottom: calc(5% + 5rem);
}

/* Reversā diagonāle (pretējā virzienā) */
.section--diag-reverse-top {
  clip-path: polygon(0 0, 100% 5%, 100% 100%, 0 100%);
  margin-top: -5%;
  padding-top: calc(5% + 5rem);
}

/* Variācija — steeper angle */
.section--diag-steep {
  clip-path: polygon(0 10%, 100% 0, 100% 100%, 0 100%);
  margin-top: -10%;
  padding-top: calc(10% + 4rem);
}
```

---

## Sekciju secības piemērs

```html
<nav class="nav nav--transparent">...</nav>

<section class="hero hero--fullbleed">
  <!-- video/foto bg + centrēts teksts + depth blob -->
</section>

<!-- Diagonāla pāreja: hero → features -->
<section class="section section--diag-top" style="background: #1F2C45;">
  <div class="features">...</div>
</section>

<!-- Diagonāla pāreja: features → showcase -->
<section class="section section--diag-reverse-top" style="background: #0B1120;">
  <div class="showcase">...</div>
</section>

<!-- CTA — diagonāla augšā, taisna apakšā -->
<section class="section section--diag-top" style="background: #5E33FF;">
  <div class="cta">...</div>
</section>
```

---

## Mobilā adaptācija

```css
@media (max-width: 768px) {
  /* Mobilajā samazina diagonāles — nav tik dramatisks angle */
  .section--diag-top,
  .section--diag-reverse-top {
    clip-path: polygon(0 2%, 100% 0, 100% 100%, 0 100%);
    margin-top: -2%;
    padding-top: calc(2% + 3rem);
  }
  .section--diag-both {
    clip-path: polygon(0 2%, 100% 0, 100% 98%, 0 100%);
    padding-bottom: calc(2% + 3rem);
  }
}
```

---

## Brīdinājumi

1. **Safari aliasing** — `clip-path` var radīt 1px "baltu līniju" starp sekcijām. Fix: `margin-top: -1px` vai pievienot fona krāsai overflow sekcijā
2. **Mobilajā** — samazināt leņķi (5% → 2%), liels leņķis mobilajā izskatās neparasti liels
3. **Z-index** — sekcijas ar `clip-path` jāpārliecinās ka z-index stacking ir pareizs (var radīt problēmas ar sticky nav)
4. **Alternatīva** — ja `clip-path` nav pieņemams, var lietot `transform: skewY(-3deg)` uz pseudo-element
