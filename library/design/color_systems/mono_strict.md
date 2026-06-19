# Color System: Mono Strict

**Apraksts:** Absolūti monohromātiska sistēma — melns, balts, pelēkie toņi. Nulle krāsu akcentu. Fotogrāfija B&W. Elegance caur atteikšanos no krāsas.
**Izmantot ar:** luxury_editorial.md V4 (Mono Fashion Photo) · narrative_cinematic.md
**Source:** JUUN.J About page 2024 · Rick Owens · Celine

---

## Sistēmas loģika

```
BĀZE:  #FFFFFF (fons) + #000000 (teksts) + #888888 (muted) + #E0E0E0 (border)
FOTO:  filter: grayscale(1) vai sākotnēji B&W
AKCENTS: NAV — šajā sistēmā krāsu akcenti ir AIZLIEGTI
```

Šī sistēma ir paredzēta zīmoliem, kur fotogrāfija IR galvenais vizuālais elements.
Jebkurš krāsas akcents nogalinās efektu.

---

## CSS Variables

```css
:root {
  /* ── Pamattoņi ── */
  --color-bg:       #FFFFFF;
  --color-text:     #000000;
  --color-muted:    #888888;
  --color-border:   #E0E0E0;

  /* ── Virsmas ── */
  --color-surface:  #F5F5F5;   /* ļoti gaiša pelēkā — izmantot reti */
  --color-inverse:  #000000;   /* inversā sekcija — melns fons */
  --color-on-inverse: #FFFFFF; /* teksts uz melna fona */

  /* ── Tipogrāfija ── */
  --color-heading:  #000000;
  --color-body:     #1A1A1A;
  --color-caption:  #888888;

  /* ── Bez akcenta ── */
  /* --color-accent: NAV */
}
```

---

## Foto apstrāde

```css
/* Obligāts visiem attēliem šajā sistēmā */
.mono-photo {
  filter: grayscale(1);
  transition: filter 600ms ease;
}
/* Hover: nedaudz spilgtāk, bet nekad krāsots */
.mono-photo:hover {
  filter: grayscale(0.85) brightness(1.05);
}

/* Mix-blend-mode — teksts pāri B&W foto uz balta fona */
.mono-photo--blended {
  filter: grayscale(1);
  mix-blend-mode: multiply;
}
```

---

## Inversā sekcija (melnā)

Vienīgā atļautā "krāsa" ir inverts — melns fons ar baltu tekstu. Izmantot reti — 1 sekcija lapā.

```css
.section--inverse {
  background: #000000;
  color: #FFFFFF;
}
.section--inverse .mono-photo {
  filter: grayscale(1) invert(0); /* foto paliek B&W, nav invertēts */
}
.section--inverse a,
.section--inverse button {
  color: #FFFFFF;
  border-color: rgba(255,255,255,0.3);
}
```

---

## Tipogrāfija šajā sistēmā

```css
/* Display — kondensēts grotesks */
.mono-display {
  font-family: 'Barlow Condensed', 'Bebas Neue', 'Arial Black', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  color: var(--color-text);
  letter-spacing: -0.01em;
}

/* UI teksts — plāns grotesks */
.mono-ui {
  font-family: 'Helvetica Neue', 'Arial', sans-serif;
  font-weight: 300;
  letter-spacing: 0.05em;
  color: var(--color-body);
}

/* Captions un labels */
.mono-label {
  font-family: 'Helvetica Neue', 'Arial', sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-caption);
}
```

---

## Kas IR atļauts

```
✓ #000000 — melns teksts
✓ #FFFFFF — balts fons
✓ #888888 — pelēkais muted teksts
✓ #E0E0E0 — gaišas līnijas/border
✓ #F5F5F5 — ļoti gaiša fona variācija
✓ B&W fotografija (grayscale)
✓ Inversā sekcija (#000 fons)
```

## Kas NAV atļauts

```
✗ Jebkurš krāsains akcents (zils, zaļš, dzintars, rozā u.c.)
✗ Krāsainas pogas
✗ Krāsains teksts
✗ Gradient accents
✗ Krāsaina fotogrāfija
✗ Ēnas ar krāsainu toni (tikai rgba(0,0,0,X))
```

---

## Lietošanas noteikumi

- **Tikai šiem stiliem:** luxury_editorial.md V4 · narrative_cinematic.md (tumšā variants)
- **Fotogrāfijas:** B&W filtrs ir OBLIGĀTS — `filter: grayscale(1)` vai avotā B&W
- **Pogas:** tikai `border: 1px solid #000` + teksts, vai pilnīgi melnas pogas (#000 + #fff teksts)
- **Hover:**  `opacity: 0.7` vai teksta underline — nekādas krāsu izmaiņas hover
- **Ja klientam ir brand krāsa:** šo sistēmu NEIZMANTOT — pāriet uz mono_gradient_shift.md
