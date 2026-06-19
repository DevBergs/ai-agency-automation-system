# Layout: Editorial Story

**Apraksts:** Redakcijas/luksusa lapas struktūra. Vizuāls un stāsts ir galvenais — konversija notiek pakāpeniski.
**Stilu saderība:** jebkurš stils — šis ir STRUKTŪRA, ne stils
**Izmantošana:** Luksuss, hospitality, lifestyle, agency, portfolio lapas

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (minimal, caurredzams pār hero)
2.  HERO (pilnekrāna foto vai lielā tipogrāfija)
3.  INTRO STATEMENT (īss, spēcīgs — zīmola filozofija)
4.  FEATURE SHOWCASE (vizuāli bagāts — alternating vai editorial grid)
5.  PULL QUOTE (liels, izolēts teksts)
6.  PRODUCT/SERVICE STORY (dziļāka iepazīšana)
7.  GALLERY / PORTFOLIO (fotogrāfija dominē)
8.  TESTIMONIAL (viens, izcelts)
9.  CTA (minimāls — "invitation" nevis "push")
10. FOOTER
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H3 / H4 / H6 |
| S2 | `intro` | — (brand statement, centēts, max 800px) |
| S3 | `narrative` | F2 (alternating) / F3 (sticky) |
| S4 | `pull_quote` | T2 |
| S5 | `narrative_deep` | F2 (alternating, dziļāk) / CS1 |
| S6 | `proof` | CS1 / CS2 / ST1 / SR2 |
| S7 | `testimonial` | T2 / T5 |
| S8 | `conversion` | C1 / C4 |

**Piezīme:** S4 (`pull_quote`) pārtrauc vizuālo ritmu — tas ir "pauze" stāstā. Nedrīkst izlaist.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 2 | Hero | H3 / H4 / H6 |
| 3 | Intro | — (viena rindkopa, centēta, max 800px) |
| 4 | Feature showcase | F2 (alternating) vai F3 (sticky) |
| 5 | Pull quote | T2 (large featured quote) |
| 6 | Product/Service story | F2 (alternating dziļāk) |
| 7 | Gallery | — (pielāgots masonry vai grid) |
| 8 | Testimonial | T2 (viena, liela) vai T5 (case study) |
| 9 | CTA | C1 (centrēts, minimāls) vai C4 (inline) |

---

## Editorial ritma noteikumi

1. Vizuāli pirmajā vietā — teksts atbalsta, ne dominē
2. Starp katrām 2 sekcijām: vismaz 80px whitespace (min 120px luxury)
3. Pull quote pārtrauc ritmu — tas ir "pauze" stāstā
4. Gallery nav produktu katalogs — tā ir emocija
5. CTA jāšķiet kā invitation, ne spiedienu: "Explore" / "Discover" / "Learn more"

---

## Atšķirības no SaaS Standard

- Nav logo strip uzreiz (uzticamību veido vizuāls, ne logo)
- Nav pricing (kontakts vai individuāls piedāvājums)
- Nav FAQ accordion (kontraindikēts luksusam)
- Whitespace IS the design — nav jābaidās no tukšuma

---

## Mobilā adaptācija

- Hero: 80vh minimum (ne mazāk)
- Alternating sections: pilna platuma vizuāls, teksts zemāk
- Pull quote: teksts samazinās (60px → 36px)
- Gallery: 2-col grid mobilajā
