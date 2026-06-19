# Style: Studio Minimal

**Apraksts:** Dizaina/produktu studijas portfolio stils. Maksimālais baltais tukšums, masīvs lowercase display tips, produktu foto IR vienīgā krāsa lapā. Arhitektonisks, precīzs, "restraint as luxury". Projektu pages kā overlay modāļi ar "Close" + "Next: Project" navigāciju.
**Industry Fit:** Produktu dizaineri · Industrial designers · Dizaina studijas · Arhitekti · UI/UX portfolio · Premium aģentūras · Radošie direktori
**Specialist Base:** SWISS_GRID (ar LUXURY klusumu — nav oranžs/zils, tikai void)
**Motion Tone:** subtle_functional — hover scale uz foto, overlay reveal, nav traucējoša animācija

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI.
> Layout → `layouts/editorial_grid.md` vai `layouts/freelancer_portfolio.md`
> Foto sekcija → `section_patterns/proof_sections.md#CS4`

---

## Variant 1: Studio White (Flagship)

**Source inspiration:** Mirko/Littre design studio portfolio · Awwwards Product Design category · 2024
**Tone:** arkitektonisks · kluss · precīzs · "silence is confidence" · tehnoloģiski augsts
**Filozofija:** Restraint, clarity, narrative design — portfolio kā storytelling rīks

**Visual Identity:**
- Pure white `#FFFFFF` fons — nekas nekonkurē ar darbu
- Produktu/projektu foto IR viss — lapas krāsu paleti nosaka attēli
- Masīvs lowercase display tips (`"works"`, `"studio"`) — bottom-left vai lower-left pozīcija, 20vw+
- Logo: mazs, bold, top-left — `STUDIO™` vai `S——` minimāls
- Nav akcenta krāsu — tikai #000/#fff/#888 + foto
- Thin 1px separators starp sekcijām
- Project meta josla: klienta vārds kreisajā, kategorija + datums labajā — mazsv teksts

**Hero Visual Style:** Typo-First Hero
- Nav classic hero — "works" TEKSTS ir hero, apakšā kreisajā
- Foto grid/scatter parādās labajā — produkti "peld" asimetriski
- Nav CTA poga hero sekcijā — lai darbs runā pats
- Alternatīva: split 50/50 ar vienu lielu foto labajā + vārds kreisajā

**Works Grid:** CS4 (Asymmetric Works Scatter) — skatīt `proof_sections.md#CS4`

**Project Pages:** Overlay modālis ar "Close" augšā labajā + split-panel foto layout + "Next: Project" apakšā labajā

**Colors:**
```css
:root {
  --color-bg:       #FFFFFF;
  --color-text:     #0A0A0A;
  --color-muted:    #888888;
  --color-border:   #E5E5E5;
  --color-surface:  #F8F8F8;  /* ļoti smalks — hover stāvokļiem */

  /* Tipogrāfija */
  --font-display:   'Helvetica Neue', 'Arial', sans-serif;
  --font-body:      'Helvetica Neue', 'Arial', sans-serif;
  --font-mono:      'JetBrains Mono', 'Courier New', monospace; /* meta labels */

  /* Izmēri */
  --display-size:   clamp(10vw, 18vw, 22vw);   /* "works" teksts */
  --body-size:      14px;
  --meta-size:      11px;
  --letter-meta:    0.1em;
}
```

**Typography:**
- Display/Hero: Helvetica Neue 700 vai Bold, lowercase, `clamp(10vw, 18vw, 22vw)`, `letter-spacing: -0.03em`
- Nav/Logo: 12–13px, bold vai medium, uppercase vai lowercase — minimāli
- Body: 13–15px, Helvetica Neue 400, `line-height: 1.6`, `color: rgba(0,0,0,0.7)`
- Meta labels: 10–11px, monospace vai uppercase sans, `letter-spacing: 0.1em`, `opacity: 0.45`
- Project titles: 14–16px, medium, lowercase preferred

**UI Characteristics:**
- Nav: logo bold (top-left) + 2–3 teksta saites (top-right, 12px) + "Lab" / "Grid" kategoriju filtri (ja portfolio)
- Nav bez bg, bez border, bez box-shadow — pilnīgi caurspīdīga
- Pogas: nav standarta pogas — tikai teksta saites ar hover underline
- "Close" projekta modalī: top-right, `×` vai "Close", 11px uppercase
- "Next: [Project name]": bottom-right projekta lapā, kā navigācija uz nākamo darbu
- Hover uz projektu kartītēm: `scale(1.02)` uz foto, bez shadow

**Animations:**
- Nav lappuses ielādes animācija — uzreiz redzams
- Foto hover: `transform: scale(1.02)`, `transition: 0.4s ease`
- Projekta modal: `opacity: 0 → 1` + `transform: translateY(16px) → 0`, 350ms
- Nav scroll-triggered animācijas pamatā — satura ielidošana traucētu klusumu
- Izņēmums: `intersection observer` ar `opacity: 0 → 1` (bez translateY) — smalks

**Notes:**
- Foto kvalitātei jābūt AUGSTAI — stils izceļ darbu, ne slēpj to
- NEizmantot ja nav spēcīga vizuālā portfolio — tukšums bez satura kļūst par problēmu
- Kopā ar `mono_strict.md` ja projekts ir B&W produkti; bez tā ja produkti ir krāsaini

---

## Variant 2: Studio Warm (Ivory)

**Atšķirība:** Ivory/cream fons `#F7F5F2` vietā white — silts, mazāk stingrs
**Kad:** Kad "pure white" šķiet pārāk klīnisks — arhitekti, interjera dizaineri, amatnieciska precision

```css
/* Override tokenus */
--color-bg:      #F7F5F2;  /* warm ivory */
--color-surface: #F0EDE8;  /* slight warm surface */
--color-border:  #DDD9D3;
```

---

## Variant 3: Studio Dark

**Atšķirība:** `#0A0A0A` fons — produkti uz tumša fona, foto spīd kā gaismas avoti
**Kad:** Tech produkti, elektronika, industrial design ar tumšiem produktiem

```css
--color-bg:     #0A0A0A;
--color-text:   #F0F0F0;
--color-muted:  #666666;
--color-border: #1E1E1E;
--color-surface: #111111;
```
