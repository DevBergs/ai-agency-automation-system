# Style: Editorial Photo

**Apraksts:** Fotografa/videografa portfolio stils. Kondensēts display fonts + italic serif kombinācija. Silti pelēkais fons. Numurētas foto anotācijas. Portretiņi iebūvēti teksta plūsmā. Lapa kā magazīna izdevums.
**Industry Fit:** Fotografi · Videografi · Radošie studijas · Moto/Sport lifestyle · Personal brand
**Specialist Base:** EDITORIAL
**Motion Tone:** dramatic_editorial — clip-path reveal, lēns, foto fokuss
**Source:** Zwinkle photography portfolio 2024

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/

---

## Variant 1: Sport Lifestyle Editorial

**Source inspiration:** Zwinkle.com · Vogue Sport editorial · National Geographic digital
**Tone:** bold · kinetic · sport editorial · authentic · raw

**Visual Identity:**
- Kondensēts grotesks (Anton/Barlow Condensed 900) + italic serif (Playfair Display italic) — kontrasts starp smagumu un grāciju
- Fons: silti pelēks #F0EEE8 vai #EEECEA (NE balts — dod foto "printed" sajūtu)
- Foto darbojas kā elementi lapā, ne iekļauti containers
- Numurētie anotācijas: "01 Finish Line  02 Determination..." — maza teksta navigācija
- Liela noslēdzošā tipogrāfija footerā: zīmola vārds 25vw+ aizpilda ekrānu

**Hero Visual Style:** HI-9 — Inline Portrait Hero
- Masīvs multi-rindu virsraksts (9–14vw)
- Circular portretiņš (100–140px) iebūvēts starp headline vārdiem (inline vai `position: absolute` uz teksta)
- "(GADS)" annotation augšā labajā
- Ghosted/watermark: pirmais zīmola burts kā fona elements

**Colors:**
- Background:  #EEECEA  (silti pelēks — "newsprint warm")
- Text:        #0D0D0A  (gandrīz melns)
- Muted:       #888884
- Photo tint:  bez filtra — krāsainas foto uz pelēkā fona
- Accent:      NAV — tikai tipogrāfija un foto
- Footer bg:   #111110

**Typography:**
- Display/H1:  Anton vai Barlow Condensed, 900, uppercase, letter-spacing: -0.01em
- Italic serif: Playfair Display Italic vai EB Garamond Italic — kontrasts ar groteskiem
- Body:        Helvetica Neue vai Inter, 300–400, 14–16px
- Meta labels: 10–11px, uppercase, letter-spacing: 0.14em, opacity: 0.4
- Section num: "01", "02" — monospace vai condensed, opacity 0.35

```html
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:ital@1&family=Inter:wght@300;400&display=swap" rel="stylesheet">
```

**Typography contrast piemērs:**
```css
/* Condensed grotesque + serif italic kombinācija */
.ep-display      { font-family: 'Anton', sans-serif; font-weight: 900; text-transform: uppercase; letter-spacing: -0.01em; }
.ep-display-italic { font-family: 'Playfair Display', Georgia, serif; font-style: italic; font-weight: 400; }
/* Šos lietoját VIENĀ H1 teikumā — piemērs: */
/* "THE LIFE <em>of a</em> MOTO" → grotesque LIFE + italic "of a" + grotesque MOTO */
```

**Animations:**
- Foto hover: `opacity: 0.85, scale(1.02)`, 400ms ease
- Hero foto: clip-path reveal `polygon(0 0, 100% 0, 100% 100%, 0 100%)` → `polygon(0 0, 100% 0, 100% 0, 0 0)` (horizontal wipe)
- Numbered photo labels: fade-in stagger 80ms per item
- Foto cluster: nekāda animācija — statisks, akcentēts ar izmēru kontrastu

**UI Characteristics:**
- Nav: logo teksts (lowercase, bold) · vienkāršas teksta saites · bez border/bg
- Pogas: teksta saite ar apakšējā svītra + "→" (nav solid poga)
- Footer: melns bg + zīmola vārds 25vw+ teksts izejas rindā (pēdējais elements)
- Section separators: mazie "CHERISH YOUR SPECIAL DAY WITH" atkārtotie caption teksti (dekoratīvi)

**Notes:** Izmanto kopā ar `photographic_storyteller.md` vai `editorial_story.md` layout. Nav-nav cita akcenta krāsa — viss fokuss uz fotogrāfiju.

---

## Variant 2: Dark Cinematic

**Tone:** dark · cinematic · night · concert photography
**Colors:**
- Background: #0F0F0D
- Text:        #F0EEE8
- Footer:      #000
- Muted:       rgba(240,238,232,0.4)
- Akcents:     NAV

**Typography izmaiņas:** tāda pati kombinācija, bet uz tumša fona — serif italic iegūst gaismas sajūtu
**Motion paplašinājums:** kinetic_typography.md + text mask efekts

**Notes:** Izmanto kad projekts ir tumšs lifestyle brands (moto clubs, tattoo studijas, underground mūzika).
