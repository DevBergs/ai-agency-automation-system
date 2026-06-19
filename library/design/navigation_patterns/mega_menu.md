# Navigation Pattern: Mega Menu

**Apraksts:** Plata, strukturēta dropdown navigācija ar vairākām kolonnām, tabiem un papildu rīkiem. Piemērota sarežģītiem katalogiem kur kategoriju skaits > 8.
**Izmantošana:** E-komercijas veikali · Produktu katalogi · SaaS ar daudzām funkcijām · Globāli zīmoli
**Source:** cannondale.com — mega-menu ar tabiem, kolonnām, Bike Finder sānu paneli

---

## Struktūras varianti

### MN1: Tabbed Multi-Column
**Cannondale tipa mega-menu** — tabs augšā, kolonnas zemāk, optional sānu rīks

```
┌────────────────────────────────────────────────────────────┐
│ NAV: Bikes  Electric Bikes  Gear                           │
└────────────────────────────────────────────────────────────┘
     ↓ hover "Bikes" opens:
┌────────────────────────────────────────────────────────────┐
│  [Shop By Category]  [Shop By Activity]                     │  ← tabs
├──────────────────────────────────┬─────────────────────────┤
│  MOUNTAIN    │  ROAD    │  E-MTB │  ┌─────────────────────┐│
│  Enduro      │  Race    │  EVO   │  │  BIKE FINDER        ││
│  XC Race     │  Endure  │  Alloy │  │                     ││
│  Trail       │  Touring │  NEO   │  │  Find your perfect  ││
│              │          │        │  │  bike               ││
│  COLLECTIONS │ WHEEL    │        │  │  [Find a Bike →]    ││
│  Topstone    │ 27.5"    │        │  └─────────────────────┘│
│  SuperSix    │ 29"      │        │                         │
└──────────────┴──────────┴────────┴─────────────────────────┘
```

**HTML struktūra:**
```html
<nav class="nav">
  <ul class="nav__list">
    <li class="nav__item nav__item--has-mega">
      <a class="nav__link">Bikes</a>
      <div class="mega-menu">
        <div class="mega-menu__tabs">
          <button class="mega-tab mega-tab--active">Shop By Category</button>
          <button class="mega-tab">Shop By Activity</button>
        </div>
        <div class="mega-menu__body">
          <div class="mega-menu__columns">
            <div class="mega-col">
              <h4 class="mega-col__heading">Mountain</h4>
              <ul class="mega-col__list">
                <li><a href="#">Enduro</a></li>
                <li><a href="#">XC Race</a></li>
                <li><a href="#">Trail</a></li>
              </ul>
            </div>
            <!-- vairāk kolonnas -->
          </div>
          <aside class="mega-menu__tool">
            <h4>Bike Finder</h4>
            <p>Find your perfect bike</p>
            <a class="btn btn--primary">Find a Bike →</a>
          </aside>
        </div>
      </div>
    </li>
  </ul>
</nav>
```

**Layout CSS (kopēt verbatim):**
```css
/* Nav base */
.nav { position: relative; z-index: 1000; }
.nav__list {
  display: flex;
  list-style: none;
  margin: 0; padding: 0;
  gap: 0;
}
.nav__link {
  display: block;
  padding: 1rem 1.25rem;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  transition: color 200ms;
}

/* Mega menu panel */
.mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  width: 100vw;
  background: #FFFFFF;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: opacity 200ms, transform 200ms, visibility 200ms;
  pointer-events: none;
}
.nav__item--has-mega:hover .mega-menu,
.nav__item--has-mega:focus-within .mega-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  pointer-events: auto;
}

/* Tabs */
.mega-menu__tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid #E5E5E5;
  padding: 0 2rem;
}
.mega-tab {
  padding: 0.875rem 1.25rem;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 200ms;
  margin-bottom: -1px;
}
.mega-tab--active {
  border-bottom-color: currentColor;
}

/* Body: columns + tool */
.mega-menu__body {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  padding: 2rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
.mega-menu__columns {
  display: flex;
  gap: 3rem;
  flex-wrap: wrap;
}

/* Column */
.mega-col { min-width: 120px; }
.mega-col__heading {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.5;
  margin-bottom: 0.75rem;
}
.mega-col__list {
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.mega-col__list a {
  font-size: 0.9375rem;
  text-decoration: none;
  transition: opacity 150ms;
}
.mega-col__list a:hover { opacity: 0.6; }

/* Tool sidebar */
.mega-menu__tool {
  width: 200px;
  background: #F5F5F5;
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-self: start;
}
.mega-menu__tool h4 {
  font-size: 0.875rem;
  font-weight: 700;
  margin: 0;
}
.mega-menu__tool p {
  font-size: 0.8125rem;
  opacity: 0.7;
  margin: 0;
}
```

---

### MN2: Simple Column Dropdown
**Vienkāršots mega-menu** — vairākas kolonnas, nav tabs, nav sānu rīks

```
┌─────────────────────────────────────────┐
│  COL 1         COL 2          COL 3     │
│  Link 1        Link 1         Link 1   │
│  Link 2        Link 2         Link 2   │
│  Link 3        Link 3         Link 3   │
│                               Link 4   │
└─────────────────────────────────────────┘
```

**HTML struktūra:** Tāda pati kā MN1, bez `.mega-menu__tabs` un `.mega-menu__tool`.

```css
/* Simple variant — bez tabs un tool */
.mega-menu--simple .mega-menu__body {
  grid-template-columns: 1fr;
  padding: 2rem;
}
.mega-menu--simple .mega-menu__columns {
  gap: 4rem;
}
```

---

## Responsivitāte

```css
@media (max-width: 1024px) {
  /* Mega-menu → mobilais hamburger */
  .mega-menu { display: none; }
  .nav__list { display: none; }
  /* Aktivizē hamburger menu kodu */
}
```

**Mobilajā:** Mega-menu tiek aizstāts ar hamburger + slide-in panel (accordion stils).

---

## Savienošana ar stiliem

| Stils | Nav krāsas | Link hover | Active underline |
|-------|-----------|-----------|-----------------|
| premium_sport | Balts bg, #0D1B2A teksts | opacity: 0.6 | border-bottom solid |
| dark_tech | #0D0D0D bg, #FFFFFF teksts | color: accent | background highlight |
| minimal_saas | Balts bg, #111 teksts | color shift | border-bottom |
| sport_local | #000 bg, #FFF teksts | color: #25B15F | — |

---

## Pieejamība

```html
<!-- ARIA atribūti obligāti -->
<button aria-haspopup="true" aria-expanded="false" class="nav__link">Bikes</button>
<div role="region" aria-label="Bikes navigation">...</div>
```
```js
// Keyboard: Escape aizver mega-menu
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMegaMenu();
});
```
