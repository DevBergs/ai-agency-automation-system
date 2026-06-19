# Kā atjaunināt Design Library

Labākais rezultāts = **3 ievades vienlaicīgi**: URL + Screenshots + Source kods.
Katrs atklāj ko pārējie nevar.

---

## Ko katrs ievades veids atklāj

### 1. URL (WebFetch)
**Atklāj:** HTML struktūra, CSS klases, redzamais teksts, daļēji animāciju sākumstāvokļi
**Nevar:** Renderēt animācijas, redzēt hover stāvokļus, lazy-load saturu, iframe saturu

```
/CAPTURE https://example.com
```

Pietiek **tikai URL** ja:
- Lapa ir statiska vai simple
- Vajadzīga tikai krāsu/tipogrāfijas sistēma
- Layout struktūra ir skaidra no HTML

---

### 2. Screenshots
**Atklāj:** Ko lietotājs faktiski redz — kolāžas, modāli, hover stāvokļi, mobilā versija, animācijas gala pozīcija
**Nevar:** Parādīt kustību, transitioning stāvokļus

**Ko screenshotot:**
| Prioritāte | Ko tvert |
|------------|----------|
| Obligāts | Hero sekcija (pilna augstumā) |
| Obligāts | Feed/cards sekcija (ja ir) |
| Ieteicams | Modal/overlay (ja ir) |
| Ieteicams | Awwwards "built with" sadaļa — tech stack + tags |
| Izvēles | Mobile versija |
| Izvēles | Hover stāvokļi (F12 → Styles → :hov) |

**Awwwards screenshot** ir īpaši vērtīgs — satur:
- Tehnoloģiju steku (Vue.js, Next.js, GSAP u.c.)
- Kategoriju tagus (Parallax, Transitions, Storytelling...)
- Augstus standartu mājaslapa kvalitātei

---

### 3. Source kods (HTML/CSS kopija)
**Atklāj:** Precīzas animāciju sākumpozīcijas (inline `style=""`), sticky sekciju augstumi (`h-[220vh]`), CSS klašu nosaukumi (`.anim-word`, `.blur-fade-up`), preloader struktūra, font ielāde

**Kā iegūt:**
- DevTools → Ctrl/Cmd+A uz visa koda → Kopēt → ielīmēt čatā
- Vai specifiskas animācijas: DevTools Elements → labā klikšķis uz elementa → Copy → Copy outerHTML

**Ko meklēt source kodā:**

```
Animācijas sākumstāvokļi:
  style="opacity: 0; transform: translateY(30px);"
  class="scale-[0.08] opacity-0"

Scroll sekciju augstumi:
  style="height: 220vh"
  class="h-[160vh]"

Keyframe klases:
  .anim-word, .anim-text, .reveal, .blur-fade-up

Font ielāde:
  <link href="fonts/Druk.woff2">
  font-family: 'ABCDiatype'

Tech stack clues:
  <div id="__next">  ← Next.js
  <div id="app">     ← Vue/Nuxt
  data-v-XXXXXX      ← Vue scoped CSS
  class="tw-..."     ← Tailwind
```

---

### 4. Keyframes (CSS animāciju precīzas vērtības)
**Atklāj:** Precīzas `@keyframes` animācijas, `animation-timeline`, `cubic-bezier` vērtības
**Kā iegūt:** DevTools → F12 → Sources → Meklē `.css` failu → Ctrl+F `@keyframes`
Vai: Elements tab → Computed → Animations panel

---

## Kombinētā metode (ieteicamā)

```
IDEĀLS CAPTURE:
┌─────────────────────────────────────────────────────┐
│  1. URL           → struktūra, teksts, HTML          │
│  2. Screenshots   → vizuālais, stāvokļi, tech tags   │
│  3. Source kods   → animāciju sākumstāvokļi, klases  │
│  4. Keyframes     → precīzas CSS animācijas (izvēles)│
└─────────────────────────────────────────────────────┘
```

**Minimālais** (labs rezultāts): URL + 1-2 screenshots
**Optimālais** (labs pattern kods): URL + screenshots + source kods
**Maksimālais** (perfekts clone): visi 4

