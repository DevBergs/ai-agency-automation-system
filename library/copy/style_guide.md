# Style Guide — Rakstīšanas stils un valodas standarti

> Šis fails ir RAG datu avots F3.5 un LANG-CHECK aģentiem.
> Visi noteikumi obligāti — ja teksts neatbilst, tas jālabo.

---

## 1. VALODAS PAMATPRINCIPI

### Uzrunāšanas forma
- **Noklusējums:** "tu" (mazais burts) — ja vien blueprint.segment nav B2B formal
- **B2B formal:** "Jūs" (lielais burts, konsekventi visā dokumentā)
- **NEKAD:** nejaukt "tu" un "Jūs" vienā dokumentā

### Teikuma garums
- **Ideālais:** 10–16 vārdi
- **Maksimums:** 20 vārdi
- **Garāks teikums:** sadalīt divos

### Aktīvais vs. pasīvais
```
✗ "Pakalpojumi tiek sniegti profesionāli."
✓ "Sniedz pakalpojumus profesionāli."

✗ "Mājaslapa tiek izstrādāta 4 nedēļu laikā."
✓ "Izstrādājam mājaslapu 4 nedēļās."
```

### Precizitāte pār deklarācijām
```
✗ "Mēs piedāvājam plašu pakalpojumu klāstu."
✓ "Izstrādājam mājaslapas, e-veikalus un mobilās lietotnes."

✗ "Mēs esam profesionāļi."
✓ "12 gadu pieredze tīmekļa izstrādē."
```

---

## 2. GRAMATIKAS KONTROLPUNKTI

### Locījumu biežākās kļūdas

| Konteksts | Kļūda | Pareizi |
|---|---|---|
| Mēs palīdzam | "jūsu uzņēmums" (Nom) | "jūsu uzņēmumam" (Dat) |
| Sadarbojamies ar | "klients" (Nom) | "klientu" (Ģen) |
| Risinājums | "jūsu vajadzību" | "jūsu vajadzībām" (Dat) |
| Pateicamies par | "uzticēšanās" (Nom) | "uzticēšanos" (Aku) |

### Diakritikas — bez izņēmumiem
```
Garie patskaņi:  ā  ē  ī  ū
Afrikāti:        č  š  ž
Mīkstinātie:     ļ  ņ
Palatalizēti:    ķ  ģ
```

**Biežākās AI diakritikas kļūdas:**
- `majas lapa` → `mājaslapa`
- `ta pati` → `tā pati`
- `Jus` → `Jūs` vai `tu`
- `uzlabojam jusu biznesa` → `uzlabojam jūsu biznesu`

### Lietvārdu lietošana

Latviešu valodā **nav** lielie burti vārda sākumā bez iemesla:
```
✗ "Mēs Piedāvājam Labāko Risinājumu"
✓ "Mēs piedāvājam labāko risinājumu"
```

---

## 3. TIPOGRĀFIJA

### Pēdiņas
```
✓ „pareizās latviešu pēdiņas"
✗ "angļu pēdiņas"
✗ 'apostrofu pēdiņas'

HTML: &bdquo;teksts&ldquo;
```

### Domuzīme un defise
```
Domuzīme (—) — ar atstarpēm starp frāzēm:
  ✓ "Mēs — jūsu digitālais partneris."
  ✗ "Mēs - jūsu digitālais partneris."

Defise (-) — bez atstarpēm, salikteņos:
  ✓ e-veikals, mājaslapa, uzņēmuma-lapa
```

### Skaitļi un mērvienības
```
✓ 1 000 (ar atstarpēm tūkstošu grupās)
✗ 1000

✓ 50%   (bez atstarpes pirms %)
✗ 50 %

✓ €1 200 vai 1 200 €
✓ 4 nedēļas (ne "4-nedēļas" vai "4 nedēļu")
```

### Saīsinājumi
```
u.c.   — "un citi" (ne "u.t.t." ja tikai viens papildinājums)
u.tml. — "un tamlīdzīgi"
t.i.   — "tas ir"
piem.  — "piemēram"
```

