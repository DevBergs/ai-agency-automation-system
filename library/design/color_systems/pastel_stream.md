# Color System: Pastel Stream

**Apraksts:** Plūstošs pastel gradientu telpas efekts. Nav solid sekciju fonos — viss ir "breathing" ar soft gradient shifts. Piemērots AI/wellness produktiem kas nevēlas izskatīties kā "tech".
**Izmantot ar:** soft_motion_ai.md · bold_wellness.md
**Source:** 2026 Soft Motion AI / biomorphic UI trend

---

## Bāzes sistēma

```css
:root {
  --color-bg:        #FDFCFF;  /* gandrīz balts ar violet tint */
  --color-surface:   #F9EFE8;  /* warm peach surface */
  --color-accent-1:  #D4C5F9;  /* soft violet */
  --color-accent-2:  #EEA7C0;  /* soft pink */
  --color-accent-3:  #E4FBF2;  /* soft mint */
  --color-text:      #2D2838;  /* deep purple-gray */
  --color-muted:     rgba(45,40,56,0.55);
  --color-border:    rgba(212,197,249,0.4);
}
```

---

## Gradient kombinācijas

```css
/* Hero blob background */
.gradient-blob {
  background: linear-gradient(135deg, #D4C5F9 0%, #EEA7C0 50%, #E4FBF2 100%);
}

/* CTA button */
.btn--pastel {
  background: linear-gradient(135deg, #D4C5F9, #EEA7C0);
  color: #2D2838;
}

/* Card background */
.card--pastel {
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(212,197,249,0.3);
}

/* Section toning — subtle bg shifts */
.section--warm { background: #F9EFE8; }
.section--mint  { background: #F0FBF8; }
.section--white { background: #FDFCFF; }
```

---

## Lietošanas loģika

```
Hero       → blob gradient (violet + pink + mint) + blur(60px) + opacity 0.6
CTA        → gradient button (violet → pink)
Cards      → glassmorphism light (white 70% + backdrop blur)
Nav        → transparent → white scroll
Dividers   → border: 1px solid rgba(212,197,249,0.3)
```

---

## Paplašinājumi (alternatīvi toni)

**Coastal (zils + zaļš):**
```css
--color-accent-1: #BAE6FD;  /* sky blue */
--color-accent-2: #A7F3D0;  /* mint green */
--color-accent-3: #FEF3C7;  /* light amber */
```

**Sunset (oranžs + rozā):**
```css
--color-accent-1: #FED7AA;  /* peach */
--color-accent-2: #FECDD3;  /* rose */
--color-accent-3: #E9D5FF;  /* lavender */
```

---

## Ierobežojumi

1. `backdrop-filter: blur()` — performantu problēmas ar daudziem elementiem. Max 3 vienlaicīgi
2. Pastel krāsas var izskatīties "childish" uz noteiktiem ekrāniem. Pārbaudīt kontrastu (WCAG AA: min 4.5:1 teksta krāsas koeficients)
3. `--color-text: #2D2838` uz `--color-bg: #FDFCFF` → contrast ratio ~8:1 ✓
