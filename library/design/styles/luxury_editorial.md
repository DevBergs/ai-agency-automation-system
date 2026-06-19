# Style: Luxury Editorial

**Apraksts:** Luksuss satiekas ar redakcijas dizainu. Ārkārtēja whitespace, fotogrāfija vadīta, serif tipogrāfija. Klusums komunicē ekskluzivitāti.
**Industry Fit:** Luxury Goods · Fashion · Jewelry · Premium Services · Architecture · Art Galleries
**Specialist Base:** LUXURY + EDITORIAL
**Motion Tone:** dramatic_editorial — lēns, telpas apziņa, opacity un clip-path

> **NOTEIKUMS:** Stils nosaka VIZUĀLO IDENTITĀTI — krāsas, fonts, hero vizuāls, animāciju tonis.
> Layout struktūra (sekciju secība) ir NEATKARĪGA — skatīt design_library/layouts/

---

## Variant 1: Heritage Silent

**Source inspiration:** Hermès.com · TheRow.com · BrunelloCucinelli.com
**Tone:** timeless · silent · aristocratic

**Visual Identity:**
- Viss komunicē caur telpu un klusumu
- Zero pogas — tikai teksta saites ar bultu (→)
- Fotogrāfija IR saturs, ne dekorācija
- Tipografija 400 weight — elegance caur plānumu

**Hero Visual Style:** H3 — Fullbleed Photo Hero
- Full-viewport editorial fotogrāfija (object-fit: cover)
- Ultra-minimāls teksts overlay: zīmola vārds + viena teikums, apakšā kreisajā
- Nav CTA poga — tikai "Discover →" kā teksta saite
- Nav: caurredzams pār attēlu, centrēts logo, ultra-light weight

**Colors:**
- Background: #FAFAF8
- Surface: #F2F0EB
- Text: #0D0D0B
- Muted: #888880
- Accent: #C4A46B (warm gold)
- Border: #E0DDD6

**Typography:**
- Heading: EB Garamond, 400 (plāns — luksusa paraksts)
- Body: EB Garamond, 400, line-height 1.8
- Letter-spacing heading: 0.08em
- Sekciju marķētājiem: UPPERCASE, tracking 0.15em

**Animations:**
- Tikai opacity fade (800–1200ms)
- Photo hover: scale 1.02, 1200ms cubic-bezier(0.4,0,0.2,1)
- Zero translateY, zero bounce jebkad
- Nav scroll: paliek caurredzams pār saturu

**UI Characteristics:**
- Buttons: NEKAD — tikai teksta saites ar →
- Cards: bez bordera, bez shadow — tikai fotogrāfija + teksts zemāk
- Nav: logo centrā, links abās pusēs, ultra-thin font

**Notes:**

---

## Variant 2: Editorial Magazine

**Source inspiration:** AnOther Magazine · Celine · Loewe
**Tone:** avant-garde · art-directed · editorial

**Visual Identity:**
- Asimetrisks — nav "centrēts mārketings" estētika
- H1 spans 3 rindas, light weight, generous tracking
- Horizontāla līnija kā separator elements
- Bez CTA hero sekcijā — zinātkāre virza scroll

**Hero Visual Style:** H4 — Editorial Type Hero
- Split 40/60: teksts pa kreisi (liels serif H1), foto pa labi
- H1 stiepjas 3 rindās ar vieglu svaru
- Horizontāla robeža kā separators
- Nekāds CTA hero sekcijā

**Colors:**
- Background: #F7F5F2
- Text: #111110
- Accent: #1A1A18 (near black — stingri)
- Secondary: #9B8B7A (warm taupe parakstiem)
- Border: #D9D5CE

**Typography:**
- Display: Cormorant Garamond, italic, 400
- Body: Cormorant Garamond, 400
- Caption: DM Sans, 300, uppercase, wide tracking (0.12em)

**Animations:**
- Clip-path reveal uz attēliem (horizontāls wipe, 800ms)
- Teksts: tikai opacity
- Scroll: free-form, nav snap
- Hero clip-path wipe ieejot lapā

**UI Characteristics:**
- Viss ir teksts un attēli — minimāla UI
- Bez card komponentiem — magazine layout
- Nav: kreisais logo, labajā pusē max 2 saites

**Notes:**

---

## Variant 3: Tropical Resort

**Source inspiration:** 1001 Luxury (Awwwards) · Six Senses · Como Hotels · Aman Resorts
**Tone:** immersive · experiential · tropical abundance · earned exclusivity

**Visual Identity:**
- Fotogrāfija aizstāj fonu — nav dekoratīvi attēli, attēls IR lapa
- Serif virsraksti (Fraunces variable) apvienoti ar plānu uppercase sans (DM Sans 300)
- Krāsas mainās pa sekcijām (skatīt: color_systems/tropical_luxury.md)
- Custom kursors: "Explore" teksts parādās virs attēliem uz hover

**Hero Visual Style:** H3 — Fullbleed Photo/Video Hero
- 100vw × 100vh video vai foto, object-fit: cover
- Peldoša tipogrāfija: H1 120px light (Fraunces 200w), balts, apakšā kreisajā
- Scroll indikators: vertikāla līnija ar pulss animāciju
- Nav CTA hero sekcijā — zinātkāre virza scroll

