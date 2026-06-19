# Style: Grid Atelier

**Apraksts:** Sistemātisks un tehniski precīzs ar "design tool" estētiku. Lapa jūtas kā sava pati dokumentācija. Gaišs grid fons, oranži-blue akcentu pāris, monospace meta-labels, "inspect highlight" hover efekts. Premium, bet meta.
**Industry Fit:** Dizaina aģentūras · Design system studijas · Premium portfolio · B2B produkti ar design-savvy auditoriju
**Specialist Base:** SWISS_GRID (ar CORPORATE precizitāti)
**Motion Tone:** ui_blink — "inspect" outline flash uz hover, grid stagger reveal

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI. Layout → `layouts/meta_grid_v2.md`
> Motion → `motion_patterns/ui_blink.md` | Color → `color_systems/blueprint_light.md`

---

## Variant 1: Grid Atelier

**Source inspiration:** 2026 web design tendences — "design for design agencies"
**Tone:** sistemātisks · meta · premium tektonika · "design tool as interface"

**Visual Identity:**
- Balts/gaišs grid fons — subtils 1px grid vai ruled line pattern
- Sekcijas marķētas ar monospace labels (Header · Meta · Work · Journal) — kā InDesign layout
- Hover states: "design inspect" efekts — 1px zils outline flash, kā browser devtools highlight
- Oranžs + zils akcentu pāris — ierēdnisks un enerģisks vienlaicīgi
- Nav dekorācijas — struktūra IS dizains

**Hero Visual Style:** H1 (Centered) ar grid kontekstu vai H4 (Editorial Type)

**Colors:**
- Background: #FFFFFF
- Surface: #F7F9FA
- Text: #191919
- Accent orange: #FF7B00
- Accent blue: #0047FF
- Muted: #8A8A8A
- Border: #E8E8E8

```css
:root {
  --color-bg:       #FFFFFF;
  --color-surface:  #F7F9FA;
  --color-text:     #191919;
  --color-accent-1: #FF7B00;
  --color-accent-2: #0047FF;
  --color-muted:    #8A8A8A;
  --color-border:   #E8E8E8;

  --font-body:    'Inter', sans-serif;              /* Google Fonts */
  --font-mono:    'JetBrains Mono', monospace;      /* Google Fonts — meta labels */

  --easing-base:  cubic-bezier(0.4, 0, 0.2, 1);
  --duration-base: 200ms;
  --duration-blink: 600ms;
}
```

**Typography:**
- H1: Inter 700–800, clamp(3rem, 7vw, 7rem), tight line-height 0.95
- H2: Inter 700, 2–3.5rem
- Body: Inter 400, 17px, line-height 1.6
- Meta/Labels: JetBrains Mono 500, 10–11px, uppercase, letter-spacing 0.1em, `--color-muted`
- CTA: Inter 600, 14px, `text-transform: uppercase`, letter-spacing 0.05em

**Grid fons:**
```css
/* Subtils grid background */
.page-bg-grid {
  background-image:
    linear-gradient(rgba(232,232,232,0.5) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232,232,232,0.5) 1px, transparent 1px);
  background-size: 40px 40px;
}
/* Vai ruled lines */
.page-bg-ruled {
  background-image:
    linear-gradient(rgba(232,232,232,0.6) 1px, transparent 1px);
  background-size: 100% 24px;
}
```

**Sekciju marķēšana:**
```css
.section-meta {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-muted);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.75rem;
  margin-bottom: 3rem;
  display: flex;
  justify-content: space-between;
}
.section-meta__num {
  color: var(--color-accent-1); /* oranžs numerators */
}
```

**Card grid:**
```css
.atelier-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
}
.atelier-cell {
  background: #FFFFFF;
  padding: 2rem;
  transition: background 200ms;
}
.atelier-cell:hover { background: var(--color-surface); }
.atelier-cell--wide   { grid-column: span 8; }
.atelier-cell--narrow { grid-column: span 4; }
.atelier-cell--half   { grid-column: span 6; }
```

**Buttons:**
```css
.btn--atelier {
  background: var(--color-text);
  color: #FFFFFF;
  border: 1px solid var(--color-text);
  border-radius: 0;
  padding: 0.75rem 1.75rem;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background 200ms, color 200ms;
}
.btn--atelier:hover {
  background: var(--color-accent-2);
  border-color: var(--color-accent-2);
}
.btn--atelier--orange {
  background: var(--color-accent-1);
  border-color: var(--color-accent-1);
  color: #000000;
}
```

**Notes:**
- JetBrains Mono un Inter abi Google Fonts — nav komerciālu fontu problēmas
- Satoshi Mono (Fontshare) var lietot kā JetBrains Mono alternatīvu — arī bezmaksas
- Pilns UI blink highlight efekts → skatīt `motion_patterns/ui_blink.md`
- Pilns meta_grid layout → skatīt `layouts/meta_grid_v2.md`
- 0px radius šeit IR pareizais — grids nekad nav rounded
