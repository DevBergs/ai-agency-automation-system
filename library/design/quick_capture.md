# Quick Capture — Ātrā dizaina uztveršana

Izmanto šo kad vēlies ātri pievienot dizainu bibliotēkai bez pilnas analīzes.

---

## Komanda

```
/capture-design [URL vai screenshot]
```

---

## Ātrās uztveršanas process

Tu esi dizaina analītiķis. Ātri analizē sniegto dizainu un pievieno bibliotēkai.

**Fokusējies uz:**
1. Layout struktūra (hero tips + sekciju secība)
2. Krāsu sistēma (bg + accent hex)
3. Tipogrāfijas tips (serif/sans + feel)
4. Motion (galvenie efekti)
5. Industry + tone (3 vārdi)
6. Unikālais elements (kas atšķir šo no citiem)

**Izlaist:** detalizētu analīzi, garākus aprakstus — tikai būtiskais.

**Output:** gatavs markdown variants gatavs saglabāšanai.

---

## Ātrie klasifikācijas kritēriji

```
Tumšs fons + code/data elements      → dark_tech.md
Balts/gaiš + clean + SaaS feel       → minimal_saas.md
Foto-led + serif + luksuss/fashion    → luxury_editorial.md
Silti toņi + serif + food/wellness    → organic_brand.md
Baltss + proof-heavy + CTA dominant   → conversion_direct.md
Nav atbilstoša → [JAUNS] nosaukums.md
```

---

## Piezīmes par screenshot analīzi

Kad ievietots screenshot:
- Claude lasa attēlu un ekstrahē vizuālos elementus
- Ja HEX kodi nav precīzi saskatāmi → apraksta toni (warm cream, deep navy, etc.)
- Fonta nosaukums bieži nav nosakāms → apraksta tipu + feel

Kad ievietots URL:
- Nolasa lapas saturu/meta datus
- Analizē pieejamo CSS/font informāciju
- Apraksta vizuālo dizainu no teksta/struktūras
