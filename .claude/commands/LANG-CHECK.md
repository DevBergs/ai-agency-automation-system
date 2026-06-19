/LANG-CHECK — Universālā Valodas Pārbaude

Darbojas ar JEBKURU tekstu — nav saistīts ar konkrētu F-fāzi.
Izmantošana: /LANG-CHECK [teksts vai faila ceļš]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DATU AVOTI (lasi pirms izpildes)

1. AI_OS_2.0/library/copy/terminology.json → obligātie termini
2. AI_OS_2.0/library/copy/style_guide.md   → rakstīšanas standarti

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IEVADE — nosaka automātiski

Ja /LANG-CHECK [faila ceļš] → nolasi failu
Ja /LANG-CHECK [teksts] → izmanto ievadīto tekstu tieši
Ja teksts nav norādīts → jautā: "Ielīmē tekstu ko pārbaudīt:"

Atbalstītie faili:
- [slug]-proposal.json vai [slug]-proposal.html → PDF piedāvājums
- F[N].md → jebkura fāzes izvade
- HANDOFF.md → nodošanas dokumentācija
- Jebkurš .md, .txt, .html fails

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IZPILDE — tā pati 3-aģentu sistēma kā F3.5

AĢENTS 1: WRITER — skenē un identificē problēmas
  → terminoloģija (terminology.json)
  → gramatika un locījumi
  → tipogrāfija
  → tonis un skaidrība (style_guide.md)
  → konsekvence

AĢENTS 2: EDITOR — labo visas identificētās kļūdas

AĢENTS 3: VALIDATOR — verificē pēc 15-punktu checklist
  → ja FAIL: atgriežas pie EDITOR (max 3 iterācijas)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OUTPUT

## QUALITY SCORE

| Kritērijs               | Score | Kļūdas |
|-------------------------|-------|--------|
| Orthography Accuracy    | x/10  | |
| Grammar Correctness     | x/10  | |
| Typography Rules        | x/10  | |
| Terminology Consistency | x/10  | |
| UX Clarity              | x/10  | |
| **Vidējais**            | **x.x/10** | |

---

## KĻŪDU ŽURNĀLS
[Vieta] → [Problēma] → [Labojums]

---

## GALA TEKSTS
Pilns labotais teksts, gatavs lietošanai.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SAGLABĀŠANA (pēc direktora apstiprinājuma)

Ja teksts no faila → jautā: "Saglabāt laboto versiju failā? (ja/nē)"
  ja → pārrakstīt oriģinālo failu ar gala tekstu
  nē → direktors kopē manuāli

Ja teksts ielīmēts manuāli → saglabāšana nav vajadzīga.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LIETOŠANAS PIEMĒRI

Piedāvājuma PDF teksta pārbaude:
  /LANG-CHECK ~/Documents/Web/[slug]/[slug]-proposal.json

Nodošanas dokumenta pārbaude:
  /LANG-CHECK ~/Documents/Web/[slug]/HANDOFF.md

Manuāla teksta pārbaude:
  /LANG-CHECK
  → ielīmē tekstu
