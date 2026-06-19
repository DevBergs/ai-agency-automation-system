# Style: Premium Sport

**Apraksts:** Globāla sporta zīmola stils. Klusējoša pārliecība, nevis kliedzošs sports. Sekciju foni mainās (tumšs ↔ balts) — photography IS saturs, copy ir minimāls. Liels produkta nosaukums = headline. Viena CTA uz sekcijas.
**Industry Fit:** Globāli sporta zīmoli · Velosipēdi/motocikli · Sporta aprīkojums · Premium outdoor gear · Athletic apparel
**Specialist Base:** PREMIUM (ar CORPORATE minimālismu)
**Motion Tone:** subtle_functional — foto parallax, sekciju fade-in, nav dramatiskas animācijas

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt layouts/ecommerce_category_showcase.md

---

## Variant 1: Cannondale

**Source inspiration:** cannondale.com/en-eu/bikes/electric
**Tech stack:** Sitecore CMS + custom JS + Google Tag Manager
**Tone:** premium · athletic · global · confident · minimal-copy

**Visual Identity:**
- Sekciju foni mainās: hero = tumšs foto, editorial = balts+tumšs dalīts (F7), promo = pilns tumšs, browse = balts
- Photography first — foto aizpilda visu pieejamo telpu (object-fit: cover, no padding)
- Produkta nosaukums IR virsraksts — liels, trekns, nav papildu taglines
- Ultra-minimāls teksts: nosaukums + 1–2 teikumi + viena CTA
- Nav ikonu, nav ilustrāciju, nav dekorācijas — tīrums

**Hero Visual Style:** Fullbleed Photo Hero (H3)
- Pilnekrāna foto ar tumšu pārklājumu
- Centrēts balts teksts (produkta/kategorijas nosaukums)
- Viens CTA poga (ghost/outline stils uz tumša fona)

**Colors:**
- Dark bg (hero, promo): #0D1B2A — dziļa tumši zilā/pelēkā
- Light bg (text splits): #FFFFFF
- Text on dark: #FFFFFF
- Text on light: #0D1B2A
- CTA (on dark): outline white button (`border: 2px solid #FFFFFF`)
- CTA (on light): filled dark button
- Muted: rgba(255,255,255,0.65)

```css
:root {
  --color-bg:        #0D1B2A;
  --color-surface:   #FFFFFF;
  --color-text:      #FFFFFF;
  --color-text-inv:  #0D1B2A;
  --color-accent:    #FFFFFF;
  --color-muted:     rgba(255,255,255,0.65);
  --color-border:    rgba(255,255,255,0.2);

  --font-display: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  --font-body:    'Inter', 'Helvetica Neue', Arial, sans-serif;

  --easing-base:   cubic-bezier(0.4, 0, 0.2, 1);
  --duration-base: 300ms;
  --duration-fast: 200ms;
}
```

**Typography:**
- Display/H1: Inter 700–800, 48–120px, line-height 0.95–1.0, nav uppercase (vai ir)
- Section names: 700, 36–72px, produkta nosaukums dominē
- Body: Inter 400, 16–18px, line-height 1.55, opacity 0.75 uz tumša fona
- CTA: Inter 500–600, uppercase vai Title Case, letter-spacing 0.05em, 14–16px

**Animations:**
- Sekciju scroll-in: `opacity: 0 → 1; transform: translateY(20px) → 0; transition: 500ms ease`
- Hover foto: `transform: scale(1.03); transition: transform 400ms ease`
- Hover CTA: background swap vai opacity shift, 200ms
- Nav: border-bottom underline slide-in, 200ms

**UI Characteristics:**
- Buttons on dark: `border: 2px solid #FFFFFF; background: transparent; color: #FFFFFF` → hover: `background: #FFFFFF; color: #0D1B2A`
- Buttons on light: `background: #0D1B2A; color: #FFFFFF; border: none` → hover: `background: #1a2e40`
- No border-radius vai minimal (2–4px) — clean, nav playful
- Nav: horizontal, transparent bg, white links → scroll down → white bg + dark links
- Category cards: foto card ar label apakšā, minimal padding, hover scale efekts
- Mega-menu: full-width dropdown, tabbed navigation (skatīt navigation_patterns/mega_menu.md)

**Section Pattern:**
- Secīgi stacked: H3 hero → F7 dual-tone splits → C-type promo fullbleed → F4 category scroll
- Katrai sekcijai savs fons — nav global page bg

**Notes:** Šis stils NAV "lokāls" sports — tas ir premium globāls zīmols. Nav bright accents (zaļš/dzeltens), nav Oswald font, nav slideris. Inter (vai brand font) + foto + kontrasts = viss, kas vajadzīgs. Optimāli izmantot kopā ar F7 (Dual-Tone Contrast Split) un ecommerce_category_showcase layout.
