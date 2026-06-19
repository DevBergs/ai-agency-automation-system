# Style: Brutafresh

**Apraksts:** Tīrs, bet raupjš — ivory fons, melns teksts, neon-oranžs CTA. Neizlīdzināti grid elementi, biezas melnas līnijas, kontrastējoši fonti. "Honest, direct, unapologetic." Atšķiras no klasiskā neo-brutalism ar baltāku bāzi un rafinētāku raksturu.
**Industry Fit:** Radošās aģentūras · Design studijas · Tech startapi ar raksturu · Portfolio · Niche e-commerce
**Specialist Base:** NEO_BRUTALIST (gaiša variācija)
**Motion Tone:** clip_snaps — hard cut clip-path transitions, snap hover efekts, 150ms

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI. Layout → `layouts/offset_grid.md`
> Motion → `motion_patterns/clip_snaps.md`

---

## Variant 1: Brutafresh

**Source inspiration:** 2026 web design aģentūru tendences
**Tone:** spēcīga tipogrāfija · stingrs raksturs · raupjš, bet rafinēts

**Visual Identity:**
- Ivory/cream fons — nevis melns kā klasiskajā brutalism. Gaisma + struktūra
- Biezas 2–3px melnas robežas uz elementiem (nav drop shadow kā klasikā)
- Neon-oranžs tikai CTA un aktīvajiem elementiem — 1 izteikts akcents
- Case study cards ar "lauztām robežām" — rotēts teksts, asimetrisks layout
- Navigācija: underline slide animācija (skatīt `clip_snaps.md`)

**Hero Visual Style:** H4 (Editorial Type) vai H2 (Asymmetric Split)
- Masīvs Helvetica H1, liels, aizpilda platumu
- Nav foto hero — tipogrāfija IS saturs

**Colors:**
- Background: #FDFAF4
- Surface: #FAFAFA
- Text: #000000
- Accent (CTA): #FF6E00
- Muted: #A3A3A3
- Border: #000000

```css
:root {
  --color-bg:      #FDFAF4;
  --color-surface: #FAFAFA;
  --color-text:    #000000;
  --color-accent:  #FF6E00;
  --color-muted:   #A3A3A3;
  --color-border:  #000000;

  /* Helvetica Now Display → Helvetica Neue / Arial Black (sistēmas fallback) */
  --font-display: 'Helvetica Neue', 'Arial Black', Arial, sans-serif;
  /* Instrument Sans → Google Fonts (bezmaksas) */
  --font-body:    'Instrument Sans', 'Inter', sans-serif;

  --easing-snap:   cubic-bezier(0.68, -0.55, 0.27, 1.55);
  --easing-base:   cubic-bezier(0.4, 0, 0.2, 1);
  --duration-base: 150ms;
  --duration-clip: 500ms;
}
```

**Typography:**
- H1: Helvetica Neue 800, clamp(3.5rem, 9vw, 9rem), line-height 0.92, uppercase vai mixed case
- H2: Helvetica Neue 700, 2.5–5rem, sections
- Body: Instrument Sans 400, 17px, line-height 1.6, #000
- Labels: Instrument Sans 500, 11px, uppercase, letter-spacing 0.08em
- CTA: Instrument Sans 700, uppercase, 14px

**UI Elements:**
```css
/* Primārā poga — nav radius, heavy border */
.btn--primary {
  background: #FF6E00;
  color: #000000;
  border: 2px solid #000000;
  border-radius: 0;
  padding: 0.875rem 2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: transform 150ms var(--easing-snap), box-shadow 150ms;
}
.btn--primary:hover {
  transform: translate(-3px, -3px);
  box-shadow: 3px 3px 0 #000000;
}
.btn--primary:active {
  transform: translate(0, 0);
  box-shadow: none;
}

/* Outline poga */
.btn--outline {
  background: transparent;
  color: #000000;
  border: 2px solid #000000;
  border-radius: 0;
  padding: 0.875rem 2rem;
  font-weight: 700;
}
.btn--outline:hover {
  background: #000000;
  color: #FDFAF4;
}

/* Card ar brutalisms border */
.brutal-card {
  border: 2px solid #000000;
  padding: 1.5rem;
  background: #FDFAF4;
  transition: transform 150ms, box-shadow 150ms;
}
.brutal-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 4px 4px 0 #000000;
}

/* Asimetrisks split */
.split-offset {
  display: grid;
  grid-template-columns: 3fr 2fr;
  border: 2px solid #000;
}
.split-offset__primary   { border-right: 2px solid #000; padding: 4rem; }
.split-offset__secondary { padding: 4rem; background: #FF6E00; }
```

**Animations:**
- Hover cards: `translate(-4px, -4px) + box-shadow: 4px 4px 0 #000` — "press" efekts
- Section transitions: clip-path reveal (skatīt `motion_patterns/clip_snaps.md`)
- Nav underline: slide-in `width: 0 → 100%`, 250ms
- Scroll reveal: instant (80ms) — nav smooth fade, brutalism necietina smoothness

**Notes:**
- Instrument Sans = bezmaksas Google Font. Helvetica Now Display = komercials (Monotype) → sistēmas `Helvetica Neue` vai `Arial Black`
- 0px radius OBLIGĀTS — ja klients grib "rounded", šis stils nav pareizais
- Oranžs (#FF6E00) ir spilgts. Lietot tikai CTA un hover states — ne sekcijās kā fona krāsu
