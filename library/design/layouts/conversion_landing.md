# Layout: Conversion Landing

**Apraksts:** Konversijām optimizēta lapas struktūra. Uzticamība pirmajā ekrānā, CTA atkārtots vairākas reizes.
**Stilu saderība:** jebkurš stils — šis ir STRUKTŪRA, ne stils
**Izmantošana:** Lead gen lapas, kampaņu landing pages, viena produkta lapas

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (sticky, CTA vienmēr redzams)
2.  HERO (specifisks rezultāts + CTA + uzticamības mikroteksts)
3.  LOGO STRIP (uzreiz pēc hero)
4.  PROBLEM SECTION (sāpju punkts)
5.  SOLUTION / HOW IT WORKS (3 soļi)
6.  TESTIMONIAL 1 (viens, spēcīgs, ar foto un rezultātu)
7.  FEATURES (saraksts, ne grid — vieglāk skenēt)
8.  TESTIMONIALS 2+3 (2-kolonna)
9.  PRICING
10. MID-PAGE CTA
11. FAQ (accordion — novērš iebildumus)
12. FINAL CTA (atkārto hero ziņojumu)
13. FOOTER (minimāls)
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H1 (fokusēts, specifisks rezultāts) |
| S2 | `social_proof_bar` | L1 / L2 (uzreiz aiz hero) |
| S3 | `problem` | — (pirms/pēc kontrasts, pielāgots) |
| S4 | `solution` | F1 (3 soļi) / SR3 (process timeline) |
| S5 | `testimonial_anchor` | T2 (liels, centrēts, ar foto + rezultātu) |
| S6 | `features` | F1 (sarakstā variācija) |
| S7 | `testimonials_multi` | T1 / T3 (2-col) |
| S8 | `pricing` | — (pielāgots) |
| S9 | `conversion_mid` | C3 (dark/accent bg) |
| S10 | `support` | Q1 (accordion — novērš iebildumus) |
| S11 | `conversion_final` | C5 (atkārto hero ziņojumu) |

**CTA noteikums:** S1 + S7 aizmugure + S9 + S11 = minimums 4 CTA lapā. Sticky nav CTA papildus.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 2 | Hero | H1 (teksts fokusēts, specifisks) |
| 4 | Problem | pielāgots (pirms/pēc kontrasts) |
| 5 | Solution | F1 (3 soļi ar ikonām) vai numbered list |
| 6 | Testimonial single | T2 (liels, centrēts) |
| 7 | Features list | F1 (sarakstā variācija) |
| 8 | Testimonials | T1 (ar logo wall) vai T3 |
| 9 | Pricing | pielāgots per projekts |
| 10 | Mid CTA | C3 (dark/accent background) |
| 11 | FAQ | Q1 (accordion) |
| 12 | Final CTA | C5 (liels, beigu sekcija) |

---

## CTA atkārtošanas loģika

CTA parādās MINIMUMS 4 reizes:
1. Hero (primārais)
2. Pēc sociāla pierādījuma (#8)
3. Pēc pricing (#10)
4. Beigu sekcija (#12)

**Sticky nav CTA:** vienmēr redzams scroll laikā

---

## Proof hierarhijas noteikumi

1. Specifiskums > Vispārīgums: "4,847 komandas ietaupīja 6h/nedēļā" > "Tūkstošiem klientu"
2. Foto + Vārds + Uzņēmums + Rezultāts katrā atsauksmē
3. Logo strip: atpazīstami zīmoli pirmajā vietā
4. Skaitļi: vienmēr specifiski (847, ne 800+)
5. Garantija: redzama pie katra CTA

---

## Mobilā adaptācija

- Features saraksts: viens elements vienā rindā
- Testimonials 2-col: pārkārtojas uz 1-col
- Pricing: pilna platuma karte ar horizontālu scroll (ja vairāk par 2)
- FAQ: accordion — ideāls mobilajam