**Colors:** (skatīt tropical_luxury.md — section-based color shifting)
- Hero/dark sections: bg #08261F · text #F5F2E8 · accent #FFD700
- Light sections: bg #F5F5DC · text #1A1800 · accent-warm #C4622D

**Typography:**
- Display/H1–H2: Fraunces Variable, 200–300w, italic vai upright, `/9..144` optical size
- Subheadings: DM Sans, 300, uppercase, tracking 0.12em
- Body: DM Sans, 400, line-height 1.75
- Labels/captions: DM Mono, 400, uppercase, tracking 0.1em

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=DM+Sans:wght@300;400&family=DM+Mono&display=swap" rel="stylesheet">
```

**Animations:**
- Font weight animation: Fraunces 'wght' seko kursora attālumam (skatīt: organic_fluidity.md §1)
- Photo hover: `filter: brightness(0.85)` + custom cursor "Explore" parādās
- Scroll reveal: tikai opacity (0 → 1, 600ms) — nav translateY, nav scale
- Door Transition starp lapām (skatīt: organic_fluidity.md §3)
- Organic shape CTA poga (skatīt: organic_fluidity.md §2)

**Custom Cursor — "Explore" uz attēliem:**

```js
function initExploreCursor(imageSelector) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  const cursor = Object.assign(document.createElement('div'), {
    className: 'cursor-explore'
  });
  cursor.innerHTML = '<span>Explore</span>';
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
  }, { passive: true });

  (function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll(imageSelector).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
  });
}
// Lietošana: initExploreCursor('.activity-photo, .gallery-img, .hero-img');
```

```css
.cursor-explore {
  position: fixed;
  top: 0; left: 0;
  width: 88px; height: 88px;
  border-radius: 50%;
  background: rgba(245, 242, 232, 0.92);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 9998;
  scale: 0;
  opacity: 0;
  transition: scale 350ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 250ms ease;
}
.cursor-explore span {
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #1A1800;
}
.cursor-explore.is-active { scale: 1; opacity: 1; }
.activity-photo, .gallery-img, .hero-img { cursor: none; }
```

**UI Characteristics:**
- Nav standarta pogas — tikai "Explore →" teksta saites un 1 organiskā CTA poga
- Cards: nav — tikai brīvi pozicionēti attēli ar door-hanger paneļiem
- Nav: sticky nav ar daudzām saitēm; tikai logo + burger

**Notes:** Izmanto kopā ar `photographic_storyteller` layout un `tropical_luxury` krāsu sistēmu.

---

## Variant 4: Mono Fashion Photo

**Source inspiration:** JUUN.J (juunj.com) · Celine 2024 · Rick Owens
**Tone:** stark · anti-decorative · avant-garde menswear
**Color System:** mono_strict.md — absolūti nulle krāsu akcentu

**Visual Identity:**
- Condensed display fonts — headline tik liels, ka apklāj viewport platumu un izkrīt ārpus ekrāna
- B&W fotogrāfija: portreti + apģērba detaļas + pilna figūra sajaukti kopā
- Foto kolāža bez grid — attēli peldoši dažādos izmēros bez alignment
- Nav navigācijas uzmanības piesaistīšanas — teksts kā UI elements
- Negatīvā telpa IR dizains, ne tukšums

**Hero Visual Style:** HI-7 — Headline Flood
- Pilnas platuma kondensēts virsraksts — font-size: clamp(12vw, 20vw, 22vw)
- Burtu augstums aizņem lappuses augšu; teksts var apklāt portretu
- Fons: tīrs balts (#FFFFFF); teksts: tīrs melns (#000000)
- Portreta foto — bez crop, brīvi pozicionēts; mix-blend-mode: multiply
- Nav CTA hero sekcijā — tikai zīmola nosaukums kā vizuāls elements

**Colors:**
- Background: #FFFFFF
- Text: #000000
- Photography: tikai B&W (filter: grayscale(1) vai sākotnēji B&W)
- Muted: #888888
- Border: #E0E0E0
- Accent: NAV — šajā stilā krāsu akcenti ir AIZLIEGTI

**Typography:**
- Display: Barlow Condensed Black, 900 vai Bebas Neue vai Druk (condensed grotesque)
- Body/nav: Helvetica Neue, Arial vai Aktiv Grotesk, 300–400
- Caption: uppercase, letter-spacing: 0.1–0.15em, 11–13px
- Font-size H1: clamp(12vw, 20vw, 22vw) — MĒRĶIS: teksts plūst ārpus ekrāna

**Animations:**
- Hover uz foto: opacity 0.7, 400ms — minimāls, nav scale
- Nav scroll efekti — lapa jūtas statiska, klusa
- Ticker/marquee: horizontāls running text ar fiksētu ātrumu (30–40s)
- Scroll reveal: tikai opacity (0→1, 600ms) — bez translateY

**UI Characteristics:**
- Nav: logo kreisajā augšā, ABOUT · CAMPAIGN · PRODUCT (centrs), CONTACT US → (labajā)
- Navigācija: Helvetica 11px uppercase, letter-spacing: 0.1em, nav border/bg
- Footer: kolonnu saraksti (STORES · FOLLOW US · CONTACT), minimāla līnija-dalītājs

**Notes:** Izmanto kopā ar `editorial_story.md` vai `photographic_storyteller.md` layout. Krāsu sistēma: `mono_strict.md`. Visi foto OBLIGĀTI B&W.
