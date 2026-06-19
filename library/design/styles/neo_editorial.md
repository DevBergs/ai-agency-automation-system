# Style: Neo Editorial

**Apraksts:** Smalks, redakcionāls aģentūras stils. Melnbalts ar vienu izteiktu gradienta akcentu (lime → teal). Tipogrāfija dominē saturu — serif display + clean sans body. Lielas margins, "editorial reveal" animācija. Kultūra caur formu.
**Industry Fit:** Dizaina aģentūras · Kultūras publishers · Premium portfolio · Radošie kolektīvi · B2B branding
**Specialist Base:** EDITORIAL (ar SWISS_GRID precizitāti)
**Motion Tone:** editorial_reveal — teksts ienāk ar kustību no apakšas, delay starp vārdiem

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/editorial_story.md

---

## Variant 1: NeoEditorial

**Source inspiration:** 2026 dizaina aģentūru tendences
**Tone:** smalks · uzticams · radošs · tipogrāfisks · "digital identity for cultural publishers"

**Visual Identity:**
- Tīrs balts fons — nekā nav ciparu tumšums. Saturs turas uz tipogrāfijas, ne krāsas
- Viens gradienta akcents (lime → teal) — izmanto sparīgi: highlight uz atslēgvārda, hover efekts, thin divider
- Serif display fonts (Playfair Display) — virsrakstiem, autoritāte caur vēsturi
- Sans body (Plus Jakarta Sans) — lasāmību ar modernumu
- 3-kolonu case study grid ar hover reveal — opacity 0.7→1 + scale(1.02)
- Footer: tekstuāls, inline "pavedienu" links, nav smagas sekcijas

**Hero Visual Style:**
- Kreisā puse: teksta kolonna ar gradient highlight uz atslēgvārda
- Masīvs serif H1 (clamp 3.5–8rem), tight line-height 0.95
- Neliels subtext apakšā, CTA kā "text link →" (nav solid poga)

**Colors:**
- Background: #FFFFFF
- Text: #1C1C1C
- Accent-1 (lime): #00FFC8
- Accent-2 (teal): #00B4D8
- Muted: #C5C5C5
- Surface dark: #0E0E0E (kartītes, overlay)

```css
:root {
  --color-bg:       #FFFFFF;
  --color-text:     #1C1C1C;
  --color-accent-1: #00FFC8;
  --color-accent-2: #00B4D8;
  --color-muted:    #C5C5C5;
  --color-surface:  #0E0E0E;
  --color-border:   rgba(28,28,28,0.1);

  /* Suisse Works → Playfair Display (Google Fonts) */
  --font-display: 'Playfair Display', 'Georgia', serif;
  /* PP Neue Montreal → Plus Jakarta Sans (Google Fonts) */
  --font-body:    'Plus Jakarta Sans', 'Inter', sans-serif;

  --easing-editorial: cubic-bezier(0.18, 0.72, 0.24, 1);
  --duration-base:    300ms;
  --duration-reveal:  600ms;
}
```

**Typography:**
- H1: Playfair Display 600, clamp(3.5rem, 8vw, 8rem), line-height 0.95, dark text
- H2: Playfair Display 600, 2–3.5rem, sections
- Body: Plus Jakarta Sans 400, 17–18px, line-height 1.65, #1C1C1C
- Labels/Meta: Plus Jakarta Sans 500, 12px, uppercase, letter-spacing 0.1em, muted
- CTA: text link stils — `display: inline-flex; gap: 0.4rem; border-bottom: 1px solid`

**Gradient accent lietošana:**
```css
/* Highlight uz tekstu */
.highlight-gradient {
  background: linear-gradient(135deg, #00FFC8, #00B4D8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Thin divider / accent line */
.accent-line {
  height: 2px;
  background: linear-gradient(90deg, #00FFC8, #00B4D8);
  width: 3rem;
  border: none;
}

/* Hover border */
.link-hover:hover {
  border-color: #00FFC8;
  color: #00B4D8;
  transition: all 200ms;
}
```

**Animations:**
- Editorial reveal: `opacity: 0 → 1; transform: translateY(24px) → 0`
- easing: `cubic-bezier(0.18, 0.72, 0.24, 1)`, duration: 600ms
- Vārdu delay: `animation-delay: calc(var(--word-index) * 0.05s)`
- Case study hover: `transform: scale(1.02); opacity: 1; transition: 300ms`
- Scroll trigger: `IntersectionObserver` ar `threshold: 0.2`

**UI Characteristics:**
- Navigācija: horizontal, nav background, text links, active = gradient underline
- Case study cards: dark overlay (#0E0E0E) pie hover, teksts parādās
- CTA: text link ar `→`, nav solid button — kontrasts caur pozīciju, ne krāsu
- Sections: masīvas top/bottom padding (6–10rem), breathing room = luksuss

**Notes:**
- `background-clip: text` — pārbaudīt Safari (vajag `-webkit-` prefix, jau iekļauts)
- Suisse Works (Swiss Typefaces) un PP Neue Montreal (Pangram Pangram) ir komerciāli fonti. Google Fonts alternatīvas: Playfair Display + Plus Jakarta Sans
- Gradient minimāli — 1 atslēgvārds, 1 divider. Vairāk = zūd efekts
