# Bento Grid Layout — Asimetriskais servisu režģis

Pārveido lineāru sarakstu uz modernu asimetrisku CSS Grid. Uzreiz nojauks "šablona" sajūtu — katrs bloks ir vizuāli dominēts pēc satura svarīguma. Piemērojams: pakalpojumu sarakstiem, procesu posmiem, feature kartītēm.

**Kad izmantot:** Tech/AI platformas, SaaS, premium servisu lapas kur grib parādīt struktūru kā arhitektūras diagrammu, nevis sarakstu.

---

## BG1: 6-kolonnu Bento (Procesu posmi)

**Asimetrija:** Posms 1 dominē (4/6), validācija aptver visu platumu.

```
┌──────────────────────────────┬───────────────┐
│  Posms 1 (4 kol.)            │ Posms 2 (2kol)│
│  Lielāks — galvenais fokuss  │               │
├─────────────────┬────────────┴───────────────┤
│  Posms 3 (3kol) │  Posms 4 (3 kol.)          │
├─────────────────┴────────────────────────────┤
│  Posms 5 (6 kol.) — centrālais tilts         │
├──────────────────────────────────────────────┤
│  Validācija (6 kol.) — melns, scale(1.02)    │
└──────────────────────────────────────────────┘
```

### HTML struktūra

```html
<div class="process-grid">
  <div class="posms-card posms-1">
    <span class="posms-tag">Posms 1</span>
    <div class="posms-name">Analīze un stratēģija</div>
    <div class="posms-desc">Mērķauditorija, pozicionēšana, USP, konversijas virziens</div>
    <span class="posms-role">Stratēģija</span>
  </div>
  <div class="posms-card posms-2">
    <span class="posms-tag">Posms 2</span>
    <div class="posms-name">Struktūra un arhitektūra</div>
    <div class="posms-desc">Lapas struktūra, navigācija, informācijas hierarhija, funnel</div>
    <span class="posms-role">UX</span>
  </div>
  <div class="posms-card posms-3">
    <span class="posms-tag">Posms 3</span>
    <div class="posms-name">Saturs un teksti</div>
    <div class="posms-desc">Virsraksti, apraksti, aicinājumi uz darbību</div>
    <span class="posms-role">Copywriting</span>
  </div>
  <div class="posms-card posms-4">
    <span class="posms-tag">Posms 4</span>
    <div class="posms-name">Tehnoloģija un SEO</div>
    <div class="posms-desc">Platforma, Schema.org, ātrums, hostings</div>
    <span class="posms-role">Tech</span>
  </div>
  <div class="posms-card posms-5">
    <span class="posms-tag">Posms 5</span>
    <div class="posms-name">Dizains</div>
    <div class="posms-desc">Krāsu sistēma, tipogrāfija, layout, vizuālā hierarhija</div>
    <span class="posms-role">UI Design</span>
  </div>
  <div class="posms-card validation-block">
    <span class="posms-tag">/CHECK</span>
    <div class="posms-name">Kvalitātes validācija</div>
    <div class="posms-desc">7 dimensijas, min. 8/10 — ja mazāk, posms tiek atkārtots</div>
    <span class="posms-role">/FINAL</span>
  </div>
</div>
```

### CSS