---

## Ko saglabāt kur

```
Vizuālais stils (krāsas + fonts + hero + motion tonis)
  → design_library/styles/[nosaukums].md

Sekciju secība (kādas sekcijas, kādā kārtībā)
  → design_library/layouts/[nosaukums].md

Sekcijas struktūra (hero H[N], features F[N], CTA C[N]...)
  → design_library/section_patterns/[tips].md  (pievienot esošajam)

Unikāla krāsu sistēma (section-shift, multi-accent, gradient sistēma)
  → design_library/color_systems/[nosaukums].md

Animācijas pattern (scroll efekts, preloader, kinetic typo...)
  → design_library/motion_patterns/[tips].md  (pievienot esošajam vai jauns fails)

Jauna kategorija (navigation, pricing, forms, interactions...)
  → design_library/[jauna-mape]/[nosaukums].md
```

**Nekad sajaukt** — stils ≠ layout ≠ motion. Katrs savā vietā.

---

## Dublikātu tests

Pirms rakstīt, pārbaudīt:

```
>70% sakrīt ar esošu stilu?   → pievieno Source piezīmē esošajā failā
3+ atšķirīgas pazīmes?        → jauns Variant N+1 esošajā failā
Pilnīgi citāds tonis/tips?    → jauns fails
```

**Pazīmes kas nošķir variantu:**
- Fonta tips (serif vs sans vs mono)
- Fona tonis (gaišs vs tumšs vs krāsains)
- Motion intensitāte (static vs subtle vs dramatic)
- Mērķauditorija (luxury vs conversion vs editorial)

---

## Bibliotēkas struktūra

```
design_library/
├── HOW_TO_CAPTURE.md          ← šis fails
│
├── styles/                    ← vizuālā identitāte
│   ├── minimal_saas.md
│   ├── organic_brand.md
│   ├── dark_tech.md
│   ├── luxury_editorial.md
│   ├── neo_brutalist.md
│   ├── conversion_direct.md
│   ├── vibrant_directory.md
│   ├── dark_magazine.md       ← south-by-locals
│   └── bold_wellness.md       ← drink.som
│
├── layouts/                   ← sekciju secība
│   ├── saas_standard.md
│   ├── conversion_landing.md
│   ├── editorial_story.md
│   ├── product_showcase.md
│   ├── magazine_feed.md       ← south-by-locals
│   └── scroll_storytelling.md ← drink.som
│
├── section_patterns/          ← H[N] F[N] T[N] C[N] Q[N]
│   ├── hero_patterns.md
│   ├── feature_sections.md
│   ├── testimonial_patterns.md
│   ├── cta_sections.md
│   └── faq_patterns.md
│
├── motion_patterns/           ← animāciju kods
│   ├── micro_interactions.md
│   ├── subtle_functional.md
│   ├── organic_fluidity.md
│   ├── dramatic_editorial.md  ← logo emerge, scroll-driven, blur-fade-up
│   ├── kinetic_typography.md  ← KT1–KT6 + overflow clip variant
│   └── preloader_patterns.md  ← PL1 digit slot, PL2 logo, PL3 bar
│
└── color_systems/             ← unikālas krāsu mehānikas
    ├── dark_neon.md
    ├── warm_earth.md
    └── tropical_luxury.md
```

---

## Svarīgākie noteikumi

1. **Nekopē dizainu** — apraksti lai varētu ģenerēt IEDVESMOTU variāciju
2. **Skenē bibliotēku pirms analīzes** — `Glob pattern="design_library/**/*.md"` — kategorijas mainās
3. **Source kods > URL** animācijām — inline style un CSS klases parāda precīzās vērtības
4. **Awwwards screenshot** = ātrākais ceļš pie tech stack + quality signal
5. **Pēc saglabāšanas vienmēr** atjaunināt `CHANGELOG.md`
6. **Anketas sinhronizācija** — jauns stils → pārbaudīt `app/app.js` CHIP_HINTS mapingu
