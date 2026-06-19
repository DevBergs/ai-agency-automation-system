# Style: Dark Magazine

**Apraksts:** Tumša redakcionāla žurnāla estētika. Monofonts kā vizuāls elements — teksts IR dizains. Zelta akcents uz melna fona. Ceļojumu, kultūras, lokālo stāstu naratīvam.
**Industry Fit:** Travel Magazines · Cultural Platforms · Local Guides · Editorial Media · Photography Portfolios
**Specialist Base:** EDITORIAL (dark variant)
**Motion Tone:** dramatic_editorial — scroll-driven, staggered entry, view transitions
**Awwwards kategorijas:** Magazine/Newspaper/Blog · Culture & Education · Parallax · Scrolling · Single page · Transitions · Sound-Audio · Storytelling
**Tech stack (reference):** Vue.js + Nuxt.js + Sanity CMS

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: Travel Mono

**Source inspiration:** south-by-locals.wanderlustmagazine.com (Wanderlust Magazine)
**Tone:** editorial · journalistic · authentic · dark-immersive

**Visual Identity:**
- Melns fons ar baltu tekstu — inverss luksusam (ne krēmbalts, bet tīri melns)
- Monofonts kā BODY fonts (ne tikai kods) — piešķir žurnālistisku, autentisku toni
- Dekoratīvie "stamp" elementi — absolūti pozicionēti statiski dekori desktop versijā
- Negatīvie margins starp feed elementiem — pārklājošs, layered efekts
- 12-kolonnu grid ar variable col-span atkarībā no satura tipa

**Hero Visual Style:** H7 — Collage Poster Hero (Dark Overlay Variant)
- Fons NAV viena foto — KOLĀŽA no vintage plakātiem/materiāliem (dense, fills 100%)
- Kolāža: 100vh pilnekrāns, blīvi izkārtoti vintage concert/event plakāti (Hatch Show Print stils)
- Virsū: `linear-gradient(to center, rgba(0,0,0,0.5))` overlay
- Logo/virsraksts centrā: slow emerge animācija (`scale(0.85)→1` + `opacity:0→1`, 1.2s ease-out)
- Nav CTA pogas — tikai zīmola identitāte centrā
- Fixed header ar z-index 10 virs kolāžas

**Colors:**
- Background: #000000
- Text: #ffffff
- Accent: #c3a25c (warm gold/bronze)
- Muted: rgba(255,255,255,0.5)
- Inverted context (light sekcijas): #000 teksts uz #fff fona
- Overlay gradient: `linear-gradient(0deg, #000, transparent)`

**Typography:**
- Display/H1–H2: custom display font (cotton vai līdzīgs condensed sans), weight 300–600, tracking 0.05em
- Body: aglet-mono vai JetBrains Mono, weight 300 — **monofonts kā body, ne tikai akcentiem!**
- Section markers / labels: uppercase, tracking 0.2em, muted opacity
- H1 scale: 3rem mobile → 4rem tablet → 5.5rem desktop
- Line height: 1.5rem baseline grid

```css
:root {
  --color-bg: #000000;
  --color-text: #ffffff;
  --color-accent: #c3a25c;
  --color-muted: rgba(255,255,255,0.5);

  --font-display: 'cotton', sans-serif; /* vai condensed display */
  --font-body: 'aglet-mono', 'JetBrains Mono', monospace;

  --easing-expressive: cubic-bezier(0.19, 1, 0.22, 1);
  --duration-base: 500ms;
}
```

**Animations:**
- Entry: scale(0.9 → 1.0) + fade-in, `cubic-bezier(0.19,1,0.22,1)`, 500ms
- Staggered delays starp feed elementiem: 0.2s increments (max 4–5 elementi)
- Underline hover: `background-position` shift ar discrete step timing
- CSS parallax: `animation-timeline: scroll()` ar translate(-50px līdz -500px) — nav JS!
- Spin akcentam: `preserve-3d` + flick-spin keyframe, 1.8s

**UI Characteristics:**
- Buttons: vairāki varianti — primary (full), secondary (outline), category (pill ar backdrop-blur), tertiary (teksts ar →)
- Backdrop-filter: blur() uz nav un kartīšu apgabaliem
- Nav: flex layout, hidden mobile, visible 650px+; sticky/fixed ar z-index 10
- Cards: type-tagged ar `data-type="artifact|testimonial|gallery|local"` — katram savs stils
- Profile cards: B&W portrets + vārds + amats/vieta + audio ikona (skaļrunis) — peldoš uz feed
- Zero shadows — kontrasts caur krāsu, ne depth

**Audio Onboarding Gate:**
- Pirms galvenā satura: fullscreen experience-start ekrāns
- Fons: tā pati vintage poster kolāža
- Centrā: "This experience is best with sound" + 2 pogas: [BEGIN WITH AUDIO] / [WITHOUT AUDIO]
- Nav skip iespējas — lietotājs izvēlas pirms satura redzēšanas
- Šis ir PILNĪGI atšķirīgs no standarta "cookie banner" vai modal

**Article Reader Modal:**
- Rakstu atvēršana: fullscreen vai wide overlay (ne navigācija uz jaunu lapu)
- Layout: split 2 kolonnas — kreisajā: portrets + audio player; labajā: raksts
- Drop cap pirmajam raksta burtam (liels, serif)
- Multi-column teksts (2 cols desktop)
- Audio player: progress bar + laiks (MM:SS)
- Video chip poga augšā: "[🎥 video]" — papildu medijs
- Aizvēršana: × ikona augšējā stūrī

**Notes:** Izmanto ar `magazine_feed` layout. Monofonts body ir šī stila PARAKSTS — neaizstāt ar sans-serif vai serif. Stamp elementi = tikai desktop, hidden mobile. Audio gate = obligāts elements šim stilam.
