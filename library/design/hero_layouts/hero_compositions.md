# Hero Composition System

Katrs hero veidojas no **3 neatkarīgiem elementiem**:
1. `hero_pattern` — HTML struktūra (H1–H6 no section_patterns/hero_patterns.md)
2. `hero_layout` — telpisks izkārtojums (šis fails)
3. `hero_media` — vizuālais satura tips

Chief agent izvēlas visus 3 elementus neatkarīgi.

---

## HERO_LAYOUT opcijas (10)

### centered_stack
```
Struktūra: logo/badge → H1 → subtext → CTA → media zemāk
Pozīcija:  teksts vertikāli centrēts, plats sekcija
Izmanto:   SaaS MVP, klasisks startup landing, konversijas mērķis
Piemērs:   Vercel, Linear homepage
CSS hint:  text-align:center; max-width:680px; margin:0 auto;
```

### split_left_text
```
Struktūra: [teksts 50%] | [media 50%]
Pozīcija:  teksts kreisajā, attēls/video labajā
Izmanto:   produktu demonstrācija, pakalpojumi, agency
Piemērs:   Stripe, Intercom
CSS hint:  display:grid; grid-template-columns:1fr 1fr; align-items:center
```

### split_right_text
```
Struktūra: [media 50%] | [teksts 50%]
Pozīcija:  attēls/foto kreisajā, teksts labajā
Izmanto:   portfolio, personīgie zīmoli, fotogrāfi, viesnīcas
CSS hint:  display:grid; grid-template-columns:1fr 1fr; direction:rtl vai flex-row-reverse
```

### full_visual
```
Struktūra: pilnekrāna fons (100vw × 100vh) ar nelielu tekstu apakšā vai vidū
Pozīcija:  media aizpilda visu ekrānu, teksts overlay (mazsvarīgs)
Izmanto:   luxury brands, tūrisms, fotogrāfija, gastronomija
CSS hint:  position:relative; min-height:100vh; background-size:cover
```

### overlay_text
```
Struktūra: pilnekrāna media (foto/video) + teksts ar tumšu overlay
Pozīcija:  teksts centrēts vai apakšā uz fona
Izmanto:   editorial, kino, notikumi, sporta, reklāmas kampaņas
CSS hint:  ::after { background:rgba(0,0,0,0.45); } teksts z-index:2
```

### minimal_center
```
Struktūra: TIKAI teksts centrēts, nav vizuālā medija
Pozīcija:  virsraksts + subtext + CTA — gaiss apkārt
Izmanto:   B2B SaaS, agency manifestos, luxury fintech
Piemērs:   Notion, Craft docs, Linear
CSS hint:  padding:160px 24px; max-width:560px; margin:0 auto
```

### product_focus
```
Struktūra: teksts augšā (centrs) → produkta attēls/UI screenshot apakšā (lielāks)
Pozīcija:  hero ir showcase — produkts dominē (hero/mockup ratio: 40/60)
Izmanto:   app landing, SaaS ar vizuālu UI, plugin, rīki
Piemērs:   Figma, Framer, Notion
CSS hint:  .hero__media { max-width:900px; margin:0 auto; transform:perspective(1200px) rotateX(8deg) }
```

### editorial_fullscreen
```
Struktūra: raksts/virsraksts ļoti liels (display: 80–120px), horizontāls scroll vai pilns ekrāns
Pozīcija:  teksts IS vizuāls elements, media sekundārs vai nav
Izmanto:   žurnāli, neo brutalist, agency, fashion brands
Piemērs:   Awwwards winners, editorial publications
CSS hint:  font-size:clamp(60px,8vw,120px); letter-spacing:-0.03em; line-height:0.95
```

### grid_collage
```
Struktūra: CSS grid no vairākām bildēm + teksts iekš grid
Pozīcija:  bento/masonry layout — bildes + teksts kā grid elementi
Izmanto:   portfolio, galerijas, multi-product showcase, wedding/event
CSS hint:  display:grid; grid-template-columns:repeat(4,1fr); grid-template-rows:repeat(2,200px)
           ar dažādiem grid-column/row span vērtībām
```

### video_background
```
Struktūra: autoplay HTML5 video kā fons (loop, muted, playsinline) + teksts overlay
Pozīcija:  video 100vw × 100vh, teksts centrēts vai apakšā
Izmanto:   sporta zīmoli, notikumi, automobiļi, luxury lifestyle
CSS hint:  <video autoplay muted loop playsinline> + position:absolute; inset:0; object-fit:cover
```

---

## HERO_MEDIA opcijas (5)

| Kods | Apraksts | Izmantošana |
|------|----------|------------|
| `image` | Viens statisks attēls (foto, ilustrācija) | Vispārīgs |
| `video` | HTML5 video vai YouTube iframe bez controls | Sporta, lifestyle, events |
| `3d_model` | Three.js / model-viewer WebGL objekts | Tech, produkti, luxury |
| `collage` | 3–6 attēli CSS/JS animācijā | Portfolio, fashion, wedding |
| `animated_illustration` | SVG vai Lottie animācija | SaaS, fintech, edtech |

---

## Izvēles noteikumi

### hero_layout ← style un blueprint signāli:
```
STYLE ∈ (luxury_editorial, narrative_cinematic) → full_visual VAI overlay_text
STYLE ∈ (minimal_saas, system_dashboard)        → minimal_center VAI product_focus
STYLE ∈ (dark_tech)                             → product_focus VAI grid_collage
STYLE ∈ (neo_brutalist)                         → editorial_fullscreen
STYLE ∈ (organic_brand)                         → centered_stack VAI split_left_text
blueprint.industry ∈ (photo/event/sport)        → overlay_text VAI video_background
blueprint.industry ∈ (portfolio/agency)         → editorial_fullscreen VAI grid_collage
blueprint.product_visual === true               → product_focus VAI split_left_text
blueprint.conversion_priority === HIGH          → centered_stack (teksts fokuss)
```

### hero_media ← hero_layout un saturs:
```
hero_layout ∈ (full_visual, overlay_text, video_background) → video VAI image
hero_layout === product_focus                               → image (UI screenshot/mockup)
hero_layout === grid_collage                                → collage
hero_layout === minimal_center                              → nav media
hero_layout === editorial_fullscreen                        → nav media VAI animated_illustration
blueprint.wow_factor === HIGH + blueprint.tech_heavy        → 3d_model
blueprint.industry ∈ (sport/event/lifestyle)                → video
```

---

## HERO COMPOSITION output formāts

```
HERO:
  pattern:  H[N]           ← no section_patterns/hero_patterns.md
  layout:   [nosaukums]    ← no šī faila
  media:    [tips]         ← image / video / 3d_model / collage / animated_illustration
```

---

## Kombināciju piemēri

| Projekts | pattern | layout | media |
|---------|---------|--------|-------|
| Luxury watches | H6 | full_visual | image |
| SaaS landing | H1 | product_focus | image |
| Sport/events | H4 | overlay_text | video |
| Agency portfolio | H6 | editorial_fullscreen | — |
| Wellness brand | H2 | split_left_text | collage |
| Tech AI tool | H3 | minimal_center | animated_illustration |
| Photography | H5 | grid_collage | collage |
| Neo brutalist | H4 | editorial_fullscreen | — |
