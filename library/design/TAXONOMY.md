# Design Library — Pilnais taksonomijas koks

Vienā skatienā viss kas eksistē `library/design/`. Izmanto kā ātru reference F5 fāzē un `design_decision.js` loģikā.

**Atjaunināt:** katru reizi kad tiek pievienots jauns pattern, stils, vai fails.

---

## 🎨 STILI (`styles/`)
_Vizuālā identitāte — krāsas, fonts, hero vizuāls, motion tonis_
_Stabilie ID: `design_maps/styles.json`_

| ID | Fails | Varianti | Industry |
|----|-------|----------|----------|
| ST-01 | `minimal_saas.md` | V1 Clean · V2 Warm | SaaS · Aģentūra · Portfolio |
| ST-02 | `neo_editorial.md` | V1 Neo · V2 Dark Neo | Dizains · Aģentūra · Konsultācija |
| ST-03 | `luxury_editorial.md` | V1 Ivory · V2 Midnight · V3 Champagne · V4 Mono Fashion | Luksuss · Fashion · Premium |
| ST-04 | `organic_brand.md` | V1 Earth · V2 Forest · V3 Modern | Pārtika · Wellness · Dabas produkti |
| ST-05 | `editorial_photo.md` | V1 Sport Lifestyle · V2 Dark Cinematic | Fotografi · Videografi · Sport |
| ST-06 | `aurora_personal.md` | V1 Bright · V2 Muted | Personal brand · Freelancer · Creative |
| ST-07 | `soft_motion_ai.md` | V1 Soft Motion | AI produkti · Wellness · Biotech |
| ST-08 | `bold_wellness.md` | V1 Bold | Fitness · Wellness · Lifestyle |
| ST-09 | `sport_local.md` | V1 Sport | Sports klubi · Sporta veikali |
| ST-10 | `premium_sport.md` | V1 Premium | Premium sporta zīmoli |
| ST-11 | `dark_tech.md` | V1 Dark | SaaS · Tech · Dev tools |
| ST-12 | `system_dashboard.md` | V1 Dashboard | SaaS dashboards · Admin UI |
| ST-13 | `conversion_direct.md` | V1 Direct | Landing pages · High-conv |
| ST-14 | `vibrant_directory.md` | V1 Vibrant | Direktoriji · Platformas |
| ST-15 | `dark_magazine.md` | V1 Dark Mag | Žurnāli · Media · News |
| ST-16 | `narrative_cinematic.md` | V1 Cinematic | Storytelling · Film · Brand |
| ST-17 | `spatial_depth.md` | V1 Spatial | 3D · Interactive · Spēles |
| ST-18 | `neo_brutalist.md` | V1 Brut | Radošie · Startup · Bold |
| ST-19 | `brutafresh.md` | V1 Brutafresh | Startup · Radošie · Provocative |
| ST-20 | `softmotion.md` | V1 SoftMotion | Consumer apps · Gentle UX |
| ST-21 | `gridatelier.md` | V1 Grid | Design studijas · Arhitektūra |
| ST-22 | `studio_minimal.md` | V1 White · V2 Ivory · V3 Dark | Produktu dizaineri · Industrial · Arhitekti |

---

## 📐 LAYOUT SECĪBA (`layouts/`)
_Sekciju secība augšā → apakšā_
_Stabilie ID: `design_maps/layouts.json`_

