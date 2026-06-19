# Layout: Local Business Hub

**Apraksts:** Pilns lokāla uzņēmuma "viss vienā lapā" — iepazīstina ar kompāniju, pakalpojumiem, produktiem, aktivitātēm, jaunumiem un kontaktu vienā lineārā scrollā. Katrs bloks = atsevišķa sekcija ar skaidru heading. Informācija > konversija.
**Izmantošana:** Lokālie sporta/servisa uzņēmumi · Veikali ar vairākiem pakalpojumiem · Stūdijas ar plašu piedāvājumu
**Industry Fit:** Velosipēdu/auto/sporta serviss · Fitnesa klubs · Studio ar vairākiem produktiem · Ceļojumu uzņēmumi

---

## Sekciju secība

```
1.  Nav           → fixed/sticky, logo + menu + kontakts
2.  Hero Slider   → fullheight foto slideris (H7 pattern)
3.  About/Bio     → uzņēmuma stāsts, 2 kolonnas (teksts + foto)
4.  News/Blog     → 3–4 jaunākie raksti, grid vai row
5.  Services      → ikonas vai lielas kartītes — ko piedāvā
6.  Shop/Products → foto grid, produktu priekšskatījums + "Skatīt vairāk"
7.  Special       → tours / events / kursi (nišas sekcija, specifiska uzņēmumam)
8.  Media/Press   → logo grid vai rakstu saites/citāti
9.  Footer        → adrese, tālrunis, karte, sociālie
```

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H1 / H3 (foto slideris vai fullbleed) |
| S2 | `about` | F2 (2-col: teksts + foto — uzņēmuma stāsts) |
| S3 | `news` | AB1 (3–4 jaunākie raksti/blogi) |
| S4 | `services` | F1 / F4 (ikonas vai lielas kartītes) |
| S5 | `shop` | F5 (foto grid, produktu priekšskatījums) |
| S6 | `special` | — (tours/events/kursi, nišas bloks, pielāgots) |
| S7 | `media` | L1 / L2 (press logos vai partner logos) |

**Nav konversijas CTA** — informācija un iepazīstināšana ir mērķis, ne tūlītēja pirkšana.

---

## Raksturīgās iezīmes

- **Nav liela CTA** — informācija un iepazīstināšana ir mērķis, nevis tūlītēja konversija
- **Sekciju separācija** ar redzamiem heading un thin border/divider
- **Vairāki "centri"** — shop, tours, news ir līdzvērtīgi svarīgi sadaļas
- **Lokālais konteksts** — adrese, tālrunis, "nāc uz veikalu" svarīgāks par "nopirkt online"
- Katrai sekcijai var būt alternējoši foni (balts/gaiši pelēks vai melns/tumšpelēks)

## Atšķirība no citiem layoutiem

| Layouts               | Galvenais fokuss                    |
|-----------------------|-------------------------------------|
| `saas_standard`       | Viena CTA, feature highlights       |
| `product_showcase`    | Produkts ir vienīgais fokusu        |
| `editorial_story`     | Naratīvs scrolls, nevis multi-bloki |
| `conversion_landing`  | Maksimāla konversija, minimāls saturs|
| `local_business_hub`  | **Iepazīstināšana ar visu biznesu** |

## When to use

✓ Klientam ir gan produkti, gan pakalpojumi, gan jaunumi
✓ Galvenokārt lokāla auditorija (klātienes apmeklējums arī ir mērķis)
✓ Kompānija grib "parādīt visu" vienā lapā
✓ Ir biography/about sekcija — stāsts ir svarīgs
✗ Augsta online konversija ir prioritāte → izmanto `conversion_landing`
✗ Tikai viena produktu kategorija → izmanto `product_showcase`
✗ B2B SaaS → izmanto `saas_standard`

## Source

**biciklifumic.hr** — bicycle shop/service/tours, Croatia
