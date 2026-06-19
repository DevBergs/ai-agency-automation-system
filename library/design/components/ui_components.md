# UI Component Entropy System

Katram projektam chief agent izvēlas komponentu variantus no šī kataloga.
Mērķis: novērst vienādu UI atkārtošanos — katrs projekts izmanto citu kombināciju.

---

## 1. BUTTONS

### Varianti:

**solid_primary**
```css
.btn { background: var(--accent); color: #fff; border: none;
       padding: 14px 28px; border-radius: 8px; font-weight: 600; }
.btn:hover { background: var(--accent-hover); transform: translateY(-1px); }
```

**outline**
```css
.btn { background: transparent; color: var(--accent); border: 2px solid var(--accent);
       padding: 12px 26px; border-radius: 8px; font-weight: 600; }
.btn:hover { background: var(--accent); color: #fff; }
```

**ghost**
```css
.btn { background: transparent; color: var(--text); border: 1px solid rgba(0,0,0,0.12);
       padding: 12px 24px; border-radius: 8px; font-weight: 500; }
.btn:hover { border-color: var(--accent); color: var(--accent); }
```

**gradient**
```css
.btn { background: linear-gradient(135deg, var(--accent), var(--accent-2));
       color: #fff; border: none; padding: 14px 32px;
       border-radius: 100px; font-weight: 700; letter-spacing: 0.02em; }
.btn:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.2); transform: translateY(-2px); }
```

**icon_button**
```html
<button class="btn-icon">
  <span>Sākt tagad</span>
  <svg>→</svg>  <!-- vai →  vai ↗ -->
</button>
```
```css
.btn-icon { display:inline-flex; align-items:center; gap:8px; }
.btn-icon svg { transition: transform 200ms ease; }
.btn-icon:hover svg { transform: translateX(4px); }
```

**pill_minimal** *(luxury/editorial)*
```css
.btn { background: var(--text); color: var(--bg); border: none;
       padding: 14px 32px; border-radius: 100px; font-weight: 500;
       letter-spacing: 0.06em; text-transform: uppercase; font-size: 13px; }
```

### Izvēles noteikums:
```
STYLE === luxury_editorial   → pill_minimal vai ghost
STYLE === neo_brutalist      → outline (chunky border 3px)
STYLE === conversion_direct  → solid_primary (vienmēr)
STYLE === organic_brand      → gradient vai solid_primary
DEFAULT (SaaS/tech)          → solid_primary + icon_button sekundārs
```

---

## 2. CARDS

### Varianti:

**elevated_card**
```css
.card { background: var(--bg-2); border-radius: 16px; padding: 28px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.08); border: none; }
.card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.14); transform: translateY(-4px); }
```

**border_card**
```css
.card { background: var(--bg-2); border: 1px solid var(--border);
        border-radius: 12px; padding: 24px; }
.card:hover { border-color: var(--accent); }
```

**image_top_card**
```html
<div class="card">
  <div class="card__img"><img ...></div>
  <div class="card__body">
    <div class="card__tag">Kategorija</div>
    <h3>Virsraksts</h3>
    <p>Apraksts</p>
  </div>
</div>
```
```css
.card__img { border-radius: 12px 12px 0 0; overflow: hidden; aspect-ratio: 16/9; }
.card__img img { width: 100%; height: 100%; object-fit: cover; transition: transform 400ms ease; }
.card:hover .card__img img { transform: scale(1.04); }
```

**split_card**
```html
<div class="card card--split">
  <div class="card__media">...</div>
  <div class="card__content">...</div>
</div>
```
```css
.card--split { display: grid; grid-template-columns: 1fr 1fr; }
.card--split .card__media { border-radius: 12px 0 0 12px; overflow: hidden; }
```

**minimal_card**
```css
.card { background: transparent; border-bottom: 1px solid var(--border);
        padding: 20px 0; border-radius: 0; }
/* Nav shadow, nav border-radius — tīrs saraksts */
```

**glass_card** *(dark themes)*
```css
.card { background: rgba(255,255,255,0.06); backdrop-filter: blur(12px);
        border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 24px; }
```

### Izvēles noteikums:
```
STYLE === luxury_editorial   → elevated_card vai minimal_card
STYLE === minimal_saas       → border_card vai elevated_card
STYLE === dark_tech          → glass_card vai border_card
STYLE === organic_brand      → elevated_card (soft shadows)
STYLE === neo_brutalist      → border_card (3px solid border, no radius)
DEFAULT                      → border_card
```

---

## 3. FORMS

### Varianti:

**floating_label** *(premium UX)*
```html
<div class="field">
  <input type="text" id="name" placeholder=" ">
  <label for="name">Vārds</label>
</div>
```
```css
.field { position: relative; }
.field input { padding: 20px 16px 8px; }
.field label { position:absolute; top:14px; left:16px; color:var(--text-3);
               transition:all 200ms ease; pointer-events:none; }
.field input:not(:placeholder-shown) + label,
.field input:focus + label { top:6px; font-size:11px; color:var(--accent); }
```

**underline_only**
```css
.field input { border: none; border-bottom: 1px solid var(--border);
               border-radius: 0; padding: 12px 0; background: transparent; }
.field input:focus { border-bottom-color: var(--accent); outline: none; }
```

**box_rounded**
```css
.field input { border: 1px solid var(--border); border-radius: 8px;
               padding: 14px 16px; background: var(--bg-2); }
.field input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(var(--accent-rgb),0.1); }
```

**dark_glass**
```css
.field input { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
               color: #fff; border-radius: 10px; padding: 14px 16px; }
.field input:focus { border-color: var(--accent); background: rgba(255,255,255,0.09); }
```

### Izvēles noteikums:
```
STYLE ∈ (luxury_editorial, minimal_saas V2) → floating_label
STYLE === neo_brutalist                      → underline_only
STYLE ∈ (dark_tech, system_dashboard)       → dark_glass
DEFAULT                                      → box_rounded
```

---

## 4. NAVIGATION

### Varianti:

**transparent_to_solid** *(klasiskākais)*
```css
nav { position: fixed; top: 0; width: 100%;
      background: transparent; transition: background 300ms, backdrop-filter 300ms; }
nav.scrolled { background: rgba(255,255,255,0.95); backdrop-filter: blur(20px);
               box-shadow: 0 1px 0 rgba(0,0,0,0.06); }
```

**glassmorphism**
```css
nav { position: fixed; top: 0; width: 100%;
      background: rgba(255,255,255,0.8); backdrop-filter: blur(20px) saturate(180%);
      border-bottom: 1px solid rgba(255,255,255,0.3); }
```

**dark_solid**
```css
nav { background: var(--bg-dark); border-bottom: 1px solid rgba(255,255,255,0.08); }
/* Piemērots dark themes */
```

**pill_floating**
```css
nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
      background: rgba(10,10,10,0.85); backdrop-filter: blur(20px);
      border-radius: 100px; padding: 0 24px; width: max-content;
      border: 1px solid rgba(255,255,255,0.1); }
/* Peldošs pill — populārs 2025/2026 */
```

**minimal_dot** *(editorial — nav links, tikai logo + CTA)*
```html
<nav class="nav--minimal">
  <a class="nav__logo">BRAND</a>
  <div class="nav__dot-menu">
    <span></span><span></span><span></span>
  </div>
</nav>
```

**sidebar_nav** *(multi-page vai heavy content sites)*
```css
.nav-sidebar { position: fixed; left: 0; top: 0; height: 100vh;
               width: 240px; background: var(--bg-2);
               border-right: 1px solid var(--border); padding: 24px; }
```

### Izvēles noteikums:
```
STYLE ∈ (luxury_editorial, narrative_cinematic)  → transparent_to_solid vai minimal_dot
STYLE ∈ (dark_tech, system_dashboard)            → dark_solid vai glassmorphism (dark variant)
STYLE === minimal_saas                           → transparent_to_solid vai glassmorphism
STYLE === neo_brutalist                          → dark_solid (chunky, ar border)
SITE_ARCHITECTURE === multi_page (>5 lapas)      → apsver sidebar_nav
DEFAULT                                          → transparent_to_solid
```

---

## 5. PRICING TABLES

### Varianti:

**tier_cards** *(3 karte ar highlight vidējai)*
```html
<div class="pricing-grid">
  <div class="pricing-card">...</div>
  <div class="pricing-card pricing-card--popular">
    <div class="pricing-card__badge">Populārākais</div>
    ...
  </div>
  <div class="pricing-card">...</div>
</div>
```
```css
.pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.pricing-card--popular { border-color: var(--accent); transform: scale(1.04); box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
```

**comparison_table** *(feature matrix)*
```html
<table class="pricing-table">
  <thead>
    <tr><th>Feature</th><th>Basic</th><th>Pro</th><th>Enterprise</th></tr>
  </thead>
  <tbody>
    <tr><td>Feature X</td><td>✓</td><td>✓</td><td>✓</td></tr>
    <tr><td>Feature Y</td><td>—</td><td>✓</td><td>✓</td></tr>
  </tbody>
</table>
```