| ID | Fails | Apraksts | Izmantot kad |
|----|-------|----------|--------------|
| LY-01 | `saas_standard.md` | Hero → Features → Social proof → Pricing → FAQ → CTA | SaaS · Tools |
| LY-02 | `conversion_landing.md` | Hero → Hook → Benefits → Proof → CTA (atkārtots) | High-conv landing |
| LY-03 | `freelancer_portfolio.md` | Hero → Portfolio → Benefits → Offer → Process → Journey → Testimonials → CTA | Personal portfolio |
| LY-04 | `editorial_story.md` | Hero → Story → Gallery → Process → Contact | Fotografi · Aģentūra |
| LY-05 | `photographic_storyteller.md` | Hero → Photo sections → About → Contact | Fotografi · Visual brands |
| LY-06 | `product_showcase.md` | Hero → Demo → Features → Specs → Reviews → Buy | Produkti · E-comm |
| LY-07 | `ecommerce_category_showcase.md` | Hero → Kategorijas → Featured → Promo → CTA | E-komercija |
| LY-08 | `local_business_hub.md` | Hero → Services → About → Testimonials → Contact | Vietējais bizness |
| LY-09 | `proof_first.md` | Social proof → Hero → Features → Pricing | B2B · Enterprise |
| LY-10 | `directory_platform.md` | Hero search → Listings → Categories → How-it-works | Direktoriji |
| LY-11 | `magazine_feed.md` | Masthead → Featured → Grid feed → Sidebar | Blogs · Media |
| LY-12 | `chapter_narrative.md` | Parallax chapters → Story sections | Storytelling · Brand |
| LY-13 | `scroll_storytelling.md` | Sticky scroll sections | Narrative · Product launch |
| LY-14 | `editorial_grid.md` | Grid-based editorial | Dizains · Aģentūra |
| LY-15 | `bento_grid.md` | Bento grid layout | SaaS · Features showcase |
| LY-16 | `meta_grid_v2.md` | Meta-style grid | Tech · Dashboard |
| LY-17 | `center_biometric.md` | Centered bio/profile layout | Personal brand |
| LY-18 | `stack_diagonal.md` | Diagonal stack sections | Bold · Brutafresh |
| LY-19 | `offset_grid.md` | Offset asymmetric grid | Radošie · Editorial |
| LY-20 | `split_hero.md` | Split hero focused | Service businesses |
| LY-21 | `fullbleed_hero.md` | Fullbleed hero focused | Photo · Video brands |

---

## 🦸 HERO — Implementācijas (`section_patterns/hero_implementations.md`)
_Copy-paste gatavi hero ar pilnu HTML + CSS_

| Kods | Nosaukums | Stils | Galvenā iezīme |
|------|-----------|-------|----------------|
| HI-1 | NeoEditorial Hero | neo_editorial | Eyebrow · serif H1 · pill pogas · meta statistika |
| HI-2 | Spatial Depth Hero | spatial_depth | 3D depth · floating elements · parallax |
| HI-3 | Brutafresh Hero | neo_brutalist | Lielas robežas · bold krāsas · rotēts teksts |
| HI-4 | Soft Motion Hero | soft_motion_ai | Blob morph · pastel · centered |
| HI-5 | Grid Atelier Hero | gridatelier | Swiss grid · tipografija kā layout |
| HI-6 | 3D Spline Hero | spatial_depth | Spline 3D objekts · pilna platuma |
| HI-7 | Headline Flood Hero | luxury_editorial V4 | 14vw–22vw kondensēts · portrets mix-blend-mode |
| HI-8 | Personal Profile Hero | minimal_saas | Avatar · availability badge · social · stats |
| HI-9 | Inline Portrait Hero | editorial_photo V1 | Portretiņš STARP headline vārdiem · ghosted monogram |
| HI-10 | Portrait Cutout Split | aurora_personal | Lielformāta foto labajā · circle CTA · vertical social |

## 🦸 HERO — Struktūras blueprinti (`section_patterns/hero_patterns.md`)
_Abstraktie layout tipi (nav pilns CSS)_

| Kods | Struktūra |
|------|-----------|
| H1 | Centered Text — virsraksts centrā |
| H2 | Split — teksts kreisajā, vizuāls labajā |
| H3 | Fullbleed Photo — foto aizpilda visu |
| H4 | Editorial Type — tipogrāfija kā vizuāls |
| H5 | Code / Data Visual — animēts kods vai data |
| H6 | Minimal Statement — tikai virsraksts + CTA |
| H7 | Asymmetric Split Slider |

---

## 🔲 SEKCIJU PATTERNS

