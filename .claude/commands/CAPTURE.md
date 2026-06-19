/CAPTURE [URL vai "screenshot"] — Dizaina bibliotēkas atjaunināšana

Izmanto kad: atradis interesantu mājaslapu → vēlies analizēt un pievienot bibliotēkai.

**Ievades standarts (pilnais komplekts):**
1. `URL` — mājaslapas adrese (WebFetch HTML/CSS analīzei)
2. `Screenshots` — lapas vizuālie ekrānuzņēmumi (hero, feed, modalas, hover stāvokļi, detaļas)
3. `Tech stack + tagi` — Awwwards/Dribbble "built with" screenshot (krāsas, libs, kategoriju tagi)
4. `Keyframes` — CSS `@keyframes` kods no DevTools (F12 → Styles/Sources → kopēt animācijas)

Apstrāde pēc ievades tipa:
- **URL** → WebFetch: struktūra, krāsas, CSS/JS libs, @keyframes no HTML
- **Screenshots** → ko WebFetch nerāda: kolāžas, modal layout, hover vizuāls, stamp elementi
- **Tech tags** → Awwwards kategorijas → stilam; motion libs → motion failā
- **Keyframes** → tieši saglabāt `motion_patterns/` failā ar `Source:` un efekta aprakstu

Ja trūkst kāds no 4 → turpina ar pieejamajiem, bez jautājumiem.

**GitHub URL → īpaša apstrāde:**
Ja URL ir `github.com/[user]/[repo]` formāts → skatīt SOLIS 2-A (GitHub Pipeline).

---

## SOLIS 1 — Skenē bibliotēku (OBLIGĀTI PIRMS ANALĪZES)

Izpildi: `Glob pattern="library/design/**/*.md"` → iegūsti PILNU aktuālo failu sarakstu.

Saglabā atmiņā:
- Visas `library/design/` apakšmapes (tās ir kategorijas)
- Katrs .md fails katrā kategorijā (tie ir esošie pattern/stili/sistēmas)

**Bibliotēkas kategorijas mainās — neizmanto fiksētu sarakstu. Vienmēr skenē no jauna.**

---

## SOLIS 2 — Iepazīsti mājaslapu

Nolasi URL (WebFetch), apskati screenshot(us) un tech stack. Izvelc:

### SOLIS 2-A: GitHub URL Pipeline (tikai ja URL ir github.com)

**1. Konvertē URL uz raw failu ielādi:**
```
github.com/[user]/[repo]
  → raw.githubusercontent.com/[user]/[repo]/main/[fails]
  → raw.githubusercontent.com/[user]/[repo]/master/[fails]
```

**2. Mēģini iegūt šos failus secībā (WebFetch uz raw URL):**
- `index.html` → `src/index.html` → `public/index.html` → `demo/index.html`
- `style.css` → `styles.css` → `src/style.css` → `css/style.css` → `public/style.css`
- `README.md` → projekta konteksts, dizaina filozofija

**3. No iegūtā HTML izvelc:**
- `<link rel="stylesheet" href="...">` → ielādē arī tos CSS failus (ja raw URL pieejams)
- `<style>` bloki iekšā HTML → ekstraktē tieši
- Font imports (`@import url(...)`, Google Fonts `<link>`)
- JS bibliotēkas (`<script src="...">`) → vai ir animāciju libs (Three.js, Matter.js u.c.)

**4. No CSS failiem izvelc (augsta vērtība):**
```
@keyframes → tieši saglabāt motion_patterns/ failā (ar Source: github URL)
:root { --color-*, --bg-*, --accent-* } → krāsu sistēma
:root { --font-*, font-family } → tipogrāfija
display: grid + grid-template-columns → layout pattern
display: flex + flex-direction → layout pattern
transition, animation → motion tonis
```

**5. Novērtē projekta tipu:**
- Design system / UI library → meklē pattern variants, ne konkrētu dizainu
- Portfolio / landing page → pilna CAPTURE analīze kā parastu URL
- Component showcase → izvelc komponentu patterns (buttons, cards, nav) → iespējama jauna kategorija `component_patterns/`

**Pēc 2-A soļa → turpina ar SOLIS 3 (salīdzini ar bibliotēku) kā parastu URL.**

