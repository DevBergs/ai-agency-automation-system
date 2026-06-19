---
name: Text Hover Effects — Image Background Concepts
description: 8 CSS hover efektu varianti tekstam uz foto fona. Vanilla CSS, nav JS. Source: codepen.io/oliviale/pen/YgzNzK
type: motion
---

# Text Hover Effects — 8 Varianti

**Source:** https://codepen.io/oliviale/pen/YgzNzK (oliviale)
**Stack:** Vanilla CSS + Pug HTML. Bez JS, bez bibliotēkām.
**Kad izmantot:** Hero sekcija ar foto fonu, editorial portfolio, photography sites
**Stili:** EDITORIAL · LUXURY · PLAYFUL

**Kopīgais ietvars:**
```css
/* Foto fona sekcija */
.concept {
  position: relative;
  height: 100vh;
  overflow: hidden;
  /* viegls radial-gradient overlay uz hover */
}
.concept::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(rgba(0,0,0,0.3), transparent);
  opacity: 0;
  transition: all 1s cubic-bezier(0.19, 1, 0.22, 1);
}
.concept:hover::before { opacity: 0.5; }

h1 {
  color: #fff;
  font: 900 60px Montserrat;
  text-shadow: 0 10px 25px rgba(0,0,0,0.3);
  position: relative;
}
```

---

## TH1 — Parallax Position Shift (Grid Zones)

**Efekts:** 3×3 neredzams grid pār foto. Katras zonas hover pārvieto H1 tekstu atbilstošā virzienā — simulē parallax bez JS.
**Ton:** cinematic, subtle, editorial
**Izmantošana:** Hero ar vienu lielu nosaukumu

```html
<!-- 9 neredzamas hover zonas + h1 -->
<div class="concept-one">
  <div class="hover hover-1"></div>
  <!-- ... hover-2 līdz hover-9 -->
  <h1>Desert</h1>
</div>
```

```css
.concept-one {
  display: grid;
  grid: repeat(3, 1fr) / repeat(3, 1fr);
  background: url(...) center/cover;
  padding: 8em;
}

h1 {
  position: absolute;
  left: 0; right: 0;
  top: 50%; margin-top: -30px;
  transition: 0.5s ease;
  z-index: 0;
  letter-spacing: 25px;
}

.hover { z-index: 1; }

/* Zona → virziens */
.hover-1:hover ~ h1 { left: 30px;  margin-top: -10px; } /* augšā kreisajā → uz augšu-kreisi */
.hover-2:hover ~ h1 {              margin-top: -10px; } /* augšā centrā → uz augšu */
.hover-3:hover ~ h1 { right: 30px; margin-top: -10px; } /* augšā labajā → uz augšu-labi */
.hover-4:hover ~ h1 { left: 30px;                    } /* kreisajā → uz kreisi */
/* .hover-5 = centrs → netiek mainīts */
.hover-6:hover ~ h1 { right: 30px;                   } /* labajā → uz labi */
.hover-7:hover ~ h1 { left: 30px;  margin-top: -50px;} /* apakšā kreisajā → lejā-kreisi */
.hover-8:hover ~ h1 {              margin-top: -50px;} /* apakšā centrā → lejā */
.hover-9:hover ~ h1 { right: 30px; margin-top: -50px;} /* apakšā labajā → lejā-labi */
```

**Easing:** `0.5s ease` — mīksts, ne dramatisks

---

## TH2 — Outline → Fill Letter Reveal

**Efekts:** Burti sākumā ir tikai kontūra (text-stroke). Hover → aizpildās ar krāsu + palielinās.
**Ton:** bold, graphic, contemporary
**Izmantošana:** Vārds sadalīts pa atsevišķiem hover elementiem (katrs burts savā kolonnā)

```html
<div class="concept-two">
  <div class="hover"><h1>F</h1></div>
  <div class="hover"><h1>O</h1></div>
  <!-- utt. -->
</div>
```

```css
.concept-two {
  display: grid;
  grid: 100% / repeat(6, 1fr); /* viens burts = viena kolonna */
  background: url(...) center/cover;
}

.hover {
  display: grid;
  place-items: center;
}

h1 {
  color: transparent;
  -webkit-text-stroke: 2px #fff;
  text-shadow: none;
  transition: 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* bounce */
}

.hover:hover h1 {
  transform: scale(1.5);
  color: #fff;
  -webkit-text-stroke: 2px transparent;
  text-shadow: 0 10px 20px rgba(0,0,0,0.2);
}
```

