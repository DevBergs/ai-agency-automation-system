# Layout: SaaS Standard

**Apraksts:** Klasiskā SaaS mārketinga lapas struktūra. Hero → pierādījums → funkcijas → konversija.
**Stilu saderība:** jebkurš stils — šis ir STRUKTŪRA, ne stils
**Izmantošana:** B2B SaaS, produktu lapas, tool landing pages

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV
2.  HERO
3.  LOGO STRIP (social proof)
4.  FEATURES × 3 (alternating vai grid)
5.  HOW IT WORKS (numbered steps)
6.  TESTIMONIALS
7.  PRICING
8.  FAQ
9.  FINAL CTA
10. FOOTER
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H1 / H2 / H5 |
| S2 | `social_proof_bar` | L1 / L2 (logo strip — uzreiz aiz hero) |
| S3 | `narrative` | F1 / F2 / F3 / F5 |
| S4 | `narrative_2` | F1 / F2 / F4 / F5 (citāds nekā S3!) |
| S5 | `how_it_works` | SR1 / F6 / SR3 |
| S6 | `testimonial` | T1 / T3 / T4 |
| S7 | `pricing` | — (pielāgots) |
| S8 | `support` | Q1 / Q2 |
| S9 | `conversion` | C1 / C5 |

**Noteikums S3+S4:** nav atļauts izmantot vienādu pattern kodu abos narrative slotos.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi (section_patterns/) |
|---|---------|----------------------------------|
| 2 | Hero | H1 / H2 / H5 |
| 3 | Logo strip | — (kompakts, bez HTML pattern) |
| 4 | Features | F1 / F2 / F3 / F5 |
| 5 | How it works | F6 (stats) vai pielāgots numbered steps |
| 6 | Testimonials | T1 / T3 / T4 |
| 7 | Pricing | — (pielāgots per projekts) |
| 8 | FAQ | Q1 / Q2 |
| 9 | Final CTA | C1 / C5 |

---

## Svarīgākie noteikumi šim layoutam

1. Logo strip UZREIZ aiz hero — pirms jebkādas pārdošanas
2. Features × 3: katrā citā pattern (F1, tad F2, tad F1 nav — izmantot F1+F2+F5)
3. Testimonials pirms Pricing — uzticamība pirms cenas
4. FAQ PIRMS final CTA — novērš šaubas pirms pēdējā lūguma
5. Nav stuck-y ar CTA pogu — vienmēr redzams

---

## Mobilā adaptācija

- Stack visas sekcijas vertikāli
- Features grid: 1 kolonna mobilajā (ne 3)
- Pricing: horizontāls scroll vai stacked
- FAQ accordion: optimāli mobilajam