---

```
VIZUĀLS:
- Krāsu sistēma (fons, teksts, akcentu skaits un veids)
- Tipogrāfija (fontu nosaukumi, svars, tracking)
- Hero struktūra (split/centered/fullbleed/editorial/interactive)
- Animācijas (veids, ātrums, signature efekts)
- UI elementi (pogas, kartītes, nav stils)

STRUKTŪRA:
- Sekciju secība augšā → apakšā
- Unikālie layout elementi

TEHNOLOĢIJAS (ja redzamas):
- "Built with" sadaļa
- Font imports
- Animāciju bibliotēkas
```

---

## SOLIS 3 — Salīdzini ar KATRU bibliotēkas kategoriju

Pārbaudot KATRU skenēto kategoriju, jautā:

### Esošās kategorijas (pārbauda VISAS):

**`styles/`** — Vai šis vizuālais stils atbilst kādai esošai stilam?
- Ja jā → vai ir jauns variants? (3+ pazīmes atšķiras → jauns Variant N+1)
- Ja nē → pilnīgi jauns stils → jauns fails

**`layouts/`** — Vai sekciju secība atbilst kādam esošam layout?
- Ja jā → variants jau pastāv, nav ko pievienot
- Ja nē → jauns layout → jauns fails

**`section_patterns/`** — Vai hero/features/testimonials/cta/faq ir jauni pattern varianti?
- Kartē: H[N], F[N], T[N], C[N], Q[N]
- Jauns unikāls pattern → pievieno attiecīgajam failam

**`color_systems/`** — Vai ir unikāla krāsu sistēma?
- Piemērs: section-based color shifting, multi-accent ar kategorijām, gradient sistēma
- Ja jā un nav bibliotēkā → jauns color_systems fails

**`motion_patterns/`** — Vai ir jauns animācijas pattern?
- Jauns libs (GSAP aizliegts!), vanilla pattern, scroll efekts, kursoris
- Ja jā → pievieno attiecīgajam motion failam VAI jauns fails

**`[JAUNA KATEGORIJA]`** — Vai šis dizains satur kaut ko ko nevar ievietot nevienā kategorijā?
- Piemēri: navigation_patterns, pricing_patterns, form_patterns, interaction_patterns
- Ja jā → izveidot `library/design/[jauna-kategorija]/[nosaukums].md`

---

## SOLIS 4 — Lēmumu matrica

```
Vizuālais stils:
  ├── Sakrīt ar esošu stilu (>70%)  → GANDRĪZ IDENTISKS → pievieno Source piezīmē
  ├── 3+ atšķirīgas pazīmes        → JAUNS VARIANTS → pievieno ## Variant N+1
  └── Pilnīgi citāds tonis/tips    → JAUNS STILS → jauns styles/ fails

Layout:
  ├── Sekciju secība ≈ esoša       → SAKRĪT → piemin source esošajā failā
  └── Jauna sekciju kombinācija    → JAUNS LAYOUT → jauns layouts/ fails

Section pattern:
  ├── Atbilst H/F/T/C/Q kodam     → ESOŠS PATTERN → nav ko pievienot
  └── Unikāla struktūra           → JAUNS PATTERN → pievieno section_patterns/ failam

Krāsu sistēma:
  ├── Standarta 2-3 krāsu sistēma → NAV VĒRTS → izlaist
  └── Unikāls mehānisms           → JAUNA SISTĒMA → color_systems/ fails

Motion:
  ├── Standarta fade/slide        → NAV VĒRTS → izlaist
  └── Unikāls efekts/pattern      → PIEVIENOT → motion_patterns/ failam

Jauna kategorija:
  ├── Iekļaujas esošajās          → NAV VAJADZĪGS
  └── Pilnīgi jauna dimensija     → IZVEIDOT → library/design/[jauna-mape]/
```

---

## SOLIS 5 — Saglabāšana

Izpildi tikai tos soļus kas nepieciešami pēc Solis 4 lēmuma:

