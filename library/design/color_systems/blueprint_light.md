# Color System: Blueprint Light

**Apraksts:** Gaišs, sistemātisks — balts fons ar subtilu grid vai ruled pattern, oranžs + zils kā precīzs akcentu pāris. Navigācijas numeratori oranži, interaktīvie elementi zili. "Technical drawing" estētika.
**Izmantot ar:** gridatelier.md · system_dashboard.md · neo_editorial.md
**Source:** 2026 Grid Atelier trend

---

## Bāzes sistēma

```css
:root {
  --color-bg:       #FFFFFF;
  --color-surface:  #F7F9FA;   /* sekciju fons, kartīšu bg */
  --color-text:     #191919;   /* gandrīz melns, nav pilnīgi */
  --color-accent-1: #FF7B00;   /* orange — numeratori, labels, highlights */
  --color-accent-2: #0047FF;   /* blue — interaktīvi elementi, hover, CTA */
  --color-muted:    #8A8A8A;   /* meta teksts, sekciju labeles */
  --color-border:   #E8E8E8;   /* smalkas, sistēmiskas robežas */
}
```

---

## Lietošanas loģika

```
Fons:          #FFFFFF (lapa) + #F7F9FA (kartītes, grid cells)
Teksts:        #191919 — visi teksti. Nav lielākas variācijas
Orange (#FF7B00): numeratori (01, 02...) · meta labels · akcents uz hover
Blue (#0047FF):   CTA pogas · hover states · aktīvie nav links · UI inspect outline
Muted:         #8A8A8A — section meta labels, timestamps, secondary text
Border:        #E8E8E8 — 1px smalkas robežas (grid, card outlines, nav bottom)
```

---

## Grid fons efekts

```css
/* Variācija A — kvadrātu grid */
.bg-grid {
  background-color: #FFFFFF;
  background-image:
    linear-gradient(rgba(232,232,232,0.5) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232,232,232,0.5) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* Variācija B — horizontālas ruled lines */
.bg-ruled {
  background-color: #FFFFFF;
  background-image: linear-gradient(rgba(232,232,232,0.5) 1px, transparent 1px);
  background-size: 100% 24px;
}

/* Variācija C — bez grid (tīrs balts) */
.bg-clean { background: #FFFFFF; }
```

---

## Akcentu kombinācijas

```css
/* Orange — numerators/counter */
.accent-num {
  font-family: var(--font-mono, monospace);
  color: #FF7B00;
  font-size: 0.75rem;
}

/* Blue — CTA */
.btn--blueprint {
  background: #0047FF;
  color: #FFFFFF;
  border: 1px solid #0047FF;
  border-radius: 0;
  padding: 0.75rem 1.75rem;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background 200ms, border-color 200ms;
}
.btn--blueprint:hover {
  background: #003ACC;
  border-color: #003ACC;
}

/* Orange — outline poga */
.btn--blueprint-outline {
  background: transparent;
  color: #FF7B00;
  border: 1px solid #FF7B00;
}
.btn--blueprint-outline:hover {
  background: #FF7B00;
  color: #000000;
}

/* Blue — hover accent uz grid cells */
.grid-cell:hover {
  outline: 1px solid #0047FF;
  background: #F7F9FA;
}
```

---

## Varianti

**Variant A: Standard Blueprint (gridatelier)**
Orange + Blue kā aprakstīts augstāk.

**Variant B: Mono Blueprint (tikai zils)**
```css
--color-accent-1: #0047FF;  /* abi akcenti zili */
--color-accent-2: #0047FF;
/* Orange saglabājas tikai numeratoriem */
```

**Variant C: Warm Blueprint (amber + navy)**
```css
--color-accent-1: #D97706;  /* amber */
--color-accent-2: #1E3A5F;  /* dark navy */
```
