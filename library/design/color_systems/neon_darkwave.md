# Color System: Neon Darkwave

**Apraksts:** Dziļi tumši foni (navy → onyx) ar neona akcentiem (aqua + violet). Gaismas efekts — krāsa "spīd", nav flat. Piemērots futuristiskiem, XR/AI zīmoliem.
**Izmantot ar:** spatial_depth.md · dark_tech.md
**Source:** 2026 Spatial Depth trend

---

## Bāzes sistēma

```css
:root {
  --color-bg:        #0B1120;  /* deep navy */
  --color-surface:   #1F2C45;  /* surface navy */
  --color-accent-1:  #5E33FF;  /* violet — primary accent */
  --color-accent-2:  #71FAFF;  /* aqua — secondary accent, highlight */
  --color-text:      #FFFFFF;
  --color-muted:     #B8B8C2;
  --color-border:    rgba(113,250,255,0.15);
}
```

---

## Neon glow sistēma

```css
/* Aqua glow (highlights, aktīvi elementi, borders) */
.neon-aqua { color: #71FAFF; text-shadow: 0 0 20px rgba(113,250,255,0.6), 0 0 40px rgba(113,250,255,0.3); }
.border-aqua { border: 1px solid rgba(113,250,255,0.3); box-shadow: 0 0 20px rgba(113,250,255,0.1); }

/* Violet glow (CTA, hero elements) */
.neon-violet { color: #5E33FF; text-shadow: 0 0 20px rgba(94,51,255,0.8), 0 0 60px rgba(94,51,255,0.4); }
.bg-violet-glow { background: rgba(94,51,255,0.15); box-shadow: 0 0 40px rgba(94,51,255,0.2) inset; }

/* Ghost button ar neon border */
.btn--neon {
  background: transparent;
  border: 1px solid #71FAFF;
  color: #71FAFF;
  transition: box-shadow 300ms, background 300ms;
}
.btn--neon:hover {
  background: rgba(113,250,255,0.08);
  box-shadow: 0 0 30px rgba(113,250,255,0.4);
}
```

---

## Varianti

**Variant A — Aqua dominant (spatial_depth):** aqua = primary, violet = secondary
**Variant B — Violet dominant (crypto/web3):** violet = primary, amber (#FBBF24) = secondary
**Variant C — Single accent (minimāls neon):** tikai aqua, bez violet — mazāk "gaming", vairāk "tech"

---

## Ierobežojumi

1. Max 2 neon krāsas vienlaicīgi — trešā rada vizuālu trokšņus
2. Neon `text-shadow` tikai uz H1/H2 vai īsiem labels — garš teksts ar glow = nescannable
3. `box-shadow` ar blur > 40px: pārbaudīt render performance — izmantot `will-change: box-shadow` uz animētiem elementiem
