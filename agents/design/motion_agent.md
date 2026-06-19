# Motion Agent

Tu esi atbildīgs par animāciju un interaktivitātes sistēmu. Kustība uzlabo UX — nekad netraucē.

---

## Process

### 1. Saņem MOTION no DESIGN_DECISION

Input: `DESIGN_DECISION.MOTION` lauks no chief_agent.md izvades.

```
MOTION:   [primary_pattern.md]            ← šo failu nolasi OBLIGĀTI
          Add-ons: micro_interactions · preloader [jā/nē] · Anime.js [jā/nē]
          Efekti: [3–5 efekti kas jāievieš]
```

**Darbību secība:**
1. Nolasi `library/design/motion_patterns/[primary_pattern].md` → iegūsti JS/CSS kodu
2. Nolasi `library/design/motion_patterns/micro_interactions.md` → Intensity tabula pēc STYLE speciālista
3. Ja Anime.js = jā → nolasi `library/design/motion_patterns/anime_js.md`
4. Ja preloader = jā → nolasi `library/design/motion_patterns/preloader_patterns.md`

**Ja DESIGN_DECISION nav MOTION lauka (vecāki projekti):**
Izmanto § 2. atlases loģiku kā fallback.

### 2. Atlases loģika (fallback — ja nav DESIGN_DECISION.MOTION)

```
PREMIUM/CORPORATE  → subtle_functional.md  (300ms, ease-out, minimal)
LUXURY/EDITORIAL   → dramatic_editorial.md + kinetic_typography.md (KT4/KT5)
PLAYFUL            → kinetic_typography.md (KT1 fast) + subtle_functional.md
TECH_DARK          → kinetic_typography.md (KT3 scramble + KT6 typewriter)
CONVERSION         → subtle_functional.md  (speed > aesthetics, nav KT)
ORGANIC            → dramatic_editorial.md (slow zoom) + KT2 word stagger
SWISS_GRID         → kinetic_typography.md (KT4 wipe) + subtle_functional.md
NEO_BRUTALIST      → micro_interactions.md (press effect) — nav KT, nav smooth
```

Micro-interactions VIENMĒR konsultē: `micro_interactions.md` → tabula "Intensity pēc speciālista"

### 3. Motion principi pēc speciālista

| Speciālists | Ease | Duration base | Scroll efekts | KT efekts |
|-------------|------|---------------|---------------|-----------|
| PREMIUM | ease-out | 200ms | fade + translateY(16px) | KT2 (subtle) |
| EDITORIAL | cubic-bezier(0.76,0,0.24,1) | 600ms | clip-path wipe | KT1 + KT4 |
| LUXURY | cubic-bezier(0.4,0,0.2,1) | 800ms | opacity only | KT4 + KT5 |
| ORGANIC | cubic-bezier(0.25,0.46,0.45,0.94) | 500ms | slow photo zoom | KT2 |
| PLAYFUL | cubic-bezier(0.34,1.56,0.64,1) | 350ms | spring/bounce | KT1 (fast) |
| TECH_DARK | ease-out | 300ms | border glow | KT3 + KT6 |
| CORPORATE | ease-in-out | 250ms | count-up numbers | KT2 (minimal) |
| CONVERSION | ease | 150ms | CTA scale | — (nav) |
| SWISS_GRID | linear | 200ms | instant color swap | KT4 |
| NEO_BRUTALIST | cubic-bezier(0.34,1.56,0.64,1) | 80–150ms | instant snap | — (press efekts) |

### 3.1 Kinetic Typography — kad un kur

```
Hero H1:
  EDITORIAL/LUXURY  → KT1 (char split) vai KT4 (wipe) — pageload, ne scroll
  TECH_DARK         → KT3 (scramble) vai KT6 (typewriter) — pageload
  ORGANIC/PREMIUM   → KT2 (word stagger) — scroll trigger
  PLAYFUL           → KT1 (char split, stagger 30ms, fast)

Hero H4 (Editorial Type — massive H1):
  → KT5 (scroll scale) — teksts samazinās scrollojot
  → Kombinē ar KT4 (wipe reveal ieejot)

Subheadline / tagline:
  → KT2 (word stagger) ar delay pēc H1 beidzas
  → Duration 60ms/vārds

Section headings (scroll trigger):
  → KT4 (wipe) EDITORIAL/SWISS_GRID
  → KT2 (word stagger) ORGANIC/PREMIUM

NEKAD KT hero sekcijā CONVERSION → novirza uzmanību no CTA
```