---

## 4. AI KĻŪDU MODEĻI

### Tulkojuma kalki (angļu → latviešu)
```
✗ "mēs esam aizrautīgi par"      → ✓ "mūs aizrauj" / "mums rūp"
✗ "uz priekšu"                    → ✓ "nākotnē" / "turpmāk"
✗ "veikt nākamo soli"             → ✓ "spert nākamo soli"
✗ "nodrošināt risinājumu"         → ✓ "piedāvāt risinājumu"
✗ "implementēt funkciju"          → ✓ "ieviest funkciju"
✗ "optimizēt procesu"             → ✓ "uzlabot procesu" / "pilnveidot"
✗ "mēs piedāvājam plašu klāstu"  → ✓ "piedāvājam [konkrēts saraksts]"
```

### Robotiska valoda
```
✗ "Mēs piedāvājam iespēju nodrošināt modernu digitālo risinājumu."
✓ "Izveidojam mājaslapu, kas pārdod."

✗ "Mūsu kompānija specializējas augstākās kvalitātes pakalpojumu sniegšanā."
✓ "Izstrādājam e-veikalus jau 8 gadus."
```

### Liekie vārdi — dzēst
```
"faktiski"        → dzēst
"principā"        → dzēst
"būtībā"          → dzēst
"jāatzīmē, ka"   → dzēst
"priecīgi paziņot" → dzēst
"starp citu"      → dzēst
```

---

## 5. UX RAKSTĪŠANAS STANDARTI

### Garuma limiti

| Elements | Ideāls | Maksimums |
|---|---|---|
| Hero virsraksts | 4–7 vārdi | 60 zīmes |
| Hero apakšvirsraksts | 10–18 vārdi | 120 zīmes |
| CTA poga | 2–4 vārdi | 30 zīmes |
| Meta apraksts | 140–155 zīmes | 160 zīmes |
| Rindkopa | 2–3 teikumi | 4 teikumi |

### CTA vērtējums
```
✗ "Uzzināt vairāk"         → pārāk vispārīgs
✗ "Sākt"                   → neprecīzs
✓ "Saņemt bezmaksas piedāvājumu"
✓ "Sākt savu projektu"
✓ "Skatīt piemērus"
```

---

## 6. PIEDĀVĀJUMA DOKUMENTU STILS

Īpaši PDF piedāvājumiem (`/PROPOSAL` izvade):

### Struktūra
- Sadaļu nosaukumi: **lielie burti** (DARBA APJOMS, IZMAKSAS, TERMIŅŠ)
- Apraksti: normāla gramatika, profesionāls tonis
- Bez emocijām — tikai fakti un skaidri nosacījumi

### Cenu apraksti
```
✗ "Node.js, SQLite, JWT, bcrypt, 25+ maršruti"
✓ "Servera loģika, datu bāze, droša pieteikšanās un piekļuves kontrole"

✗ "Railway ~$5/mēn."
✓ "Servera mitināšana — ~5 EUR/mēn."

✗ "Cron sūtīšana, PDF ģenerēšana"
✓ "Ieplānota automātiska nosūtīšana, dokumentu ģenerēšana"
```

### Tonis
- Pārliecināts, nevis pārdevēja
- Fakts, nevis solījums
- Konkrēts, nevis abstrakts

---

## 7. KONSEKVENCES PĀRBAUDE

Pirms jebkura dokumenta nodošanas pārbaudi:

```
□ Uzrunāšanas forma vienāda visā dokumentā (tu / Jūs)
□ Uzņēmuma nosaukums rakstīts vienādi visur
□ CTA teksts atkārtojas konsekventi
□ Pakalpojuma / produkta nosaukumi nemainās
□ Skaitļi vienā formātā (1 200, ne 1200 vai 1.200)
□ Pēdiņu stils konsistents (vai „" vai "")
□ Datumi vienā formātā (2026. gada 15. marts)
```