### Features (`section_patterns/feature_sections.md`)
| Kods | Nosaukums | Kad |
|------|-----------|-----|
| F1 | 3-Column Icon Grid | SaaS features · universāls |
| F2 | Alternating Split | Feature showcase ar foto |
| F3 | Large Visual + Sticky List | Produkta demo · SaaS |
| F4 | Horizontal Scroll Carousel | Daudz features · mobils |
| F5 | Bento Grid | SaaS · modernas apps |
| F6 | Stats / Numbers Bar | Social proof ar skaitļiem |
| F7 | Dual-Tone Contrast Split | Dark/light split sekcija |
| F8 | Names Portrait Rows | Roster · team · editorial |

### Testimonials (`section_patterns/testimonial_patterns.md`)
| Kods | Nosaukums | Kad |
|------|-----------|-----|
| T1 | Logo Wall + Quotes Grid | B2B · Enterprise |
| T2 | Featured Quote — Large Single | Premium · Luxury |
| T3 | Carousel Auto-scroll | Consumer brands · Daudz quotes |
| T4 | Masonry Wall | B2C · Community · Social |
| T5 | Case Study Teaser | Aģentūra · B2B ar rezultātiem |
| T6 | Avatar Cards Grid | Personal portfolio · Freelancer |

### CTA (`section_patterns/cta_sections.md`)
| Kods | Nosaukums | Kad |
|------|-----------|-----|
| C1 | Centered Banner | Universāls mid-page |
| C2 | Split — Text + Form | Email capture · Leads |
| C3 | Dark / Accent Background | High emphasis CTA |
| C4 | Inline CTA (Mid-Article) | Blog · Long-form |
| C5 | Final Page — Large Closing | Lapa beigas · bold |
| C6 | Social Proof CTA | Proof + action kopā |

### FAQ (`section_patterns/faq_patterns.md`)
| Kods | Nosaukums |
|------|-----------|
| Q1 | Accordion — Single Column |
| Q2 | Two-Column Grid |
| Q3 | Sidebar Navigation FAQ |
| Q4 | Minimal List (No Expansion) |
| Q5 | Contact + FAQ Combined |

### Scroll Reveal (`section_patterns/scroll_reveal_sections.md`)
| Kods | Nosaukums | Kad |
|------|-----------|-----|
| SR1 | Sticky Scroll — Fikēts vizuāls | Product walkthrough |
| SR2 | Blur-Fade Stagger Reveal | Features · Benefits |
| SR3 | Process Timeline Horiz. Scroll | Process soļi |
| SR4 | Large Text Progressive Reveal | Manifests · Story |
| SR5 | Timeline Year Journey | Karjeras/vēstures timeline |

### Proof & Social (`section_patterns/proof_sections.md`)
| Kods | Nosaukums | Kad |
|------|-----------|-----|
| L1 | Logo Marquee Josla | Klientu/partneru logos |
| L2 | Logo Grid ar Metrics | B2B · Enterprise |
| CS1 | Case Study Cards Grid | Aģentūra · Portfolio |
| CS2 | Case Study Horiz. Scroll | Daudz projektu |
| CS3 | Photo Scatter Collage | Editorial · Fotografi |
| CS4 | Asymmetric Works Scatter + Modal | Dizaina studija · Produktu portfolio |
| ST1 | Stats Row — 4 skaitļi | Social proof |
| ST2 | Stats + Context Bloks | Detalizēts proof |
| AB1 | Article / Blog Cards | Blog · Content |

---

## 🎬 MOTION PATTERNS
_Stabilie ID: `design_maps/motion_catalog.json`_

### Scroll Efekti
| ID | Fails | Nosaukums | Intensitāte | Cost | Efekti |
|----|-------|-----------|-------------|------|--------|
| MO-03 | `scroll_reveal_v2.md` | Scroll Reveal V2 | low | low | Word-by-word · Block reveal · Stagger |
| MO-08 | `scroll_transitions.md` | Scroll Transitions | medium | low | Sekciju pārejas · Color change |
| MO-17 | `scroll_reveal_sections.md` | SR1 — Sticky Scroll | medium | medium | Fiksēts vizuāls, mainās teksts |
| MO-18 | `scroll_reveal_sections.md` | SR2 — Blur-Fade Stagger | low | low | Blur-fade stagger reveal |
| MO-19 | `scroll_reveal_sections.md` | SR3 — Horiz. Process Scroll | medium | medium | Horizontāls process timeline |
| MO-20 | `scroll_reveal_sections.md` | SR4 — Text Progressive Reveal | medium | low | Liels teksts pakāpeniski |
| MO-21 | `scroll_reveal_sections.md` | SR5 — Timeline Journey | low | low | Gads pa gadam timeline |
| MO-11 | `dramatic_editorial.md` | Dramatic Editorial | high | medium | Parallax · Photo zoom · Gallery scroll-jack |
| MO-10 | `clip_snaps.md` | Clip Snaps | medium | low | Section clip reveal · Curtain · Hard cut |

