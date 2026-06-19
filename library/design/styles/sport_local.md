# Style: Sport Local

**Apraksts:** Drosmīgs, aktīvs, pieejams. Lokāls sporta uzņēmums ar starptautisku enerģiju. Oswald condensed bold + dual vivid accents (zaļš + dzeltens) uz melna fona. Nav wellness brand maiguma — tas ir ātrums, sports, serviss. Tradicionāla struktūra, drosmīga krāsu izvēle.
**Industry Fit:** Velosipēdu veikali · Sporta serviss · Fitnesa klubs · Outdoor/Adventure · Sporta tūrisms · Auto serviss
**Specialist Base:** CONVERSION (ar ORGANIC enerģiju)
**Motion Tone:** subtle_functional — hover transitions, lazy-load fade. Nav dramatiskas animācijas.

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/local_business_hub.md

---

## Variant 1: Bicikli Fumić

**Source inspiration:** biciklifumic.hr
**Tech stack:** jQuery + WordPress
**Tone:** bold · active · accessible · local-sport

**Visual Identity:**
- Melns fons (#000) + dual vivid akcenti — zaļš (CTA/sport) + dzeltens (highlight/badge)
- Oswald condensed sans-serif — bold, uppercase, sportiski
- Tradicionāls nav + dropdowns — pieejamība, nevis eksperimenti
- Foto slideri kā hero elements — produkts/aktivitāte redzama uzreiz
- Yellow highlight boks: nosaukumi uz dzeltenā fona (#FCEE21 + melna kreisā apmale) — signature element

**Hero Visual Style:** Asymmetric Split Slider (H7)
- Kreisais panelis 33%: logotips, H1, CTA
- Labais panelis 67%: foto slideris ar navigācijas bultām labajā pusē

**Colors:**
- Background: #000000
- Surface: #111111
- Text: #FFFFFF
- Accent 1 (primary): #25B15F — zaļš, CTA, saites, aktīvie elementi
- Accent 2 (highlight): #FCEE21 — dzeltens, badges, callout boks, nosaukumu highlights
- Dark text: #1A1A1A

```css
:root {
  --color-bg:        #000000;
  --color-surface:   #111111;
  --color-text:      #FFFFFF;
  --color-accent:    #25B15F;
  --color-highlight: #FCEE21;
  --color-dark:      #1A1A1A;
  --color-muted:     rgba(255,255,255,0.5);
  --color-border:    rgba(255,255,255,0.15);

  --font-display: 'Oswald', 'Barlow Condensed', 'Impact', sans-serif;
  --font-body:    Georgia, 'Times New Roman', serif;

  --easing-base:   cubic-bezier(0.4, 0, 0.2, 1);
  --duration-base: 400ms;
  --duration-fast: 200ms;
}
```

**Typography:**
- Display/H1: Oswald 600–700, uppercase, 40–120px, letter-spacing -0.01em
- Nav: Oswald 400, uppercase, 16px
- Body: serif italic for descriptions, 17px, line-height 1.6
- Badges/Labels: Oswald bold, uppercase, 12–14px

**Animations:**
- Lazy-load images: `opacity: 0 → 1; transition: opacity 400ms`
- Hover links: color → #25B15F, transition 200ms
- Hover buttons: background swap (black → white → black), 200ms
- Nav hover: color shift vai underline

**UI Characteristics:**
- Buttons: melns fons, balts teksts, Oswald uppercase, 5px border-radius; hover → balts fons, melns teksts
- Highlight boks: `background: #FCEE21; border-left: 4px solid #000; padding: 12px 20px` — heading callout signature
- Cards: minimālas apmales, foto + datums + serif teksts
- Nav: horizontāls ar dropdowns, Oswald uppercase
- Sliders: foto ar absolūti pozicionētām bultām (labajā pusē, vertikāli)

**Notes:** Oswald ir bezmaksas Google Font (`@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700')`). Serif body (Georgia) — nav ārēja import. Dual accent: zaļš = interaktīvs elements, dzeltens = vizuāls highlight. Nav premium/luxury — accessible, lokāls bizness, drosmīgs.