**Easing:** `cubic-bezier(0.175, 0.885, 0.32, 1.275)` — viegls bounce pieaugumā

---

## TH3 — Vertical Zone Shift (Upper/Lower Half)

**Efekts:** Katrs burts ir sadalīts augšējā un apakšējā hover zonā. Augšēja hover → burts pārvietojas uz augšu; apakšēja → uz leju.
**Ton:** precise, editorial, understated
**Izmantošana:** Canyon / nature foto, minimāls

```html
<div class="hover">
  <div></div>   <!-- augšējā zona -->
  <div></div>   <!-- apakšējā zona -->
  <h1>C</h1>
</div>
```

```css
.concept-three .word {
  display: flex;
  align-items: center;
  max-width: 500px;
  margin: auto;
}

.hover {
  flex: 1;
  display: grid;
  grid: repeat(2, 2fr) / 100%;
  height: calc(100vh - 10em);
  position: relative;
}

.hover div { position: relative; z-index: 5; }

h1 {
  position: absolute;
  left: 0; right: 0;
  top: 50%; margin-top: -30px;
  transition: 0.3s cubic-bezier(0.23, 1, 0.32, 1); /* expo out */
  z-index: 0;
}

.hover div:nth-child(1):hover ~ h1 { margin-top: -10px; } /* augšā hover → burts uz augšu */
.hover div:nth-child(2):hover ~ h1 { margin-top: -50px; } /* apakšā hover → burts uz leju */
```

**Easing:** `cubic-bezier(0.23, 1, 0.32, 1)` — ātri sākas, mīksti beidzas

---

## TH4 — Letter-Spacing Expand + Scale

**Efekts:** Hover uz visa elementa → burstarpas palielinās + viss vārds palielinās.
**Ton:** majestic, cinematic, landscape
**Izmantošana:** Viena liela nosaukuma hero

```html
<div class="concept-four">
  <h1>Glacier</h1>
</div>
```

```css
.concept-four {
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 2em; /* sākuma stāvoklis */
  background: url(...) center/cover;
}

.concept-four h1 { display: inline-block; }

.concept-four:hover h1 {
  letter-spacing: 25px;
  transform: scale(1.3);
  transition: 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* bounce */
}
```

**Easing:** `cubic-bezier(0.175, 0.885, 0.32, 1.275)` — bounce izejas momentā
**Piezīme:** transition deklarēts uz `:hover`, nevis bazē — piemērojies tikai ieejot

---

## TH5 — Alternating Wave (Odd/Even Up-Down)

**Efekts:** Hover uz visa vārda → nepāra burti iet uz augšu, pāra uz leju. Radoša wave sajūta.
**Ton:** playful, energetic, dynamic
**Izmantošana:** Action/sports hero, playful brand

```html
<h1 class="word">
  <span class="char">M</span>
  <span class="char">O</span>
  <!-- ... -->
</h1>
```

```css
.word {
  display: flex;
  align-items: center;
  justify-content: center;
}

.char {
  flex: 1;
  position: relative;
  top: 0;
  transition: 0.5s cubic-bezier(0.19, 1, 0.22, 1); /* expo out — mīksts gals */
}

.word:hover .char:nth-child(odd)  { top: -20px; } /* nepāra → uz augšu */
.word:hover .char:nth-child(even) { top: 20px;  } /* pāra → uz leju */
```

**Easing:** `cubic-bezier(0.19, 1, 0.22, 1)` — ātrs sākums, ļoti mīksts beigas (expo)

---

## TH6 — Scattered / Tumbled Letters

**Efekts:** Hover → katrs burts iegūst unikālu pozīciju un rotāciju. Izskatās kā "izkliedēts" vai "tumbled" efekts.
**Ton:** organic, handcrafted, coastal/beach
**Izmantošana:** Lifestyle, nature, relaxed brand

```html
<h1 class="word">
  <span class="char">O</span>
  <span class="char">C</span>
  <span class="char">E</span>
  <span class="char">A</span>
  <span class="char">N</span>
</h1>
```

```css
.word {
  display: flex;
  align-items: center;
  justify-content: center;
}

.char {
  flex: 1;
  position: relative;
  transition: 0.3s ease-in-out;
}

/* Katram burtam unikāls stāvoklis */
.word:hover .char:nth-child(1) { margin-top: -30px; transform: rotate(-20deg); }
.word:hover .char:nth-child(2) { margin: -40px 0 0 10px; transform: rotate(5deg); }
.word:hover .char:nth-child(3) { margin: 15px 0 0 10px; transform: rotate(12deg); }
.word:hover .char:nth-child(4) { margin: -25px 0 0; transform: rotate(5deg); }
.word:hover .char:nth-child(5) { margin: -40px 5px 0; transform: rotate(-10deg); }
```

