# Layout: Photographic Storyteller

**Apraksts:** Fotogrāfija IR navigācija. Attēli kalpo kā stāstījuma punkti — lietotājs scrollo cauri vizuālam ceļojumam, nevis cauri sekcijām.
**Stilu saderība:** luxury_editorial (V3) · organic_brand · tropical_luxury krāsu sistēma
**Izmantošana:** Luxury resorts · Travel brands · Architectural studios · Experiential services

> **NOTEIKUMS:** Layout nosaka SEKCIJU SECĪBU. Katras sekcijas vizuāls, krāsas, fonts — tas ir STILA uzdevums.

---

## Lapas struktūra

```
1.  NAV (floating, transparent → solid on scroll)
2.  HERO (full-bleed video/image ar peldošu tipogrāfiju)
3.  ACTIVITIES STRIP (foto kā navigācijas enkuri, vertikāls scroll)
4.  STORY PANEL (door-hanger stila info bloks — nobīdīts, vertikāls)
5.  IMMERSIVE QUOTE (pilnekrāna teksts vai foto + viens teikums)
6.  GALLERY FLOW (brīvs attēlu izkārtojums — ne grid)
7.  FINAL CTA (tumšs, centrēts, minimāls)
8.  FOOTER
```

---

## Sekciju detaļas

### 1. NAV — Floating Transparent
```
- Sāk: position fixed, background transparent, teksts balts
- Uz scroll: background var(--bg) ar 0.95 opacity, backdrop-filter blur(16px)
- Logo: wordmark centrā vai kreisajā pusē — nav navigācijas saites, tikai menu ikona
- Labajā pusē: menu burger (2 līnijas, thin) vai viena CTA saite
- Mobile: identisks — burger atvēr full-screen overlay
```

### 2. HERO — Full-Bleed Immersive
```
Desktop:
  [                                                               ]
  [  Video/attēls 100vw × 100vh — object-fit: cover             ]
  [                                                               ]
  [  Peldošs teksts (absolute, bottom-left vai center):          ]
  [    H1: 80–120px, light weight, balts, letter-spacing 0.05em  ]
  [    Tagline: 16px, uppercase, tracking 0.15em, muted white     ]
  [    Scroll indikators: ↓ vai animēta bulta apakšā centrā      ]
  [                                                               ]

Mobile: H1 samazinās līdz 48px, teksts vairāk centrēts
```

### 3. ACTIVITIES STRIP — Photo Navigation
```
Vertikāli sakārtoti foto bloki, katrs = viena aktivitāte/pieredze.
Katrs bloks: pilna platuma foto (60vh augstums) ar hover overlay.

Desktop hover overlay (door-hanger style):
  - Peld no labās puses: panels 320px plats, balts/sand bg
  - Satur: aktivitātes nosaukums (serif), 2 rindas apraksts, "→" saite
  - Parādās ar translateX animāciju (300ms ease)
  - Nav modal — paliek visible kamēr hover

Mobile: overlay parādās apakšā (translateY), ne no sāniem
```

### 4. STORY PANEL — Door-Hanger Info
```
Asimetrisks teksta/attēla bloks — NE simetrisks split.

Desktop:
  [  Attēls 60% platums, pilna augstuma sekcija   ]  [  Teksts 40% ]
                                                      [  Nobīdīts   ]
                                                      [  vertikāli  ]
                                                      [  par 80px   ]

Teksta bloks ir nobīdīts uz leju (margin-top: -80px vai transform),
pārklājas ar attēla apakšu — rada "door hanger" efektu.

Saturs: virsraksts (serif 48px) + 2–3 rindkopas + saite/CTA
```

### 5. IMMERSIVE QUOTE
```
Pilnekrāna sekcija (100vh) ar vienu elementu centrā:
- Variants A: Tikai teksts — liels citāts, serif 64px, centrēts
- Variants B: Photo BG + overlay teksts (dark overlay 40%)
- Bez CTA, bez sekcijas virsraksta — tīra pauze stāstā
```

### 6. GALLERY FLOW
```
Brīvs izkārtojums — NE CSS grid ar vienādām šūnām.

Desktop: 3 kolonnu masonry vai manuāli pozicionēti attēli
  Kolonna 1: 1 liels attēls (h:400px)
  Kolonna 2: 2 mazāki attēli (h:190px katrs)
  Kolonna 3: 1 liels attēls (h:400px, nobīdīts par 60px uz leju)

Mobile: 2 kolonnas, vienādi augstumi, nav masonry
```

### 7. FINAL CTA
```
Tumšs fons (section--tropical), centrēts, minimāls.
  - 1 virsraksts (serif, 64px, light weight)
  - 1 apakšvirsraksts (sans, 20px, muted)
  - 1 poga (accent bg, liela, vai outline white)
  - Bez papildu teksta, bez trust signāliem
```

---

## SLOTS

Slot tipi definē MĒRĶI — chief_agent izvēlas konkrēto pattern.

| Slots | Tips | Atvērtie pattern kodi |
|-------|------|-----------------------|
| S1 | `hero` | H3 (fullbleed photo/video, peldošs teksts) |
| S2 | `activities` | F4 (hover card grid, door-hanger overlay) |
| S3 | `story_panel` | F2 (split — ar asimetrisku nobīdi) |
| S4 | `immersive_quote` | T2 (fullscreen variant — 100vh pauze) |
| S5 | `gallery` | F5 (masonry/flow — brīvs izkārtojums) |
| S6 | `conversion` | C5 (tumšs, centrēts) / C1 |

**Noteikums S4:** `immersive_quote` nepieciešama — tā ir stāsta "pauze". Izlaist tikai ja < 5 sloti.

---

## Sekciju pattern iespējas (reference)

| # | Sekcija | Pattern kodi |
|---|---------|--------------|
| 2 | Hero | H3 (fullbleed photo) |
| 3 | Activities | F4 (hover card grid) — ar door-hanger modifikāciju |
| 4 | Story Panel | F2 (split) — ar asimetrisku nobīdi |
| 5 | Immersive Quote | T2 (single quote) — fullscreen variant |
| 6 | Gallery | F5 (masonry/flow) |
| 7 | Final CTA | C5 (dark final) vai C1 |

---

## Svarīgākie noteikumi šim layoutam

1. **Photo first** — katras sekcijas vizuāls domāts pirms teksta
2. **Nav sekciju virsrakstu** kā "Mūsu pakalpojumi" — teksts ir daļa no fotogrāfijas
3. **Door-hanger** info nedrīkst būt modal — tas ir inline konteksts, ne interrupt
4. **Activities**: max 4–6 elementi — vairāk nozīmē scroll fatigue
5. **Gallery Flow**: attēliem jābūt ar konsekventu krāsu paleti — nav random mix

---

## Mobilā adaptācija

- Hero: H1 48px+, scroll indikators → swipe hint teksts
- Activities: hover overlay → tap parāda overlay (2. tap = navigē)
- Story Panel: stack vertikāli (attēls augšā, teksts bez nobīdes apakšā)
- Gallery Flow: 2 kolonnas, bez masonry
- Door-hanger panels: translateY no apakšas, ne translateX