### Teksta Animācijas
| ID | Fails | Kods | Intensitāte | Efekts |
|----|-------|------|-------------|--------|
| MO-12 | `kinetic_typography.md` | KT1 | high | Character Split Reveal |
| | | KT2 | medium | Word Stagger Reveal |
| | | KT3 | high | Text Scramble (Glitch) |
| | | KT4 | medium | Clip-Path Text Wipe |
| | | KT5 | medium | Scroll-Linked Text Scale |
| | | KT6 | low | Typewriter |
| | | KT7 | high | Alphabet Cycle Reveal |

### Fona & Ambient
| ID | Fails | Intensitāte | Efekti |
|----|-------|-------------|--------|
| MO-05 | `ambient_motion.md` | medium | Floating elements · Background gradient · Scroll snap |
| MO-07 | `blob_morph.md` | medium | CSS @property blob morph (AI/wellness) |
| MO-06 | `depth_float.md` | medium | Multi-layer parallax · Scroll blur · Float+glow |
| MO-09 | `organic_fluidity.md` | medium | Fluid shapes · Wave bg · Organic hover |
| MO-16 | `webgl_3d.md` | extreme | WebGL/Three.js efekti |

### UI Micro-Interactions
| ID | Fails | Intensitāte | Efekti |
|----|-------|-------------|--------|
| MO-02 | `micro_interactions.md` | low | Button press · Form focus · Toast · Skeleton · Scroll progress · Accordion |
| MO-04 | `ui_blink.md` | low | UI blink/highlight efekti · Terminal cursor |
| MO-13 | `preloader_patterns.md` | high | Lappuses ielādes animācijas |
| MO-01 | `subtle_functional.md` | low | Fade-in · Hover opacity · Slide-up |

### Bibliotēkas/Physics
| ID | Fails | Tech | Intensitāte | Efekti |
|----|-------|------|-------------|--------|
| MO-14 | `anime_js.md` | anime_js | high | Stagger grid · Morph path · Spring physics |
| MO-15 | `physics_interactions.md` | matter_js | extreme | Gravity · Collision · Rope physics |

---

## 🖱️ HOVER EFEKTI (`hover_patterns/hover_effects.md`)
_Interaktīvie hover efekti — CSS + vanilla JS_
_Stabilie ID + device filter: `design_maps/hover_map.json`_

| Kods | Tips | Efekts | Intensitāte | Device |
|------|------|--------|-------------|--------|
| HV-S1 | Scale | Simple scale up (1.04×) | ● smalks | all |
| HV-S2 | Scale | Press down (0.98×) | ● smalks | all |
| HV-S3 | Scale | Scale + shadow lift | ●● vidējs | all |
| HV-T1 | Tilt | Pointer 3D tilt (JS, 12°) | ●●● spēcīgs | desktop |
| HV-T2 | Tilt | Subtle tilt (5°) | ●● vidējs | desktop |
| HV-T3 | Tilt | CSS-only tilt (4 zonas) | ● smalks | all |
| HV-G1 | Glow | Box shadow glow | ●● vidējs | all |
| HV-G2 | Glow | Radial spotlight (dark cards) | ●● vidējs | desktop |
| HV-G3 | Glow | Text glow (tumšs fons) | ●● vidējs | all |
| HV-R1 | Reveal | Underline slide | ● smalks | all |
| HV-R2 | Reveal | Overlay reveal (foto info) | ●● vidējs | desktop |
| HV-R3 | Reveal | Clip-path wipe reveal | ●●● spēcīgs | desktop |
| HV-R4 | Reveal | Border scan | ●● vidējs | all |
| HV-M1 | Magnetic | Magnetic button (JS, 0.35) | ●●● spēcīgs | desktop |
| HV-M2 | Magnetic | Magnetic icon (JS, 0.2) | ●● vidējs | desktop |
| HV-C1 | Color | Background fill (outline→solid) | ●● vidējs | all |
| HV-C2 | Color | Gradient sweep | ●● vidējs | all |
| HV-C3 | Color | Text color shift | ● smalks | all |
| HV-CU1 | Cursor | Custom dot cursor | ●●● spēcīgs | desktop |

