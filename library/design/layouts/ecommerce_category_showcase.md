# Layout: Ecommerce Category Showcase

**Apraksts:** Produktu kategorijas lapa e-komercijā. Hero iepazīstina kategoriju, editorial split sekcijas izceļ featured produktus, promo sekcija reklamē ekosistēmu (app/accessories), browse grid ļauj pārlūkot.
**Stilu saderība:** premium_sport · dark_tech · narrative_cinematic
**Izmantošana:** Produktu kategorijas · E-bike/velosipēdi · Sporta aprīkojums · Fashion kolekcijas · Auto modeļi
**Source:** cannondale.com/en-eu/bikes/electric

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (mega-menu ar kategorijām + filtru rīki)
2.  CATEGORY HERO (fullbleed foto + kategorijas nosaukums + tagline)
3.  FEATURED PRODUCT EDITORIAL (dual-tone split × 1–3 produkti)
4.  ECOSYSTEM PROMO (dark fullbleed — app, accessory, sub-brand)
5.  BROWSE CATEGORIES (horizontal scroll foto kartīšu grid)
6.  CONTENT/SEO (optional: "Ko zināt pirms pirkuma" — educational teksts)
7.  FOOTER
```

---

## SLOTS

| Slots | Tips | Ieteiktie pattern kodi |
|-------|------|----------------------|
| S1 | `nav` | navigation_patterns/mega_menu.md |
| S2 | `category_hero` | H3 (fullbleed photo + overlay text) |
| S3 | `editorial_products` | F7 × N (dual-tone contrast split, viens produkts/split) |
| S4 | `ecosystem_promo` | H3-style sekcija (dark fullbleed, centered content) |
| S5 | `browse_grid` | F4 (horizontal scroll) ar foto kategoriju kartīšām |
| S6 | `seo_content` | teksts + saites (optional, SEO) |

---

## Sekciju detaļas

### S2: CATEGORY HERO
- Fullbleed foto ar tumšu pārklājumu (overlay opacity: 0.35–0.5)
- Kategorijas nosaukums liels, centrēts, balts
- Tagline vai īss apraksts (1 rinda)
- Scroll indicator apakšā
- min-height: 70–100vh

### S3: FEATURED PRODUCT EDITORIAL
- Atkārtojams slots — 1 F7 sekcija uz katru featured produktu
- Variē orientāciju: pirmais `--light-left`, otrais `--dark-left` (vai consistent)
- Katram: produkta nosaukums (H2) + 1–2 teikumi + "See the [Product]" CTA
- min-height: 60vh uz sekciju

### S4: ECOSYSTEM PROMO
- Pilnekrāna tumša sekcija (fons vai video/foto)
- Centrēts saturs: app screenshot/mockup + nosaukums + CTA
- Mērķis: cross-sell (app, accessories, sub-brand)
- min-height: 50–70vh

### S5: BROWSE CATEGORIES
- Section heading ("Explore [Category]")
- Horizontal scroll kartīšu rinda
- Katra kartīte: kvadrāts/portrets foto + kategorijas label apakšā
- 5–8 kategorijas visbiežāk
- Card hover: foto scale(1.04) + label opacity 1

### S6: SEO CONTENT (optional)
- Parasta teksta kolonna — max-width: 760px, centrēta
- H2 + paragraphs + saites uz sub-kategorijām
- Nav vizuāla elementa — tīrs teksts + saites

---

## Produkta fokusa noteikumi

1. Hero foto OBLIGĀTI — kategorija bez hero nav kategorija, ir saraksts
2. Editorial splits S3 — maksimums 3 produkti (vairāk = scrolling fatigue)
3. Ecosystem promo S4 — viens cross-sell mērķis, ne vairāk
4. Browse grid S5 — kategoriju shortcuts, ne produktu saraksts (produkti ir S3 vai sub-lapās)
5. SEO saturs S6 — slēpts zem fold, lai netraucētu konversiju

---

## Mobilā adaptācija

- S2 Hero: pilnekrāna foto, teksts centrēts, mazāks fonts
- S3 Editorial: stacked (foto augšā, teksts apakšā), pilna platuma
- S4 Promo: stacked, foto samazināts
- S5 Browse: horizontal scroll saglabājas — pirksts scrollo pa labi
- S6 SEO: single column, lielāks line-height

---

## Saistītie faili

- `section_patterns/feature_sections.md` → F7 (Dual-Tone Contrast Split)
- `section_patterns/hero_patterns.md` → H3 (Fullbleed Photo Hero)
- `navigation_patterns/mega_menu.md` → mega-menu ar kategorijām
- `styles/premium_sport.md` → ieteiktais stils šim layout
