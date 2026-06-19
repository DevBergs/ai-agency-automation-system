# EXECUTION ENGINE v2.0

## Pamatprincips: viens projekts = viens fails

```
AI_OS_2.0/               ← Pamatsistēma — promti, shēmas, anketa
Documents/Web/[slug]/
└── blueprint.json        ← Vienīgais projekta fails
```

Fāžu izvades parādās **sarunā**. Nav atsevišķu failu katrā fāzē.
Tikai `/FINAL` var saglabāt kā `[slug]-final.md` pēc lietotāja pieprasījuma.

---

## Pilnais izpildes ceļš

```
/EXTRACT
  → Izveido ~/Documents/Web/[slug]/blueprint.json
  → Paziņo: "Aizpildi PHASE_RESOURCES ja nepieciešams"
       ↓
[Lietotājs piegādā resursus blueprint.json → PHASE_RESOURCES]
       ↓
/S1  →  Lasa blueprint.json + PHASE_RESOURCES.S1  →  Izvade sarunā  →  [apstiprinājums]
/S2  →  Lasa blueprint.json + S1 + PHASE_RESOURCES.S2  →  Izvade sarunā  →  [apstiprinājums]
/S3  →  Lasa blueprint.json + S1+S2 + PHASE_RESOURCES.S3  →  Izvade sarunā  →  [apstiprinājums]
/S4  →  Lasa blueprint.json + ECOMMERCE_CONFIG + PHASE_RESOURCES.S4  →  [apstiprinājums]
/S5  →  Lasa blueprint.json + S2+S3 + PHASE_RESOURCES.S5  →  [apstiprinājums]
       ↓
/CHECK  →  Score 1–10 visās dimensijās  →  Ja <8: atpakaļ uz attiecīgo fāzi
       ↓
/FINAL  →  Gala izvade sarunā  →  Opcija saglabāt kā [slug]-final.md
```

---

## Resursu un papildprasību pievienošana

`blueprint.json` satur `PHASE_RESOURCES` bloku. To rediģē manuāli pirms fāzes palaišanas:

```json
"PHASE_RESOURCES": {
  "GLOBAL": {
    "resources": ["https://klients-majaslapa.lv"],
    "notes": "Projekts vērsts uz premium segmentu"
  },
  "S1": {
    "resources": ["https://konkurents.lv", "https://iedvesma.com"],
    "extra_requirements": "Pozicionēšanai jābūt B2B fokusam"
  },
  "S5": {
    "resources": ["https://dizaina-iedvesma.com"],
    "extra_requirements": "Izmantot dark mode kā primāro variantu"
  }
}
```

Claude nolasa šos laukus **katras fāzes sākumā** un iekļauj tos fāzes kontekstā automātiski.

---

## Fāžu secība un noteikumi

| Solis | Komanda | Ko lasa | Izvade |
|-------|---------|---------|--------|
| 0 | `/EXTRACT` | Anketa | `blueprint.json` (vienīgais fails) |
| 1 | `/S1` | blueprint + PHASE_RESOURCES.S1 | Sarunā + apstiprinājums |
| 2 | `/S2` | blueprint + S1 izvade + PHASE_RESOURCES.S2 | Sarunā + apstiprinājums |
| 3 | `/S3` | blueprint + S1+S2 + PHASE_RESOURCES.S3 | Sarunā + apstiprinājums |
| 4 | `/S4` | blueprint + ECOMMERCE_CONFIG + PHASE_RESOURCES.S4 | Sarunā + apstiprinājums |
| 5 | `/S5` | blueprint + S2+S3 + PHASE_RESOURCES.S5 | Sarunā + apstiprinājums |
| 6 | `/CHECK` | Visas fāžu izvades | Score tabula sarunā |
| 7 | `/FINAL` | Visas fāžu izvades | Gala izvade (opcija: saglabāt) |

---

## Korekciju loģika

Katrā fāzē klientam ir tiesības:
1. **Apstiprināt** → turpina uz nākamo
2. **Pieprasīt korekciju** → Claude pārstrādā konkrētu bloku tūlīt pat
3. **Pievienot papildprasības** → ieraksta `blueprint.json` → `PHASE_RESOURCES.[SN].extra_requirements` → atkārtoti palaiž fāzi

---

## Galvenie noteikumi

1. Fāzes nedrīkst izlaist
2. Katrai fāzei obligāts apstiprinājums
3. Visi resursi un papildprasības iet caur `blueprint.json`
4. `AI_OS_2.0/` netiek mainīts projekta laikā
5. `/CHECK` bloķē turpināšanu ja score < 8
6. Pēc projekta pabeigšanas `blueprint.json` var dzēst