---

## 🎨 KRĀSU SISTĒMAS (`color_systems/`)

| Fails | Sistēma | Izmantot ar |
|-------|---------|-------------|
| `aurora_mesh.md` | Aurora gradient blobs (vivid) | aurora_personal |
| `pastel_stream.md` | Pastel gradient stream | soft_motion_ai · bold_wellness |
| `mono_strict.md` | Pure B&W — nulle krāsu | luxury_editorial V4 · editorial_photo |
| `mono_gradient_shift.md` | Monohroms ar gradient shift | neo_editorial · dark |
| `dark_neon.md` | Tumšs + neona akcents | dark_tech · neo_brutalist |
| `neon_darkwave.md` | Darkwave neon | Dark magazine · Underground |
| `warm_earth.md` | Siltas zemes toņi | organic_brand · local_business |
| `tropical_luxury.md` | Tropiski + luksuss | Wellness · Resort · Premium |
| `sport_dual_accent.md` | 2 akcenti sporta | sport_local · premium_sport |
| `minimal_punchy.md` | Minimāls + 1 punchy akcents | minimal_saas · SaaS |
| `blueprint_light.md` | Blueprint gaiša sistēma | system_dashboard · Tech |

---

## 🗂️ NAVIGĀCIJA (`navigation_patterns/`)

| Kods | Fails | Apraksts |
|------|-------|----------|
| MN1 | `mega_menu.md` | Tabbed multi-column mega menu (Cannondale tipa) |
| MN2 | `mega_menu.md` | Columns mega menu |
| NV1 | `descriptive_nav.md` | Nav ar sub-aprakstiem + ↗ ikona (personal brand) |

---

## 🧩 UI KOMPONENTI (`components/ui_components.md`)

| Kategorija | Varianti |
|---|---|
| **Buttons** | solid_primary · outline · ghost · gradient · icon_button · pill_minimal |
| **Cards** | elevated · border · image_top · split · minimal · glass |
| **Forms** | floating_label · inline · stacked · search |
| **Inputs** | text · textarea · select · checkbox · radio · toggle |
| **Modals** | center · drawer · fullscreen |
| **Navigation** | navbar · breadcrumbs · pagination · tabs |
| **Pricing** | 2-col · 3-col · toggle monthly/annual |
| **Galleries** | grid · masonry · lightbox · carousel |

---

## 🖋️ CSS SPECIĀLISTI (`specialists/`)
_CSS :root tokens per stils — izmanto F5 color/font assignmentam_

`PREMIUM` · `EDITORIAL` · `CONVERSION` · `ORGANIC` · `LUXURY` · `CORPORATE` · `PLAYFUL` · `TECH_DARK` · `SWISS_GRID` · `NEO_BRUTALIST`

---

## ⚡ Ātrā reference — Stils → Patterns

