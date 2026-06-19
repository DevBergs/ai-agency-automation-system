# Color System: Minimal Punchy

**Apraksts:** Ultra-vienkāršs — tikai 3 krāsas: ivory/cream fons, melns teksts, viens neon akcents. Maksimālais kontrasts ar minimāliem līdzekļiem. Spēcīgs, direkts, nav diluted.
**Izmantot ar:** brutafresh.md · neo_brutalist.md
**Source:** 2026 Brutalist Fresh trend

---

## Bāzes sistēma

```css
:root {
  --color-bg:     #FDFAF4;  /* ivory — ne balts, bet gandrīz */
  --color-text:   #000000;  /* pilns melns — nav #1C1C1C */
  --color-accent: #FF6E00;  /* neon-orange — vienīgais akcents */
  --color-muted:  #A3A3A3;  /* tikai sekundārajam tekstam */
  --color-border: #000000;  /* robežas arī melnas */
}
```

---

## Lietošanas loģika

```
Fons:    #FDFAF4  — lapa, kartītes, nav sekciju variāciju
Teksts:  #000000  — H1, H2, body, labels. Nav --color-muted izņemot meta tekstu
Akcents: #FF6E00  — CTA poga, hover stāvokļi, badge. MAX 2–3 elementi lapā
Borderi: #000000  — biezas 2px līnijas — NE pelēkas
```

---

## Akcenta lietošanas ierobežojumi

```
✓ Primārā CTA poga — background: #FF6E00
✓ Hover stāvoklis uz kartītēm — box-shadow / translate efekts
✓ Active nav link vai svarīgs badge
✗ NEKAD section background kā primārais fons
✗ NEKAD H1/H2 teksts (tikai izņēmums: 1 atslēgvārds maximum)
✗ NEKAD 2 lietas vienlaicīgi vienā ekrānā
```

---

## Varianti

**Variant A: Orange (pamata — Brutafresh)**
```css
--color-accent: #FF6E00;
```

**Variant B: Electric Yellow (klasiskais brutalism)**
```css
--color-bg:     #FFFFFF;
--color-accent: #FFD000;
```

**Variant C: Electric Blue (tech brutalism)**
```css
--color-bg:     #F8F8F8;
--color-accent: #0050FF;
```

**Variant D: Swiss Print Coral (editorial/education)**
```css
--color-bg:     #F5F2ED;  /* silts off-white — ne pilnīgi balts */
--color-text:   #1A1A1A;  /* ne pilns melns — nedaudz mīkstāks */
--color-accent: #E8453C;  /* coral-red — Swiss print sajūta */
--color-muted:  #8A8A8A;
--color-border: #1A1A1A;
```
*Izmantot ar:* SWISS_GRID · editorial · dizaina izglītības/portfolio projekti
*Source:* @thedesigntrip Grid Systems screenshot 2026-03-16

---

## Tipiska CTA poga

```css
.btn--punchy {
  background: var(--color-accent);
  color: #000000;
  border: 2px solid #000000;
  border-radius: 0;
  padding: 0.875rem 2.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  cursor: pointer;
}
.btn--punchy:hover {
  transform: translate(-3px, -3px);
  box-shadow: 3px 3px 0 #000000;
  transition: transform 150ms, box-shadow 150ms;
}
```
