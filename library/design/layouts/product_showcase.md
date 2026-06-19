# Layout: Product Showcase

**Apraksts:** Produktam fokusēta struktūra — viens liels demo, tad sekundārie argumenti. Piemērot kompleksiem rīkiem.
**Stilu saderība:** jebkurš stils — šis ir STRUKTŪRA, ne stils
**Izmantošana:** Dev tools, SaaS ar vizuālu produktu, API tools, dashboards

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV
2.  HERO (produkta screenshot dominē)
3.  STATS BAR (3-4 skaitļi)
4.  STICKY FEATURE SHOWCASE (liels produkts + feature saraksts)
5.  CODE/INTEGRATION SECTION (kā tas darbojas)
6.  SECONDARY FEATURES GRID (papildus iespējas)
7.  SOCIAL PROOF (atsauksmes vai case study)
8.  INTEGRATION LOGOS (ekosistēma)
9.  PRICING
10. CTA
11. FOOTER
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H2 (split, produkts dominē) / H5 (code visual) |
| S2 | `stats_bar` | ST1 / ST2 (3–4 skaitļi uzreiz aiz hero) |
| S3 | `showcase` | SR1 / F3 (sticky produkts + feature saraksts) |
| S4 | `integration` | — (code bloks, unikāls per projekts) |
| S5 | `features` | F1 (3-col) / F5 (bento) |
| S6 | `proof` | T1 / T5 (case study) |
| S7 | `ecosystem` | L1 / L2 (integrāciju logo grid) |
| S8 | `pricing` | — (pielāgots) |
| S9 | `conversion` | C1 / C6 (social proof CTA) |

**Noteikums S2:** stats bar OBLIGĀTS — produkta lapā bez skaitļiem nav ticamības.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 2 | Hero | H2 (split) vai H5 (code visual) |
| 3 | Stats bar | F6 (stats/numbers) |
| 4 | Sticky showcase | F3 (sticky visual + step list) |
| 5 | Code section | H5 iespaidīts (code block sekcijā) |
| 6 | Features grid | F1 (3-col) vai F5 (bento) |
| 7 | Social proof | T1 (logo + quotes) vai T5 (case study) |
| 9 | Pricing | pielāgots |
| 10 | CTA | C1 vai C6 (social proof CTA) |

---

## Produkta fokusu noteikumi

1. Hero vizuālam jābūt LIELAM — vismaz 50% viewport
2. Stats bar nekavējoties pēc hero — "social proof via numbers"
3. Sticky showcase: produkts redzams visu laiku, kamēr user scrollo features
4. Integrācijas: parāda ekosistēmu — "darbojas ar taviem rīkiem"
5. Code snippets: parāda, ka produkts ir "real" — not magic

---

## Mobilā adaptācija

- Hero: produkta screenshot full-width (ne split)
- Stats: 2×2 grid mobilajā
- Sticky showcase: kļūst par accordion mobilajā
- Features grid: 1-kolonna
- Integration logos: horizontāls scroll