```css
/* Fonti — Tech kombinācija */
/* Google Fonts: Space Grotesk (headings) + JetBrains Mono (tags) */

/* Grid konteiners */
.process-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1.5rem;
  padding: 2rem 0;
  position: relative;
}

/* Smalka shēmas punktu tekstūra fonā */
.process-grid::before {
  content: '';
  position: absolute;
  inset: -8px;
  background-image: radial-gradient(circle, rgba(0,0,0,0.055) 1px, transparent 1px);
  background-size: 22px 22px;
  pointer-events: none;
  z-index: 0;
}

/* Kolonnu sadalījums — asimetrija */
.posms-1 { grid-column: span 4; }
.posms-2 { grid-column: span 2; }
.posms-3 { grid-column: span 3; }
.posms-4 { grid-column: span 3; }
.posms-5 { grid-column: span 6; }
.validation-block { grid-column: span 6; }

/* Bāzes kartītes stils — glassmorphism */
.posms-card {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 0.5px solid rgba(0, 0, 0, 0.07);
  border-radius: 18px;
  padding: 32px 28px;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 4px 20px rgba(0,0,0,.05);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
              box-shadow 0.4s ease;
}

.posms-card:hover {
  transform: translateY(-6px) perspective(800px) rotateX(2deg);
  box-shadow: 0 14px 44px rgba(0,0,0,.10);
}

/* Tags — mono font, pelēks */
.posms-tag {
  font-family: 'JetBrains Mono', 'Courier New', monospace;
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-4, #AEAEB2);
  margin-bottom: 2px;
}

/* Nosaukums — Space Grotesk */
.posms-name {
  font-family: 'Space Grotesk', -apple-system, sans-serif;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--text, #1D1D1F);
  line-height: 1.2;
}

/* Lielāka un platā karte — lielāks fonts */
.posms-1 .posms-name { font-size: 23px; }
.posms-5 .posms-name { font-size: 22px; }

/* Apraksts */
.posms-desc {
  font-size: 13.5px;
  color: var(--text-3, #6E6E73);
  line-height: 1.6;
  flex: 1;
}
.posms-1 .posms-desc { font-size: 15px; }

/* Loma badge */
.posms-role {
  display: inline-flex;
  align-self: flex-start;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-5, #C7C7CC);
  background: var(--bg, #F5F5F7);
  border-radius: 100px;
  padding: 5px 12px;
  margin-top: 4px;
}

/* Validācijas bloks — Seal of Quality */
.validation-block {
  background: #1D1D1F;
  border: none;
  transform: scale(1.02);
  transform-origin: center;
  box-shadow: 0 20px 48px rgba(0,0,0,0.20);
  flex-direction: row;
  align-items: center;
  gap: 24px;
  padding: 36px 40px;
  border-radius: 20px;
  flex-wrap: wrap;
}
.validation-block:hover {
  transform: scale(1.02) translateY(-4px);
  box-shadow: 0 28px 56px rgba(0,0,0,0.26);
}
.validation-block .posms-tag  { color: rgba(255,255,255,0.30); }
.validation-block .posms-name { color: #fff; flex: 1; min-width: 160px; }
.validation-block .posms-desc { color: rgba(255,255,255,0.48); flex: 2; min-width: 200px; }
.validation-block .posms-role {
  background: rgba(255,255,255,0.08);
  color: rgba(255,255,255,0.28);
}

/* Responsive */
@media (max-width: 768px) {
  .process-grid { grid-template-columns: 1fr 1fr; gap: 1rem; }
  .posms-1, .posms-5, .validation-block { grid-column: span 2; }
  .posms-2, .posms-3, .posms-4 { grid-column: span 1; }
  .validation-block { flex-direction: column; transform: none; }
  .validation-block:hover { transform: translateY(-4px); }
}
@media (max-width: 480px) {
  .process-grid { grid-template-columns: 1fr; }
  .posms-1, .posms-2, .posms-3, .posms-4, .posms-5, .validation-block {
    grid-column: span 1;
  }
}
```

---

## SLOTS

Bento Grid nav pilnas lapas layout — tas ir **sekcijas komponents** (narrative/features slots).
Izmantot kā S[N] → F5 (bento) citā layout, nevis kā atsevišķu lapas struktūru.

| Kad izmantot slotā | Tips | Piezīme |
|--------------------|------|---------|
| saas_standard S3/S4 | `narrative` | F5 (bento) vietā F1 |
| product_showcase S5 | `features` | F5 (bento) asimetriskais variants |
| conversion_landing S6 | `features` | tikai ja nav svarīga vertikāla skenēšana |

**Ja izmanto kā galveno satura sekciju** — minimālā lapas struktūra ap bento:
```
S1 → hero        [H1/H2/H5]
S2 → bento_block [F5]
S3 → proof       [T1/ST1]
S4 → conversion  [C1/C3]
```

---

## Izmantošanas noteikumi

| Stils | Atļauts | Aizliegts |
|-------|---------|-----------|
| TECH_DARK | ✓ (dark kartītes) | — |
| PREMIUM | ✓ | — |
| CONVERSION | ✓ | Neizmantot tilt efektu — novērš klikšķus |
| CORPORATE | ✓ | — |
| LUXURY | ✗ | Bento = tech, nevis luxury |
| ORGANIC | ✗ | Asimetrija neder organiskajam stilam |
| SWISS_GRID | ✗ | Swiss izmanto savu grid sistēmu |

**Fonti:** `Space Grotesk` virsrakstiem + `JetBrains Mono` tagiem. Google Fonts URL:
```
https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap
```

**Prasības:** CSS Grid support (Chrome 57+, Firefox 52+, Safari 10.1+). `backdrop-filter` nestrādā IE.