**Easing:** `0.3s ease-in-out` — vienkāršs, nav bounce
**Piezīme:** margin izmantots vietā transform translateY/X — tāpēc neprecīzs, bet vizuāli interesants

---

## TH7 — Ghost Echo / Jump-Out

**Efekts:** Hover → neredzams ::before dublikāts uzplaiksnī un izplešas ārā (scale + opacity). Kā atbalss.
**Ton:** dramatic, cinematic, mysterious
**Izmantošana:** Dark photo background, editorial, strong single word

```html
<h1>fries</h1>
```

```css
h1 {
  letter-spacing: 35px;
  position: relative;
}

h1::before {
  content: "fries"; /* vai attr(data-text) */
  position: absolute;
  left: 0; right: 0;
  color: transparent;
  letter-spacing: 10px;
  text-shadow: none;
  /* sākumā neredzams */
}

.concept:hover h1::before {
  color: rgba(255,255,255,0.8);
  animation: jump-out 0.6s ease forwards;
}

@keyframes jump-out {
  0%   { opacity: 0; transform: scale(1); }
  20%  { opacity: 1; }
  100% { opacity: 0; transform: scale(2); }
}
```

**Duration:** `0.6s ease` — ātra uzplaiksnīšana
**Variācija:** Mainīt `scale(2)` uz `scale(1.5)` subtilākam efektam

---

## TH8 — Letter Fall / Drip

**Efekts:** Hover → katram burtam ::before pseudo-elements nokrīt lejā ar staggered delay. Ūdens pilēšanas/krišanas efekts.
**Ton:** fluid, natural, dramatic
**Izmantošana:** Waterfall, nature, dark editorial

```html
<div class="word">
  <div class="char" data-content="F">F</div>
  <div class="char" data-content="A">A</div>
  <div class="char" data-content="L">L</div>
  <div class="char" data-content="L">L</div>
  <div class="char" data-content="S">S</div>
</div>
```

```css
.word {
  display: flex;
  align-items: center;
  justify-content: center;
}

.char {
  flex: 1;
  position: relative;
}

.char::before {
  content: attr(data-content); /* burts no data atribūta */
  position: absolute;
  top: 0;
  color: transparent;
  text-shadow: none;
}

/* Visi burti vienlaicīgi */
.word:hover .char::before {
  color: rgba(255,255,255,0.8);
  animation: falls 1s ease forwards;
}

/* Staggered delay pa burtiem */
.word:hover .char:nth-child(1)::before {
  animation: falls 0.9s ease 0.2s forwards;
}
.word:hover .char:nth-child(2n+3)::before {
  animation: falls 1s ease 0.3s forwards;
}

@keyframes falls {
  0%   { opacity: 0; top: 0; }
  20%  { opacity: 1; }
  100% { opacity: 0; top: 100px; }
}
```

**Duration:** `0.9–1s ease` ar `0.2–0.3s` stagger
**Variācija:** `top: 100px` → `top: -100px` apgrieztam (kāpšanas) efektam

---

## Easing Atsauce

| Efekts | Easing | Raksturs |
|---|---|---|
| TH1 position shift | `0.5s ease` | mīksts, vispārējs |
| TH2 outline→fill | `0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)` | bounce |
| TH3 zone shift | `0.3s cubic-bezier(0.23, 1, 0.32, 1)` | expo out |
| TH4 letter-spacing | `0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)` | bounce |
| TH5 wave | `0.5s cubic-bezier(0.19, 1, 0.22, 1)` | expo out, ļoti mīksts |
| TH6 scatter | `0.3s ease-in-out` | vienkāršs |
| TH7 ghost echo | `0.6s ease` + keyframe | uzplaiksnīšana |
| TH8 drip fall | `0.9–1s ease` + stagger | graviācija |

## Ātrās kombinācijas priekš F5

| Projekts tips | Ieteicamais efekts |
|---|---|
| Photography portfolio | TH1 (parallax zones) vai TH4 (expand) |
| Sports / action | TH5 (wave) vai TH7 (ghost echo) |
| Nature / coastal | TH6 (scatter) vai TH8 (drip) |
| Luxury / editorial | TH2 (outline→fill) vai TH3 (zone shift) |
| Playful / food | TH7 (jump-out echo) |
