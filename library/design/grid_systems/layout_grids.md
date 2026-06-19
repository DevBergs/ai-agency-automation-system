# Grid Systems — Layout pamati

**Source:** @thedesigntrip · screenshot 2026-03-16
**Princips:** Grid nav ierobežojums — grid ir brīvība. Struktūra radī skaidrību, hierarhiju un vizuālo plūsmu.

---

## 6 Grid tipi — kad izmantot

---

### 01 Radial Grid

**Kas:** Dizains centrējas ap fokusa punktu — radiālas līnijas no centra.
**Efekts:** Balanse, uzsvars, dabisks vizuālais flow uz centru.
**Kad izmantot:**
- Posters, event lapas, kreativitātes nozares
- Hero sekcija ar centrālu produktu vai simbolu
- Kad gribi skatienus virzīt uz vienu konkrētu vietu

```css
/* Radial layout — CSS grid ar centru */
.radial-hero {
  display: grid;
  place-items: center;
  position: relative;
}
.radial-hero::before {
  content: '';
  position: absolute;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,0,0,.05) 0%, transparent 70%);
}
```

---

### 02 Modular Grid

**Kas:** Vienādas šūnas (rows × columns) — elastīgs bet konsekventss.
**Efekts:** Consistency ar kreativitātes brīvību. Var breakout no grid apzināti.
**Kad izmantot:**
- SaaS produkti, bento layouts, portfoliji
- Kad ir daudz satura ar dažādiem izmēriem
- E-komercija, katalogi, dashboard

```css
/* Modular grid — bento style */
.modular-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(auto, minmax(80px, auto));
  gap: 16px;
}
/* Lieli elementi span vairākas kolonnas */
.card--featured { grid-column: span 8; grid-row: span 2; }
.card--small    { grid-column: span 4; }
```

---

### 03 Column Grid

**Kas:** Klasiskais n-kolonnu grid (12 vai 16 kol.) — web standarts.
**Efekts:** Lasāmība, struktūra, hierarhija.
**Kad izmantot:**
- Gandrīz visi projekti kā pamats
- Blog, editorial, dokumentācija, corporate
- Kad svarīgākais ir teksta lasāmība

```css
/* 12-kolonnu column grid */
.container {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(16px, 2vw, 24px);
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(16px, 5vw, 80px);
}
/* Izmantošana */
.col-6  { grid-column: span 6; }
.col-4  { grid-column: span 4; }
.col-3  { grid-column: span 3; }
```

---

### 04 Hierarchical Grid

**Kas:** Grid kas vizuāli vada lietotāju caur dizainu — lieli elementi → mazi.
**Efekts:** Skaidrs vizuālais flow. Acs pats "zina" kur skatīties tālāk.
**Kad izmantot:**
- Landing pages ar konversijas mērķi
- Stāstījuma lapas (par uzņēmumu, manifests)
- Kad svarīgi vadīt apmeklētāju konkrētā secībā

```css
/* Hierarchical — primārais dominē, sekundārais seko */
.hierarchy-layout {
  display: grid;
  grid-template-areas:
    "hero   hero   hero"
    "main   main   aside"
    "feat1  feat2  feat3";
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
}
/* Izmēru proporcijas hierarhijai */
.hero   { font-size: clamp(3rem, 8vw, 7rem); }
.main   { font-size: clamp(1.5rem, 3vw, 2.5rem); }
.aside  { font-size: clamp(1rem, 2vw, 1.25rem); }
```

---

### 05 Baseline Grid

**Kas:** Horizontāls ritms — visi elementi snaps pie kopējas baseline vērtības.
**Efekts:** Tipogrāfiska harmonija, lasāmība, vizuālā balanse.
**Kad izmantot:**
- Jebkurš projekts kur tipogrāfija ir galvenā (editorial, blog, docs)
- Multiplu teksta bloku lapas
- Kad gribi "sakārtotu" izjūtu

```css
/* Baseline grid — viss dala kopējo ritmu */
:root {
  --baseline: 8px;  /* vai 4px grid */
}
/* Visi izmēri ir baseline reizinātāji */
p            { line-height: calc(var(--baseline) * 3); /* 24px */ }
h3           { line-height: calc(var(--baseline) * 4); /* 32px */ margin-bottom: calc(var(--baseline) * 2); }
h2           { line-height: calc(var(--baseline) * 5); /* 40px */ margin-bottom: calc(var(--baseline) * 3); }
.section-gap { padding-block: calc(var(--baseline) * 12); /* 96px */ }
```

---

### 06 Axial Grid

**Kas:** Dizains organizēts ap vienu asi (horizontālu vai vertikālu) — asimetrisks bet harmonisks.
**Efekts:** Radoša kārtība. Strukturēts bet ne sterils.
**Kad izmantot:**
- Posters, kultūras iestādes, teātri, māksla
- Kad gribi "dizainera" izjūtu, ne "template" izjūtu
- Portfoliji, agentūras, kreatīvie zīmoli

```css
/* Axial — viss izlīdzināts uz vienu asi bet asimetriski */
.axial-layout {
  display: grid;
  grid-template-columns: 2fr 5fr;  /* nevienlīdzīgs dalījums */
  gap: 0;
}
.axial-label {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-size: clamp(0.7rem, 1vw, 0.85rem);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
```

---

## Kuru Grid izmantot — lēmumu matrica

```
Projekta tips              → Ieteicamais grid
─────────────────────────────────────────────
SaaS / App landing         → Column (12) + Modular (bento sekcijām)
E-komercija / katalogs     → Modular
Editorial / blog           → Column + Baseline
Portfolio / agentūra       → Hierarchical vai Axial
Event / poster / kultūra   → Radial vai Axial
Corporate / institūcija    → Column vai Hierarchical
Konversijas landing        → Hierarchical (vadīt uz CTA)
Personal brand             → Axial vai Modular
```

---

## Grid + tipogrāfija — 3 noteikumi

1. **Teksts snaps pie grid** — teksta bloku platumi ir grid kolonu reizinātāji, ne brīvi
2. **Baseline × line-height** — heading line-height ir grid soļa reizinātājs
3. **Breakout apzināts** — elements ārpus grid ir lēmums, ne nejauša kļūda

---

## Interesanti fakti par grid projektos

- **60-30-10 telpas sadalījums:** 60% primārais saturs, 30% sekundārais, 10% akcents/whitespace
- **Odd number rule:** 3, 5 vai 7 kolonnu layouts jūtas naturālāk nekā pāra skaitļi (izņemot 2 kolonu split)
- **Gutters > columns:** Atstarpe starp kolonnām komunicē hierarhiju tikpat spēcīgi kā pats saturs
- **Baseline nosaka ritmu:** Ja visi teksta elementi atrodas uz viena baseline grid, lapa jūtas "salasāma" bez domāšanas
- **Column grid + 1 breakout element:** Visbiezākais klusuma lauzējs — viss pēc grid, 1 lieta ārā = maksimāls efekts
- **Swiss designers discovery:** 12-kolonnu grid nav māksla — tas ir matemātika (12 dalās ar 2, 3, 4, 6 — elastīgākais)