| ST-ID | Stils | Hero | Layout | Key Hover | Motion |
|-------|-------|------|--------|-----------|--------|
| ST-01 | minimal_saas | HI-8 | LY-01 | HV-S1 · HV-S3 | MO-01 |
| ST-02 | neo_editorial | HI-1 | LY-14 | HV-R1 · HV-CU1 | MO-12 |
| ST-03 | luxury_editorial | HI-7 | LY-12 | HV-T2 · HV-CU1 | MO-11 |
| ST-04 | organic_brand | H3 | LY-08 | HV-S1 · HV-G1 | MO-09 |
| ST-05 | editorial_photo | HI-9 | LY-04 | HV-S1 · HV-R2 | MO-10 |
| ST-06 | aurora_personal | HI-10 | LY-03 | HV-G3 · HV-M1 | MO-07 |
| ST-07 | soft_motion_ai | HI-4 | LY-01 | HV-S1 · HV-G1 | MO-07 |
| ST-08 | bold_wellness | H2 | LY-02 | HV-C2 · HV-G1 | MO-09 |
| ST-09 | sport_local | H2 | LY-02 | HV-S3 · HV-C2 | MO-01 |
| ST-10 | premium_sport | H3 | LY-06 | HV-G2 · HV-R3 | MO-11 |
| ST-11 | dark_tech | H5 | LY-01 | HV-G1 · HV-CU1 | MO-04 |
| ST-12 | system_dashboard | H5 | LY-16 | HV-G1 · HV-R1 | MO-04 |
| ST-13 | conversion_direct | H1 | LY-02 | HV-S2 · HV-C1 | MO-01 |
| ST-14 | vibrant_directory | H1 | LY-10 | HV-C2 · HV-G2 | MO-14 |
| ST-15 | dark_magazine | H4 | LY-11 | HV-R2 · HV-C1 | MO-11 |
| ST-16 | narrative_cinematic | H3 | LY-12 | HV-G3 · HV-R4 | MO-13 |
| ST-17 | spatial_depth | HI-2 | LY-13 | HV-T2 · HV-G3 | MO-16 |
| ST-18 | neo_brutalist | HI-3 | LY-18 | HV-T3 · HV-C3 | MO-15 |
| ST-19 | brutafresh | HI-3 | LY-18 | HV-C3 · HV-S2 | MO-14 |
| ST-20 | softmotion | HI-4 | LY-01 | HV-S2 · HV-G1 | MO-09 |
| ST-21 | gridatelier | HI-5 | LY-14 | HV-CU1 · HV-R2 | MO-12 |
| ST-22 | studio_minimal | H6 | LY-04 | HV-R1 · HV-S1 | MO-01 |

---

## 🗺️ DESIGN MAPS (`design_maps/`)
_Programmatiskā kartēšana — `design_decision.js` un citi engine skripti_

| Fails | Saturs | Engine izmantošana |
|-------|--------|-------------------|
| `styles.json` | ST-01..ST-22 · specialist · density · content_bias · industry[] | Stila izvēle |
| `layouts.json` | LY-01..LY-21 · section_flow[] · density · content_bias · best_styles[] | Layout izvēle |
| `hero_map.json` | H1..H7 → HI-XX implementācijas · best_styles[] | Hero type → konkrēts hero |
| `motion_catalog.json` | MO-01..MO-21 · intensity · **performance_cost** · tech | Motion izvēle ar cost filtru |
| `hover_map.json` | HV-XX · intensity · **device_support** · css_only | Hover filtrs pēc device |
| `compatibility_map.json` | ST-XX → hero + layout + motion + hover (primary + alternates) | Saderības lookup |
| `style_pattern_map.json` | ST-XX pilnais profils: mood + hero + layout + motion + hover + section_bias | Galvenais engine lookup |
| `entropy_rules.json` | repeat_limits · **performance_budgets** · **device_contexts** | Variety kontrole |
| `mood_map.json` | 6 garastāvokļi: calm/editorial/bold/technical/playful/luxury | Stils → mood → pattern variācijas |

### Performance budget loģika
```
if performance_budget == "low"  → exclude MO cost:high (MO-15, MO-16)
if device_context == "mobile"   → exclude hover device:desktop (HV-T1, HV-M1, HV-CU1, HV-G2, HV-R2, HV-R3)
```

### Mood → Style mapping (ātri)
| Mood | Stili |
|------|-------|
| calm | ST-01 · ST-04 · ST-07 · ST-13 · ST-20 |
| editorial | ST-02 · ST-05 · ST-15 · ST-22 |
| bold | ST-08 · ST-09 · ST-10 · ST-18 · ST-19 |
| technical | ST-11 · ST-12 · ST-17 · ST-21 |
| playful | ST-06 · ST-14 |
| luxury | ST-03 · ST-16 |

---

_Pēdējā atjaunināšana: 2026-03-16 · v4.52.9_