**toggle_billing** *(monthly/annual switcher)*
```html
<div class="billing-toggle">
  <span>Mēnesī</span>
  <button class="toggle" id="billingToggle"></button>
  <span>Gadā <span class="badge">-20%</span></span>
</div>
```

**minimal_list** *(luxury — cena + 3 iezīmes, nav tabula)*
```
Cena liela + bold → plāna apraksts → 3 iezīmes ar checkmark → CTA
Nav tabula, nav comparison — tīrs un elegants
```

### Izvēles noteikums:
```
3+ plāni + feature comparison → comparison_table vai tier_cards
2 plāni                       → minimal_list vai tier_cards
STYLE === luxury_editorial     → minimal_list
DEFAULT                        → tier_cards + toggle_billing (ja monthly/annual)
```

---

## 6. FEATURE BLOCKS

### Varianti:

**icon_grid** *(3 vai 4 kolonnas, ikona + virsraksts + teksts)*
```css
.features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.feature-item__icon { width: 48px; height: 48px; background: var(--accent-light);
                      border-radius: 12px; /* vai 50% aplim */ }
```

**alternating_split** *(SR1 pattern — image/teksts mainās pa kreisi/labi)*
```
Sekcija 1: [teksts kreisajā] [media labajā]
Sekcija 2: [media kreisajā] [teksts labajā]
```

**numbered_steps** *(SR3 — process ar numuriem)*
```html
<div class="step">
  <div class="step__num">01</div>
  <h3>Pirmais solis</h3>
  <p>Apraksts...</p>
</div>
```

**bento_grid** *(dažāda izmēra kartītes CSS grid)*
```css
.bento { display: grid; grid-template-columns: repeat(6, 1fr);
         grid-template-rows: repeat(3, 200px); gap: 16px; }
.bento__item--wide { grid-column: span 4; }
.bento__item--tall { grid-row: span 2; }
```

**carousel_tabs** *(vertikāli tabs ar content maiņu)*
```
Kreisajā — tabs saraksts
Labajā — aktīvā tab content (teksts + attēls)
```

### Izvēles noteikums:
```
3–6 features, vizuāls vajadzīgs  → icon_grid
process/soļi                      → numbered_steps
produkta features ar bildēm       → alternating_split
dashboard/SaaS features           → bento_grid
daudz features + kategorijas       → carousel_tabs
```

---

## 7. GALLERIES

### Varianti:

**masonry_grid**
```css
.gallery { columns: 3; column-gap: 16px; }
.gallery__item { break-inside: avoid; margin-bottom: 16px; }
.gallery__item img { width: 100%; border-radius: 8px; display: block; }
```

**uniform_grid**
```css
.gallery { display: grid; grid-template-columns: repeat(3, 1fr);
           gap: 2px; /* vai 8px / 16px */ }
.gallery__item { aspect-ratio: 1; overflow: hidden; }
.gallery__item img { width: 100%; height: 100%; object-fit: cover; }
```

**featured_hero_grid** *(1 liela + 4 mazas)*
```css
.gallery { display: grid; grid-template-columns: 2fr 1fr 1fr;
           grid-template-rows: 1fr 1fr; gap: 8px; }
.gallery__item:first-child { grid-row: span 2; }
```

**filmstrip** *(horizontāls scroll)*
```css
.gallery { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }
.gallery__item { flex: 0 0 320px; scroll-snap-align: start; }
```

**lightbox_enabled** *(klikšķis atver fullscreen viewer)*
```js
// Uz jebkura gallery varianta pievienot:
gallery.addEventListener('click', e => {
  const item = e.target.closest('.gallery__item');
  if (item) openLightbox(item.dataset.src);
});
```

### Izvēles noteikums:
```
portfolio/foto galērija     → masonry_grid + lightbox_enabled
produktu attēli             → uniform_grid
hero papildu galērija       → featured_hero_grid
Instagram/social proof      → uniform_grid (3×3)
storytelling/blog           → filmstrip
```

---

## COMPONENT_VARIANTS output formāts

```
COMPONENT_VARIANTS:
  button:    [variant kods]
  cards:     [variant kods]
  forms:     [variant kods]
  navigation:[variant kods]
  pricing:   [variant kods vai —]
  features:  [variant kods]
  gallery:   [variant kods vai —]
```

---

## Entropijas noteikumi

1. **Neatkārtot** identiskas kombinācijas divos secīgos projektos
2. **Stila konsistentums** — visi komponenti jāpieņemas vienā stilā (nav luxury nav + neo brutalist cards)
3. **Max 2 "premium" komponenti** vienā projektā (glassmorphism nav + floating_label + pill_floating = par daudz)
4. **Konversijas lapās** — button vienmēr `solid_primary` vai `gradient` (ghost tikai sekundārs)
