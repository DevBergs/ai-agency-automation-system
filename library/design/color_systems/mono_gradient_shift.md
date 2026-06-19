# Color System: Mono Gradient Shift

**Apraksts:** Melnbaltā bāze ar vienu izteiktu gradienta akcentu. Gradients parādās sparīgi — atslēgvārda highlight, thin divider, hover border. Viss pārējais: monohromāts.
**Izmantot ar:** neo_editorial.md · luxury_editorial.md
**Source:** 2026 NeoEditorial agency trend

---

## Sistēmas loģika

```
BĀZE:  #FFFFFF (fons) + #1C1C1C (teksts) + #C5C5C5 (muted) + #0E0E0E (dark surface)
AKCENTS: 1 gradients — lietot MAX uz 2–3 elementiem visā lapā
```

---

## Variant A: Lime → Teal

**Tonim:** digitāls · radošs · aģentūras modernisms
```css
:root {
  --color-bg:       #FFFFFF;
  --color-text:     #1C1C1C;
  --color-muted:    #C5C5C5;
  --color-surface:  #0E0E0E;
  --gradient-accent: linear-gradient(135deg, #00FFC8, #00B4D8);
  /* --gradient-accent-angle: 90deg diapazonā izmantot horizontāli */
}
```

## Variant B: Violet → Rose

**Tonim:** radošs · femtech · premium wellness
```css
:root {
  --gradient-accent: linear-gradient(135deg, #8B5CF6, #EC4899);
}
```

## Variant C: Gold → Amber

**Tonim:** premium · luxury consultancy · high-end B2B
```css
:root {
  --gradient-accent: linear-gradient(135deg, #F59E0B, #D97706);
}
```

---

## Lietošanas noteikumi

```css
/* 1. Teksta highlight — uz atslēgvārdu/frāzi */
.gradient-text {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 2. Thin divider / accent line */
.gradient-line {
  height: 2px;
  width: 3rem;
  background: var(--gradient-accent);
  border: none;
  margin: 0;
}

/* 3. Hover border */
.interactive-border:hover {
  border-color: #00FFC8; /* gradient start color */
  outline: none;
}

/* 4. CTA button (reti — tikai ja nav cita akcenta) */
.btn--gradient {
  background: var(--gradient-accent);
  color: #0E0E0E;
  border: none;
}
```

**Obligātais ierobežojums:** Gradientu izmantot tikai VIENĀ nolūkā vienlaicīgi (vai teksts, vai divider, vai button — ne visi kopā).
