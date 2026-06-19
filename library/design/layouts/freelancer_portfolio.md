# Layout: Freelancer Portfolio

**Apraksts:** Pilna personīgā portfolio struktūra — freelancerim, UI/UX dizainerim, izstrādātājam. Availability badge, projektu grid, personīgais stāsts, process, atsauksmes.
**Stils:** minimal_saas.md V1 (clean, subtle shadows, 8-12px radius)
**Izmantot kad:** personal portfolio · freelance dizaineris · consultant · creative professional
**Source:** Minimalist portfolio screenshot 2024

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU un slotu tipus — ne vizuālo stilu.

---

## Lapas struktūra

```
S1  →  hero          ← Profils + availability badge + social links
S2  →  portfolio     ← Projektu grid ar screenshot preview
S3  →  benefits      ← Priekšrocības + pakalpojumu kartes
S4  →  offer         ← Speciālais piedāvājums / CTA
S5  →  process       ← Darba procesu soļi
S6  →  journey       ← Karjeras timeline
S7  →  testimonials  ← Atsauksmes no klientiem
S8  →  conversion    ← Vienkāršs final CTA
```

---

## SLOTS tabula

| Slots | Tips | Pattern ieteikums | Piezīme |
|-------|------|-------------------|---------|
| S1 | `hero` | HI-8 | Profila hero ar availability badge |
| S2 | `portfolio` | CS1 · CS2 | Projektu grid ar tags + year |
| S3 | `feature` | F2 · F3 | Left: priekšrocības; Right: service kartes |
| S4 | `conversion` | C4 · C2 | Vienkāršs CTA ar pakalpojumu sarakstu |
| S5 | `process` | SR1 · SR2 | Ikonu process soļi 2-rindu grid |
| S6 | `narrative` | SR6 | Vertikāla karjeras timeline ar dotiem |
| S7 | `testimonial` | T6 · T1 | Avatar kartīšu grid |
| S8 | `conversion` | C3 · C5 | Final CTA — viena rinda |

---

## Sekciju apraksti

### S1 — Hero: Profils ar Availability Badge
Kreisajā: avatar (circular, 56px), vārds/title, virsraksts, sociālie tīkli, CTA.
Labajā (vai augšā labajā): "Available for new Project" badge ar datumu.
Svarīgi: vizuāli personisks, ne korporatīvs — cilvēks kā zīmols.
→ Skatīt: `hero_implementations.md#HI-8`

### S2 — Portfolio Grid
"Explore a curated selection of my recent projects"
2-kolonu grid (desktop), projektu kartes ar:
- Screenshot preview (16:10 vai 16:9)
- Projekta nosaukums + tags (pills: "Web Design", "Responsive")
- Gads (labajā apakšā, muted)
Nav: KPI skaitļi — tikai vizuāls + kategorija.

### S3 — Priekšrocības + Pakalpojumi
Divdaļīga sekcija:
- Kreisajā: numurēts saraksts ar priekšrocībām (Tailored Solutions, Collaborative Approach, Proven Results)
- Labajā: 2-3 pakalpojumu kartes ar ikonu + nosaukumu + aprakstu

### S4 — Speciālais piedāvājums
Centrēts virsraksts + CTA poga + 3-kolonu pakalpojumu saraksts.
Izmantot kā mid-page hook (ne final CTA).

### S5 — Darba Process
"A series of processes to achieve maximum results"
2-rindu icon grid: 3+2 vai 3+3 soļi ar ikonu, nosaukumu, aprakstu.
Soļi: Discovery → Research → Solution → Design → Delivery

### S6 — Karjeras Journey (Vertikālā)
"My journey in the world of [field]"
Vertikāla timeline ar punktiem kreisajā, katra ieraksta bloks labajā:
- Datumu diapazons (2015-2021 u.tml.)
- Amats + Uzņēmums
- Īss apraksts

### S7 — Atsauksmes
"Industry leaders choose to work with me"
3-kolonu grid ar avatar kartītēm:
- Circular avatar foto
- Vārds + amats + uzņēmums
- Atsauksmes teksts
→ Skatīt: `testimonial_patterns.md#T6`

### S8 — Final CTA
"Tell us what your idea is, and let's do it."
Viena centrēta rinda + viens pogas elements. Nav papildu teksta.

---

## Entropijas noteikumi šim layout

- S2 → portfolio grid vienmēr ar screenshot foto (ne tikai teksts)
- S3 → JAvienmēr dalīt: priekšrocības KREISAJĀ, pakalpojumi LABAJĀ (ne otrādi)
- S5 → process soļu skaits: 4-6 (3+2 vai 3+3 rindas)
- S6 → datumi obligāti; nosaukums + uzņēmums obligāti; apraksts opcija
- S7 → minimum 4 atsauksmes; avatar obligāts (no avatar → T1 vai T2 vietā)

---

## CSS Skeleton

```css
/* Freelancer Portfolio — layout variables */
:root {
  --fp-max-width:   860px;
  --fp-padding:     clamp(24px, 5vw, 48px);
  --fp-card-radius: 10px;
  --fp-shadow:      0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
  --fp-gap:         24px;
}

.fp-container {
  max-width: var(--fp-max-width);
  margin: 0 auto;
  padding: 0 var(--fp-padding);
}

/* Portfolio grid */
.fp-portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--fp-gap);
}

/* Process grid 2-row */
.fp-process-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--fp-gap);
}
.fp-process-grid .fp-process-row-2 {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--fp-gap);
}

/* Career timeline */
.fp-timeline {
  display: flex;
  flex-direction: column;
  gap: 0;
  max-width: 600px;
  margin: 0 auto;
}
.fp-timeline-item {
  display: grid;
  grid-template-columns: 120px 1px 1fr;
  gap: 0 24px;
  padding-bottom: 32px;
}
.fp-timeline-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--color-text);
  margin-top: 6px;
  justify-self: center;
}
.fp-timeline-line {
  width: 1px;
  background: var(--color-border);
  margin: 14px 0;
}

@media (max-width: 640px) {
  .fp-portfolio-grid { grid-template-columns: 1fr; }
  .fp-process-grid   { grid-template-columns: repeat(2, 1fr); }
}
```