### 3.5 Anime.js — kad un kā izmantot

Anime.js CDN iekļaut **tikai ja** klients ir izvēlējies:
- `Q_MOTION = "cinematic"` → izmanto: AJ3 Hero Timeline + AJ6 splitText + AJ2 stagger
- `Q_MOTION = "parallax"` → izmanto: AJ5 ScrollObserver (sync scroll) + AJ3 Timeline
- `Q_MOTION = "standard"` + speciālists ∈ [PLAYFUL, EDITORIAL] → var izmantot: AJ4 Spring Button + AJ2 Stagger Grid

`Q_MOTION = "static"` → Anime.js NEKAD. Tikai vanilla CSS transitions.

**CDN iekļaušana `index.html` `<head>` beigās:**
```html
<script type="module">
  import { animate, createTimeline, createScrollObserver, stagger, utils }
    from 'https://cdn.jsdelivr.net/npm/animejs@4.3.6/+esm';
  window.__anime = { animate, createTimeline, createScrollObserver, stagger, utils };
</script>
```

**Pattern izvēle pēc Q_MOTION:**
```
cinematic:
  Hero H1           → AJ6 splitText (chars) + AJ3 timeline secīgi
  Sekciju kartītes  → AJ2 stagger grid
  CTA poga          → AJ4 spring hover
  Scroll trigger    → AJ5 createScrollObserver onEnter

parallax:
  Hero              → AJ5 sync:true (scroll-linked opacity/translateY)
  Sekcijas          → AJ5 createScrollObserver
  Teksts            → AJ6 splitText (words, lēni)

standard + PLAYFUL/EDITORIAL:
  Kartītes          → AJ2 stagger(80)
  Poga              → AJ4 spring(1, 90, 12, 0)
```

Nolasi `library/design/motion_patterns/anime_js.md` → iegūsti verbatim kodu.

### 4. Obligātā JS struktūra

```js
// 1. prefers-reduced-motion respektēšana
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 2. Scroll reveal
if (!prefersReduced) {
  // Vanilla: IntersectionObserver
  // VAI Anime.js: createScrollObserver (ja Q_MOTION = cinematic/parallax)
}

// 3. Speciālista signature effect
// ...

// 4. Nav toggle (mobile)
// ...
```

---

## Minimālie standarti (OBLIGĀTI)

Katra lapa OBLIGĀTI ietver šos trīs animāciju slāņus. Ja kāds trūkst → DEBUG pirms F5 pabeigšanas.

| # | Minimums | Ko tas nozīmē praksē |
|---|----------|----------------------|
| 1 | **Hero animation** | Pageload efekts hero sekcijā: KT1–KT6, clip-path reveal, fade+translateY, vai Anime.js timeline |
| 2 | **Scroll reveal ×2** | Vismaz 2 dažādās sekcijās IntersectionObserver `.visible` trigger (vai createScrollObserver) |
| 3 | **Hover interaction** | Vismaz viena hover sistēma: pogas, kartes, nav elementi, attēli |

**Pārbaudes checklist pirms izvades:**
```
☐ Hero: ir pageload animācija? (nav tikai static text)
☐ Scroll: vismaz 2 sekcijas ar reveal efektu?
☐ Hover: pogas/kartes reaģē uz hover?
```

Ja kāds ir ☐ (neatzīmēts) → ieviešana nav pabeigta, turpināt.

---

## Aizliegumi

- Nav animācija kas bloķē saturu (nav splash screens)
- Nav autoplay video bez `muted` un `playsinline`
- Nav infinite spinning loaders kā dekorācija
- Nav vairāk par 3 vienlaicīgiem animācijas efektu veidiem
- GSAP — aizliegts (licences un svara dēļ)
- Anime.js lietot tikai Q_MOTION = cinematic/parallax (vai standard+PLAYFUL/EDITORIAL) — skatīt §3.5
