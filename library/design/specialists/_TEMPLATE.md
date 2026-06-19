# SPECIALIST TEMPLATE — Dizaina Speciālista Definīcija

Izmanto šo shēmu, lai definētu jaunu speciālistu.
Kad lietotājs iesniedz stila aprakstu → Claude pārvērš to šajā formātā un saglabā
`library/design/specialists/[NOSAUKUMS].md`, tad pievieno atlases loģiku `VARS.md`.

---

## SPECIALIST: [NOSAUKUMS]

**Persona:** [loma / uzņēmums / pieredze]
**Atsauces:** [brand1 · brand2 · brand3 · brand4]
**Kad izmanto:** [nozare, price_point, auditorija, projekta tips]

---

### CSS Tokens

> Neitrālās krāsas = fiksētas šim speciālistam.
> `--color-accent` = speciālista default; OVERRIDE ar `blueprint.DESIGN_DIRECTION.brand_color` ja norādīts.

```css
:root {
  /* ── Krāsas ─────────────────────────────────── */
  --color-bg:        #hex;   /* galvenais fons */
  --color-surface:   #hex;   /* kartes, paneļi, formas */
  --color-text:      #hex;   /* primārais teksts */
  --color-muted:     #hex;   /* sekundārs teksts, captions */
  --color-accent:    #hex;   /* CTA, saites, highlights — override iespējams */
  --color-accent-hover: #hex;
  --color-border:    #hex;   /* līnijas, ietvari */

  /* ── Tipogrāfija ─────────────────────────────── */
  --font-heading:    'Font Name', fallback-stack;
  --font-body:       'Font Name', fallback-stack;
  --font-accent:     'Font Name', fallback-stack; /* mono/script/display vai = font-body */

  --weight-heading:  700;    /* vai 600/800 */
  --weight-body:     400;
  --tracking-heading: -0.02em;
  --tracking-body:   0em;
  --lh-heading:      1.15;
  --lh-body:         1.6;

  /* ── Izmēri ──────────────────────────────────── */
  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  16px;
  --shadow:     none; /* vai CSS box-shadow vērtība */

  /* ── Motion ──────────────────────────────────── */
  --ease:         cubic-bezier(0.25, 0.1, 0.25, 1);
  --duration:     250ms;
  --duration-slow: 500ms;

  /* ── Layout ──────────────────────────────────── */
  --container:   1200px;   /* max-width */
  --section-gap: 96px;     /* sekciju atstatums */
}
```

---

### Google Fonts

```html
<!-- Ielādēt <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=[Font]:wght@[weights]&display=swap" rel="stylesheet">
```
*Vai: system fonts only — neielādēt nevienu external font.*

---

### Layout Principi

1. [Konkrēts noteikums par hero layout]
2. [Konkrēts noteikums par sekciju struktūru]
3. [Konkrēts noteikums par tipgrāfijas izmantošanu]
4. [Konkrēts noteikums par attēliem/vizuāliem]
5. [Konkrēts noteikums par whitespace/density]

---

### Aizliegumi (šim speciālistam)

- Nav [specifisks elements vai stils]
- Nav [specifisks elements vai stils]
- Nav [specifisks elements vai stils]
- Nav [specifisks elements vai stils]

---

### Hero Pattern

```
[Teksts vai ASCII shēma kas apraksta hero kompozīciju]
Piemērs:
  Left: H1 (large) + tagline + CTA button
  Right: product screenshot / visual
```

---

### Nav Pattern

```
[Nav bar stils: transparent/solid, sticky/static, items, CTA pozīcija]
```

---

### Footer Pattern

```
[Footer stils: minimāls/pilns, kolonnas, krāsa, saturs]
```

---

### Motion Filozofija

[1-3 teikumi par animācijām: ātrums, stils, kad izmantot/neizvantot]

---

*Fails saglabāts: `library/design/specialists/[NOSAUKUMS].md`*
*Atlases loģika pievienota: `VARS.md` → Design Specialist Auto-Atlase*