```
IF jauns stils variants  → Read attiecīgo styles/[fails].md → Edit (pievieno ## Variant N+1)
IF jauns stils           → Write library/design/styles/[jauns-nosaukums].md
IF jauns layout          → Write library/design/layouts/[jauns-nosaukums].md
IF jauns section pattern → Read attiecīgo section_patterns/[fails].md → Edit (pievieno)
IF jauna krāsu sistēma   → Write library/design/color_systems/[nosaukums].md
IF jauns motion pattern  → Read attiecīgo motion_patterns/[fails].md → Edit (pievieno)
IF jauna kategorija      → Write library/design/[jauna-mape]/[nosaukums].md
IF nav nekā jauna        → Paziņo: "Bibliotēka jau satur šo stilu/pattern"
```

Pēc saglabāšanas vienmēr: **atjaunini CHANGELOG.md** ar versiju.

---

## SOLIS 6 — Paziņojums

```
━━━ BIBLIOTĒKA ATJAUNINĀTA ━━━━━━━━━━━━━━━━━━━━━━━━━
📚 Stils:     styles/[fails].md       → [Jauns Variant N / Jauns stils / Identisks — izlaists]
📐 Layout:    layouts/[fails].md      → [Jauns / Esošs sakrīt / Izlaists]
🔲 Sections:  H[N] · F[N] · T[N]     → [Jauns pattern / Esošs]
🎨 Krāsas:    color_systems/[fails]   → [Jauns / Izlaists]
🎬 Motion:    motion_patterns/[fails] → [Jauns / Izlaists]
🆕 Jauns:     [jauna kategorija ja ir, citādi —]
🌐 Source:    [URL vai Screenshot datums]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

F5 automātiski izmantos jaunus variantus nākamajos projektos.
```

Pēc paziņojuma vienmēr ģenerē **Style DNA** un saglabā:

```
## SOLIS 6-B — Style DNA (vienmēr pēc SOLIS 6)

Kartē analīzes rezultātus uz Style DNA shēmu (library/design/style_dna_schema.md):

{
  "source": "[URL vai 'screenshot YYYY-MM-DD']",
  "captured_at": "[datums]",
  "style": "[atbilstošais styles/ fails]",
  "style_variant": "Variant N",
  "layout_type": "[atbilstošais layouts/ fails]",
  "section_order": ["hero", ...],
  "hero_type": { "pattern": "H[N]", "implementation": "HI-[N]", "layout_variant": "...", "media": "..." },
  "grid_system": { "feature_pattern": "F[N]", "density": "...", "rhythm": "..." },
  "motion_profile": { "primary": "...", "timing_preset": "...", "scroll_direction": "...", "has_preloader": bool, "has_custom_cursor": bool },
  "hover_profile": { "button": "HV-B[N]", "card": "HV-C[N]", "image": "HV-I[N]", "nav": "HV-N[N]" },
  "color_profile": { "mode": "light|dark", "bg_hex": "#...", "text_hex": "#...", "accent_hex": "#...", "accent_count": N },
  "typography_profile": { "heading_font": "...", "body_font": "...", "heading_style": "...", "size_scale": "...", "tracking": "..." },
  "unique_elements": ["..."],
  "library_additions": { "new_style": null, "new_layout": null, "new_section_patterns": [], "new_motion_patterns": [], "new_color_system": null }
}

Saglabā: Write library/design/style_dna/[source-slug].json
```

---

## Svarīgākie noteikumi

1. **Skenē bibliotēku KATRREIZ** — neizmanto fiksētu kategoriju sarakstu
2. **Nekopē dizainu** — apraksti lai varētu ģenerēt IEDVESMOTU variāciju
3. **Pārbaudi dublikātus** — ja >70% sakrīt ar esošu → pievieno tikai source piezīmē
4. **Jauna kategorija = vērtība** — ja atklāj pattern tipu kas neeksistē → izveido
5. **Stils ≠ Layout ≠ Motion ≠ Color** — katrs savā kategorijā, nekad sajaukt
6. **Bibliotēkas ceļi:** `AI_OS_2.0/library/design/[kategorija]/`
7. **Style DNA VIENMĒR** — katrs CAPTURE beidzas ar style_dna/[slug].json saglabāšanu
8. **Hover profils** — kartē vizuālos hover efektus uz HV-B[N]/HV-C[N]/HV-I[N]/HV-N[N] no entropy_rules.json
