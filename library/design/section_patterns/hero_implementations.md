# Hero Implementations — Ražošanas gatavi hero šabloni

Pilni HTML + CSS implementācijas 5 stilu sistēmām. Atšķirībā no `hero_patterns.md` (strukturālie blueprint), šie ir copy-paste gatavi ar CSS variables savienojumu.

**Lietotnē:** F5 var izmantot šos kā bāzi nevis rakstīt no jauna. Nomainīt `--color-*`, `--font-*` tokens atbilstoši stilam.

---

## HI-1: NeoEditorial Hero
**Stils:** neo_editorial.md | **Struktūra:** H2 (left text, right visual) vienkāršota → centrēts teksts ar meta rindām
**Raksturojums:** eyebrow label · liels serif H1 · subtitle left-aligned · pill pogas · meta statistika apakšā

```html
<section class="hero hero--neo">
  <div class="hero__inner">
    <div class="hero__eyebrow">Digital design studio · 2026</div>
    <h1 class="hero__title">
      We craft editorial-grade<br>web experiences for bold brands.
    </h1>
    <p class="hero__subtitle">
      Strategy, design and development for teams who treat their website
      as a flagship product, not a brochure.
    </p>
    <div class="hero__actions">
      <a href="#work" class="btn btn--primary">View case studies</a>
      <button class="btn btn--ghost">Book a working session</button>
    </div>
    <div class="hero__meta">
      <span>Avg. uplift +37% time on site</span>
      <span>Selected work · 9 industries</span>
    </div>
  </div>
</section>
```

```css
.hero--neo {
  padding: 7rem 7vw;
  background: var(--color-bg);
  color: var(--color-text);
}
.hero--neo .hero__inner {
  max-width: 72rem;
  margin: 0 auto;
  animation: revealEditorial 700ms var(--transition-fast) both;
}
.hero--neo .hero__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin-bottom: 1.5rem;
}
.hero--neo .hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.8rem, 4vw, 3.8rem);
  line-height: 1.05;
  margin: 0 0 1.25rem;
}
.hero--neo .hero__subtitle {
  font-family: var(--font-body);
  max-width: 32rem;
  font-size: 1.02rem;
  line-height: 1.6;
  color: var(--color-muted);
  margin-bottom: 2.25rem;
}
.hero--neo .hero__actions {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.75rem;
}
.hero--neo .hero__meta {
  display: flex;
  gap: 1.5rem;
  font-size: 0.85rem;
  color: var(--color-muted);
}
/* Buttons — pill forma, nav brutāls */
.hero--neo .btn {
  padding: 0.85rem 1.8rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  transition: transform 180ms var(--transition-fast),
              box-shadow 180ms var(--transition-fast),
              background 180ms var(--transition-fast),
              color 180ms var(--transition-fast);
}
.hero--neo .btn--primary {
  background: var(--color-accent);
  color: #000;
  box-shadow: 0 14px 35px rgba(0,0,0,0.18);
}
.hero--neo .btn--primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 18px 45px rgba(0,0,0,0.22);
}
.hero--neo .btn--ghost {
  border-color: var(--color-muted);
  background: transparent;
  color: var(--color-text);
}
.hero--neo .btn--ghost:hover { background: #f7f7f7; }

@media (max-width: 768px) {
  .hero--neo { padding: 4.5rem 6vw; }
  .hero--neo .hero__actions { flex-direction: column; align-items: flex-start; }
  .hero--neo .hero__meta { flex-direction: column; }
}
```

**Tokens (neo_editorial.md):** `--color-bg: #fff` · `--color-text: #1C1C1C` · `--color-accent: #00FFC8` · `--color-muted: #C5C5C5` · `--font-heading: 'Playfair Display'` · `--font-body: 'Plus Jakarta Sans'`

---

## HI-2: Spatial Depth Hero
**Stils:** spatial_depth.md | **Struktūra:** H3 (fullbleed) ar animētu orbit fonu
**Raksturojums:** radial gradient bg · bg-orbit blur animācija · pill tag ar glassmorphism · uppercase H1 · gradient CTA poga

```html
<section class="hero hero--spatial">
  <div class="hero__bg-orbit"></div>
  <div class="hero__inner">
    <div class="hero__tag">Immersive digital agency</div>
    <h1 class="hero__title">
      3D-first storytelling<br>for product launches that stick.
    </h1>
    <p class="hero__subtitle">
      We blend real-time 3D, motion, and clear UX to build launch sites
      your customers actually explore.
    </p>
    <div class="hero__actions">
      <a class="btn btn--primary" href="#showreel">Play showreel</a>
      <button class="btn btn--ghost">See launch frameworks</button>
    </div>
  </div>
</section>
```

```css
.hero--spatial {
  position: relative;
  padding: 7rem 7vw;
  background: radial-gradient(circle at top left, var(--color-primary) 0, var(--color-bg) 45%);
  color: var(--color-text);
  overflow: hidden;
}
.hero--spatial .hero__bg-orbit {
  position: absolute;
  inset: -40%;
  background:
    radial-gradient(circle at 10% 20%, rgba(113,250,255,0.16), transparent 55%),
    radial-gradient(circle at 80% 60%, rgba(94,51,255,0.22), transparent 55%);
  mix-blend-mode: screen;
  filter: blur(12px);
  animation: depthFloat 10s infinite ease-in-out;
}
.hero--spatial .hero__inner {
  position: relative;
  max-width: 64rem;
  margin: 0 auto;
}
.hero--spatial .hero__tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(184,184,194,0.4);
  background: rgba(15,23,42,0.7);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  backdrop-filter: blur(14px);
  margin-bottom: 1.8rem;
}
.hero--spatial .hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.9rem, 4.4vw, 3.7rem);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0 0 1.5rem;
}
.hero--spatial .hero__subtitle {
  max-width: 30rem;
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(184,184,194,0.9);
  margin-bottom: 2.25rem;
}
.hero--spatial .hero__actions {
  display: flex;
  gap: 1rem;
}
.hero--spatial .btn {
  padding: 0.85rem 1.8rem;
  border-radius: 999px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.hero--spatial .btn--primary {
  background: linear-gradient(120deg, var(--color-primary), var(--color-accent));
  color: #020617;
}
.hero--spatial .btn--primary:hover { transform: translateY(-1px); }
.hero--spatial .btn--ghost {
  border-color: rgba(184,184,194,0.55);
  background: rgba(15,23,42,0.7);
  color: var(--color-text);
}

@media (max-width: 768px) {
  .hero--spatial { padding: 4.5rem 6vw; }
  .hero--spatial .hero__subtitle { max-width: 100%; }
  .hero--spatial .hero__actions { flex-direction: column; align-items: flex-start; }
}
```

**Tokens (spatial_depth.md):** `--color-bg: #0B1120` · `--color-primary: #1F2C45` · `--color-accent: #71FAFF` · `--color-text: #fff` · `--font-heading: 'Bebas Neue'` · `--font-body: 'Space Grotesk'`
**Keyframe vajadzīgs:** `depthFloat` — skatīt `motion_patterns/depth_float.md`

---

## HI-3: Brutafresh Hero
**Stils:** brutafresh.md | **Struktūra:** H3 (split) — main teksts + stats kartīte labajā pusē
**Raksturojums:** meta rinda augšā ar border · uppercase H1 · stats card ar 2px border · 0px radius pogas

```html
<section class="hero hero--bruta">
  <header class="hero__top">
    <span>AK Studio</span>
    <span>Web · Product · Visual</span>
  </header>

  <div class="hero__grid">
    <div class="hero__main">
      <h1 class="hero__title">
        Sharp, no-bullshit web design<br>for teams that move fast.
      </h1>
      <p class="hero__subtitle">
        We help SaaS and product companies ship confident,
        conversion-ready sites in weeks — not quarters.
      </p>
      <div class="hero__actions">
        <a href="#brief" class="btn btn--primary">Start a project</a>
        <button class="btn btn--outline">Download capabilities deck</button>
      </div>
    </div>

    <div class="hero__card">
      <div class="hero__label">Recent launch</div>
      <div class="hero__stat">+24%</div>
      <p>Signup rate for a B2B AI platform after a full funnel redesign.</p>
    </div>
  </div>
</section>
```

```css
.hero--bruta {
  padding: 5.5rem 7vw 6.5rem;
  background: var(--color-bg);
  color: var(--color-text);
  border-top: 2px solid var(--color-border);
  border-bottom: 2px solid var(--color-border);
}
.hero--bruta .hero__top {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-body);
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  border-bottom: 2px solid var(--color-border);
  padding-bottom: 0.75rem;
  margin-bottom: 2.2rem;
}
.hero--bruta .hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 1.5fr);
  gap: 2.5rem;
}
.hero--bruta .hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.4rem, 3.4vw, 3rem);
  text-transform: uppercase;
  line-height: 1.1;
  margin: 0 0 1.25rem;
}
.hero--bruta .hero__subtitle {
  font-family: var(--font-body);
  max-width: 30rem;
  font-size: 0.98rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}
.hero--bruta .hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.hero--bruta .btn {
  padding: 0.85rem 1.8rem;
  border-radius: 0;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: transform 150ms, box-shadow 150ms, background 150ms, color 150ms;
}
.hero--bruta .btn--primary {
  background: var(--color-accent);
  color: #000;
  border: 2px solid #000;
}
.hero--bruta .btn--primary:hover {
  transform: translate(-3px, -3px);
  box-shadow: 3px 3px 0 #000;
}
.hero--bruta .btn--outline {
  background: var(--color-bg);
  color: var(--color-text);
  border: 2px solid #000;
}
.hero--bruta .btn--outline:hover {
  background: #000;
  color: var(--color-bg);
}
.hero--bruta .hero__card {
  border: 2px solid var(--color-text);
  padding: 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.hero--bruta .hero__label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  margin-bottom: 0.75rem;
}
.hero--bruta .hero__stat {
  font-family: var(--font-heading);
  font-size: 2.1rem;
  margin-bottom: 0.4rem;
}

@media (max-width: 900px) {
  .hero--bruta .hero__grid { grid-template-columns: 1fr; }
}
```

**Tokens (brutafresh.md):** `--color-bg: #FDFAF4` · `--color-text: #000` · `--color-accent: #FF6E00` · `--color-border: #000` · `--font-heading: 'Helvetica Neue', Arial Black` · `--font-body: 'Instrument Sans'`

---

## HI-4: Soft Motion Hero
**Stils:** softmotion.md | **Struktūra:** H1 (Centered) ar conic blob fonu labajā augšā
**Raksturojums:** conic-gradient blob (off-center) · glassmorphism pill badge · light weight H1 · dark CTA poga · 999px radius visur

```html
<section class="hero hero--soft">
  <div class="hero__blob"></div>
  <div class="hero__inner">
    <div class="hero__pill">AI-native design partner</div>
    <h1 class="hero__title">
      Interfaces that feel soft,<br>move naturally and convert.
    </h1>
    <p class="hero__subtitle">
      We pair human product thinking with motion-led UI to make your AI product
      feel warm, clear and trustworthy.
    </p>
    <div class="hero__actions">
      <a href="#intake" class="btn btn--primary">Share a brief</a>
      <button class="btn btn--ghost">See product demos</button>
    </div>
  </div>
</section>
```

```css
.hero--soft {
  position: relative;
  padding: 6rem 7vw 6.5rem;
  background: radial-gradient(circle at top right, var(--color-accent2), var(--color-bg));
  overflow: hidden;
}
.hero--soft .hero__blob {
  position: absolute;
  width: 38rem;
  height: 38rem;
  background: conic-gradient(
    from 140deg,
    var(--color-accent3),
    var(--color-accent4),
    var(--color-accent2)
  );
  filter: blur(40px);
  opacity: 0.65;
  top: -20%;
  right: -10%;
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blobMorph 18s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes blobMorph {
  from { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  to   { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
}
.hero--soft .hero__inner {
  position: relative;
  max-width: 40rem;
}
.hero--soft .hero__pill {
  display: inline-flex;
  padding: 0.35rem 0.95rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(8px);
  font-family: var(--font-body);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  margin-bottom: 1.5rem;
}
.hero--soft .hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.4rem, 3.4vw, 3rem);
  line-height: 1.1;
  font-weight: 300;
  margin: 0 0 1.25rem;
}
.hero--soft .hero__subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(40,35,45,0.78);
  margin-bottom: 2.1rem;
}
.hero--soft .hero__actions {
  display: flex;
  gap: 1rem;
}
.hero--soft .btn {
  padding: 0.85rem 1.8rem;
  border-radius: 999px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 300ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 300ms, background 200ms;
}
.hero--soft .btn--primary {
  background: #111827;
  color: #FDFCFF;
}
.hero--soft .btn--primary:hover {
  transform: translateY(-2px) scale(1.02);
}
.hero--soft .btn--ghost {
  border-color: rgba(24,24,27,0.14);
  background: rgba(255,255,255,0.8);
  color: var(--color-text);
}

@media (max-width: 768px) {
  .hero--soft { padding: 4.5rem 6vw 5.5rem; }
  .hero--soft .hero__actions { flex-direction: column; align-items: flex-start; }
}
```

**Tokens (softmotion.md):** `--color-bg: #FDFCFF` · `--color-accent2: #F9EFE8` · `--color-accent3: #D4C5F9` · `--color-accent4: #EEA7C0` · `--color-text: #2D2838` · `--font-heading: 'Nunito'` · `--font-body: 'Nunito'`

---

## HI-5: Grid Atelier Hero
**Stils:** gridatelier.md | **Struktūra:** H2 (split) ar meta-rinda augšā + stats tiles labajā
**Raksturojums:** 3-col meta row · 2.5:2 grid · tiles ar box-shadow un blink animācija · dashed outline tile · blue CTA

```html
<section class="hero hero--grid">
  <div class="hero__meta-row">
    <span>AK Design System Studio</span>
    <span>Riga · Remote-first</span>
    <span>Design, systems, dev</span>
  </div>

  <div class="hero__grid">
    <div class="hero__col hero__col--primary">
      <h1 class="hero__title">
        Systems-first websites<br>for teams who ship often.
      </h1>
      <p class="hero__subtitle">
        We build layout systems, tokens and components so your marketing
        and product teams can iterate without breaking the brand.
      </p>
      <div class="hero__actions">
        <a href="#systems" class="btn btn--primary">Explore system templates</a>
        <button class="btn btn--ghost">Audit my current site</button>
      </div>
    </div>

    <div class="hero__col hero__col--map">
      <div class="hero__tile">
        <span class="hero__tile-label">System coverage</span>
        <span class="hero__tile-value">27+</span>
        <span class="hero__tile-note">Page types documented</span>
      </div>
      <div class="hero__tile hero__tile--outline">
        <span class="hero__tile-label">Figma → Code</span>
        <span class="hero__tile-note">
          Tokens, grids, starter repos ready in week 2.
        </span>
      </div>
    </div>
  </div>
</section>
```

```css
.hero--grid {
  padding: 5.5rem 7vw 6.5rem;
  background: var(--color-surface);
  color: var(--color-text);
  border-top: 1px solid rgba(0,0,0,0.06);
  border-bottom: 1px solid rgba(0,0,0,0.06);
}
.hero--grid .hero__meta-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(0,0,0,0.06);
  padding-bottom: 0.85rem;
  margin-bottom: 2.4rem;
}
.hero--grid .hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 2.5fr) minmax(0, 2fr);
  gap: 2.75rem;
}
.hero--grid .hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.3rem, 3.2vw, 2.9rem);
  line-height: 1.15;
  margin: 0 0 1.35rem;
}
.hero--grid .hero__subtitle {
  font-family: var(--font-body);
  font-size: 0.98rem;
  line-height: 1.7;
  max-width: 30rem;
  margin-bottom: 2.1rem;
}
.hero--grid .hero__actions {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
}
.hero--grid .btn {
  padding: 0.75rem 1.6rem;
  border-radius: 0;
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 200ms, color 200ms, border-color 200ms;
}
.hero--grid .btn--primary {
  background: var(--color-accent-2);
  color: #f9fafb;
  box-shadow: 0 16px 30px rgba(0,71,255,0.25);
}
.hero--grid .btn--primary:hover { background: #003ACC; }
.hero--grid .btn--ghost {
  border-color: rgba(0,0,0,0.12);
  background: #fff;
  color: var(--color-text);
}
.hero--grid .btn--ghost:hover { background: var(--color-surface); }
.hero--grid .hero__col--map {
  display: grid;
  gap: 1rem;
  align-content: flex-start;
}
.hero--grid .hero__tile {
  background: #fff;
  border-radius: 0.9rem;
  padding: 1.1rem 1.3rem;
  box-shadow: 0 14px 35px rgba(15,23,42,0.06);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  animation: blinkHighlight 4s ease-in-out infinite alternate;
}
.hero--grid .hero__tile--outline {
  box-shadow: none;
  border: 1px dashed rgba(0,0,0,0.12);
  border-radius: 0.9rem;
  animation: none;
}
.hero--grid .hero__tile-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--color-accent-1);
  margin-bottom: 0.25rem;
}
.hero--grid .hero__tile-value {
  font-family: var(--font-heading);
  font-size: 2.1rem;
  font-weight: 700;
}
.hero--grid .hero__tile-note {
  font-size: 0.85rem;
  opacity: 0.8;
}

@media (max-width: 900px) {
  .hero--grid .hero__meta-row { grid-template-columns: 1fr; row-gap: 0.25rem; }
  .hero--grid .hero__grid { grid-template-columns: 1fr; }
}
```

**Tokens (gridatelier.md):** `--color-surface: #F7F9FA` · `--color-text: #191919` · `--color-accent-1: #FF7B00` · `--color-accent-2: #0047FF` · `--font-heading: 'Inter'` · `--font-body: 'Inter'` · `--font-mono: 'JetBrains Mono'`
**Keyframe vajadzīgs:** `blinkHighlight` — skatīt `motion_patterns/ui_blink.md`

---

## HI-6 — 3D Spline Hero (Spatial Depth / 3D-first)

**Stils:** spatial_depth.md · dark nav + neon violet/aqua · Spline embed kā galvenā vizuālā
**Layout:** split 1.4fr/1.6fr · copy kreisajā · 3D scene labajā

```html
<section class="hero hero--3d">
  <div class="hero3d__inner">
    <div class="hero3d__copy">
      <p class="hero3d__eyebrow">3D-first digital studio</p>
      <h1 class="hero3d__title">Launch sites with<br>real-time product stories.</h1>
      <p class="hero3d__subtitle">We design and build interactive 3D experiences that make brands unforgettable — from product launches to immersive campaigns.</p>
      <div class="hero3d__actions">
        <button class="btn btn--primary" id="playShowreel">Play showreel</button>
        <button class="btn btn--ghost">See interaction breakdown</button>
      </div>
    </div>
    <div class="hero3d__scene">
      <iframe
        src="https://my.spline.design/your-scene-url/"
        frameborder="0"
        loading="lazy"
        class="hero3d__iframe"
        aria-label="Interactive 3D product scene"
      ></iframe>
    </div>
  </div>
</section>
```

```css
.hero--3d {
  padding: 6rem 7vw;
  background: radial-gradient(circle at top left, #5e33ff 0, #0b1120 50%);
  color: #e5e7eb;
  overflow: hidden;
}
.hero3d__inner {
  max-width: 78rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.6fr);
  gap: 3.2rem;
  align-items: center;
}
.hero3d__eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #71faff;
  margin-bottom: 1rem;
}
.hero3d__title {
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}
.hero3d__subtitle {
  font-size: 1.05rem;
  line-height: 1.65;
  color: #94a3b8;
  max-width: 36ch;
  margin-bottom: 2rem;
}
.hero3d__actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.hero3d__scene {
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 40px 80px rgba(15, 23, 42, 0.75);
}
.hero3d__iframe {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: radial-gradient(circle at 20% 20%, #71faff, #0f172a);
}
@media (max-width: 960px) {
  .hero3d__inner { grid-template-columns: 1fr; }
  .hero3d__scene { order: -1; }
}
```

**Piezīmes:**
- Spline URL → aizstāt ar `https://my.spline.design/[scene-id]/` pēc eksportēšanas
- `loading="lazy"` — iframe ielādējas tikai kad viewport tuvumā (performance)
- Mobilajā scene dodas virs copy (`order: -1`) — vizuāli spēcīgāk
- `aria-label` — accessibility prasība interaktīvam iframe
- Fallback: ja Spline neatbalstīts, iframe parāda Spline statisko preview attēlu

---

## HI-7: Headline Flood Hero
**Stils:** luxury_editorial.md V4 (Mono Fashion Photo) | **Struktūra:** H6 (editorial fullbleed)
**Raksturojums:** Kondensēts virsraksts pilnā viewport platumā — burtu augstums aizñem visu ekrāna augšu. Portrets/attēls peldoši zemāk, mix-blend-mode: multiply. Nav CTA. Tikai zīmols kā vizuāls.

**Source:** JUUN.J About page — "KNOW JUUN.J" hero 2024

```html
<section class="hero hero--flood">
  <div class="hero-flood__nav">
    <span class="hero-flood__logo">ZĪMOLS</span>
    <nav class="hero-flood__links">
      <a href="#">Par mums</a>
      <a href="#">Kampaņas</a>
      <a href="#">Produkti</a>
    </nav>
    <a href="#kontakti" class="hero-flood__cta">Sazināties →</a>
  </div>

  <div class="hero-flood__headline-wrap">
    <h1 class="hero-flood__title">IEPAZĪSTI ZĪMOLU</h1>
  </div>

  <div class="hero-flood__portrait">
    <img
      src="images/portrait.jpg"
      alt="Portrets"
      class="hero-flood__img"
      loading="eager"
    >
    <div class="hero-flood__aside">
      <p class="hero-flood__aside-label">BRAND STORY</p>
      <p class="hero-flood__aside-body">
        Viena teikuma apraksts — kas virza zīmolu.
      </p>
    </div>
  </div>
</section>
```

```css
/* HEADLINE FLOOD HERO — Layout CSS (kopēt verbatim) */
.hero--flood {
  position: relative;
  background: #fff;
  color: #000;
  overflow: hidden;
  min-height: 100vh;
}

/* Nav */
.hero-flood__nav {
  position: absolute;
  top: 0; left: 0; right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 3vw;
  z-index: 10;
}
.hero-flood__logo {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.hero-flood__links {
  display: flex;
  gap: 2.5rem;
}
.hero-flood__links a {
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  color: #000;
  opacity: 0.75;
  transition: opacity 0.2s;
}
.hero-flood__links a:hover { opacity: 1; }
.hero-flood__cta {
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  color: #000;
}

/* Headline — pilna platuma, izkrīt ārpus ekrāna */
.hero-flood__headline-wrap {
  padding-top: 3.5rem;
  overflow: hidden;
}
.hero-flood__title {
  font-family: 'Barlow Condensed', 'Bebas Neue', Arial Black, sans-serif;
  font-size: clamp(14vw, 19vw, 22vw);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  margin: 0;
  padding: 0 2vw;
  /* Teksts var apklāt attēlu — tas ir plānots */
}

/* Portreta zona — attēls brīvi pozicionēts */
.hero-flood__portrait {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-top: -8vw; /* pārklāšanās ar headline */
  padding: 0 3vw;
}
.hero-flood__img {
  width: 55%;
  max-width: 520px;
  object-fit: cover;
  filter: grayscale(1);
  mix-blend-mode: multiply;
  display: block;
}
.hero-flood__aside {
  position: absolute;
  right: 4vw;
  top: 10%;
  max-width: 220px;
}
.hero-flood__aside-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  opacity: 0.45;
}
.hero-flood__aside-body {
  font-size: 13px;
  line-height: 1.6;
  opacity: 0.75;
}

@media (max-width: 768px) {
  .hero-flood__title {
    font-size: clamp(16vw, 22vw, 26vw);
    padding: 0 4vw;
  }
  .hero-flood__portrait { flex-direction: column; }
  .hero-flood__img { width: 100%; max-width: 100%; }
  .hero-flood__aside { position: static; margin-top: 1.5rem; max-width: 100%; }
  .hero-flood__links { display: none; }
}
```

**Tokens (luxury_editorial.md V4):** `--color-bg: #FFFFFF` · `--color-text: #000000` · `--color-muted: #888888` · `--font-heading: 'Barlow Condensed', 900` · `--font-body: Helvetica Neue, 300`

**Kā pielāgot:**
- `hero-flood__title` font-size → vairāk/mazāk vw pēc virsraksta garuma
- `hero-flood__img` mix-blend-mode: multiply → darbojas tikai uz balta fona
- Ja vairāki attēli → pievienot kā `position: absolute` ar dažādiem top/left vērtībām

---

## HI-8: Personal Profile Hero
**Stils:** minimal_saas.md V1 | **Struktūra:** H1 (centered/left-aligned)
**Raksturojums:** Circular avatar + availability badge + virsraksts + social icons + CTA. Personisks, silts — freelancer/personal brand hero. Bez lieliem virsrakstiem, ar cilvēcisku pieeju.

**Source:** Minimalist portfolio screenshot 2024

```html
<section class="hero hero--profile">
  <!-- Availability badge — augšā labajā -->
  <div class="hero-profile__availability">
    <span class="hero-profile__avail-dot"></span>
    <span class="hero-profile__avail-date">Aug 07 2024</span>
    <span class="hero-profile__avail-status">Available for new Project</span>
  </div>

  <div class="hero-profile__inner">
    <!-- Kreisā kolonna: persona + CTA -->
    <div class="hero-profile__left">
      <div class="hero-profile__identity">
        <img
          class="hero-profile__avatar"
          src="images/avatar.jpg"
          alt="Vārds Uzvārds"
          width="56" height="56"
          loading="eager"
        >
        <div>
          <p class="hero-profile__name">Vārds Uzvārds</p>
          <p class="hero-profile__title">UI/UX Designer</p>
        </div>
      </div>

      <h1 class="hero-profile__headline">
        Designing software that works effortlessly.
      </h1>

      <div class="hero-profile__social">
        <a href="#" class="hero-profile__social-link" aria-label="Dribbble">
          <!-- SVG ikona 20×20 -->
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M5 9h14M8 5c2 4 3 9 3 14" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>
        </a>
        <a href="#" class="hero-profile__social-link" aria-label="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M8 11v5M8 8v.5M12 16v-3a2 2 0 014 0v3M12 11v5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>
        </a>
        <!-- + Twitter/X, Behance utt. -->
      </div>

      <a href="#contact" class="hero-profile__cta">Start a Project</a>
    </div>

    <!-- Labā kolonna: intro teksts + social proof mini-stat -->
    <div class="hero-profile__right">
      <p class="hero-profile__bio">
        Es esmu [vārds] — [pāris teikumi par specializāciju, pieeju, vērtībām].
        Specializējos [jomā] un palīdzu uzņēmumiem [rezultāts].
      </p>
      <div class="hero-profile__stats">
        <div class="hero-profile__stat">
          <span class="hero-profile__stat-val">50+</span>
          <span class="hero-profile__stat-label">Projekti</span>
        </div>
        <div class="hero-profile__stat">
          <span class="hero-profile__stat-val">5+</span>
          <span class="hero-profile__stat-label">Gadi pieredzē</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

```css
/* PERSONAL PROFILE HERO — Layout CSS (kopēt verbatim) */
.hero--profile {
  position: relative;
  padding: clamp(48px, 8vh, 80px) 0 clamp(40px, 6vh, 64px);
  background: var(--color-bg, #FAFAFA);
  overflow: hidden;
}

/* Availability badge — augšā labajā */
.hero-profile__availability {
  position: absolute;
  top: 20px; right: 24px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  opacity: 0.6;
}
.hero-profile__avail-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #22c55e; /* zaļš = pieejams */
  flex-shrink: 0;
  animation: availPulse 2s ease-in-out infinite;
}
@keyframes availPulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}
.hero-profile__avail-date   { color: var(--color-muted); }
.hero-profile__avail-status { font-weight: 500; }

/* Satura izkārtojums */
.hero-profile__inner {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
  max-width: var(--fp-max-width, 860px);
  margin: 0 auto;
  padding: 0 var(--fp-padding, 32px);
}

/* Avatar + vārds */
.hero-profile__identity {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.hero-profile__avatar {
  width: 56px; height: 56px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 0 0 2px #fff, 0 0 0 3px rgba(0,0,0,0.08);
}
.hero-profile__name {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 2px;
}
.hero-profile__title {
  font-size: 12px;
  opacity: 0.5;
  margin: 0;
}

/* Headline */
.hero-profile__headline {
  font-size: clamp(1.6rem, 3.2vw, 2.4rem);
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.02em;
  margin: 0 0 24px;
}

/* Social icons */
.hero-profile__social {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}
.hero-profile__social-link {
  color: var(--color-text);
  opacity: 0.45;
  transition: opacity 0.15s;
  display: flex;
}
.hero-profile__social-link:hover { opacity: 1; }

/* CTA */
.hero-profile__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #111;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  padding: 10px 22px;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.15s, transform 0.15s;
}
.hero-profile__cta:hover {
  background: #333;
  transform: translateY(-1px);
}

/* Labā kolonna */
.hero-profile__bio {
  font-size: 14px;
  line-height: 1.7;
  opacity: 0.7;
  margin: 0 0 24px;
  max-width: 340px;
}
.hero-profile__stats {
  display: flex;
  gap: 32px;
}
.hero-profile__stat-val {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hero-profile__stat-label {
  font-size: 11px;
  opacity: 0.45;
  letter-spacing: 0.04em;
}

@media (max-width: 640px) {
  .hero-profile__inner {
    grid-template-columns: 1fr;
  }
  .hero-profile__availability { position: static; margin-bottom: 16px; }
  .hero-profile__headline { font-size: clamp(1.4rem, 6vw, 2rem); }
}
```

**Tokens (minimal_saas.md V1):** `--color-bg: #FAFAFA` · `--color-text: #111` · `--color-muted: #888` · `--fp-max-width: 860px`

**Kā pielāgot:**
- Availability badge krāsa: zaļa `#22c55e` (pieejams) · dzeltena `#eab308` (drīz) · pelēka (nav pieejams)
- Statistika (50+ / 5+): mainīt vai izdzēst ja nav relevanta
- Bio labajā var aizstāt ar klienta logos vai partneru logo strip

---

## HI-9: Inline Portrait Hero
**Stils:** editorial_photo.md V1 (Sport Lifestyle Editorial) · luxury_editorial.md V4
**Raksturojums:** Masīvs multi-rindu virsraksts (clamp 9vw–14vw) kondensētā groteskā · circular portretiņš (100–140px) iebūvēts STARP vārdiem vienā headline rindā · ghosted monogram burts kā fona elements · mazs "(GADS)" anotācija augšā labajā
**Source:** Zwinkle photography portfolio 2024

```
┌──────────────────────────────────────────────┐
│                              (2024)           │
│  T H E                                        │
│  L I F E  [○ foto]  O F                       │
│  A  M O T O                                   │
│                                               │
│  01 Sprint  02 Focus  03 Victory              │
│  [photo]    [photo]   [photo]                 │
└──────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--inline-portrait">
  <span class="hero-ip__year" aria-hidden="true">(2024)</span>

  <!-- Ghosted watermark burts -->
  <span class="hero-ip__ghost" aria-hidden="true">Z</span>

  <h1 class="hero-ip__headline">
    <span class="hero-ip__line">THE</span>
    <span class="hero-ip__line hero-ip__line--portrait">
      LIFE
      <img class="hero-ip__portrait" src="images/hero-portrait.jpg" alt="Portrets" width="120" height="120" loading="eager">
      OF
    </span>
    <span class="hero-ip__line">A MOTO</span>
  </h1>

  <!-- Numurētās foto anotācijas -->
  <nav class="hero-ip__annotations" aria-label="Foto sadaļas">
    <span>01 Finish Line</span>
    <span>02 Determination</span>
    <span>03 Grit</span>
  </nav>

  <!-- Foto klasteris zem headline -->
  <div class="hero-ip__photos" aria-hidden="true">
    <img src="images/photo-1.jpg" alt="">
    <img src="images/photo-2.jpg" alt="">
    <img src="images/photo-3.jpg" alt="">
  </div>
</section>
```

**CSS (kopēt verbatim):**
```css
.hero--inline-portrait {
  position: relative;
  overflow: hidden;
  padding: clamp(48px, 8vw, 96px) clamp(24px, 5vw, 64px) clamp(32px, 5vw, 64px);
  background: #EEECEA; /* editorial_photo warm gray */
}

/* Gads anotācija */
.hero-ip__year {
  position: absolute;
  top: clamp(16px, 3vw, 32px);
  right: clamp(24px, 5vw, 64px);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.4;
  font-family: 'Inter', sans-serif;
}

/* Ghosted monogram */
.hero-ip__ghost {
  position: absolute;
  top: 50%;
  left: -0.1em;
  transform: translateY(-55%);
  font-family: 'Anton', 'Barlow Condensed', sans-serif;
  font-size: clamp(40vw, 50vw, 60vw);
  font-weight: 900;
  line-height: 1;
  color: currentColor;
  opacity: 0.04;
  pointer-events: none;
  user-select: none;
  text-transform: uppercase;
}

/* Galvenais headline */
.hero-ip__headline {
  font-family: 'Anton', 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(9vw, 12vw, 14vw);
  line-height: 0.92;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: #0D0D0A;
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0 0 clamp(24px, 4vw, 48px);
}
.hero-ip__line {
  display: block;
}

/* Rinda ar iebūvētu portretiņu */
.hero-ip__line--portrait {
  display: flex;
  align-items: center;
  gap: 0.15em;
}

/* Circular portretiņš headline iekšā */
.hero-ip__portrait {
  width: clamp(80px, 10vw, 140px);
  height: clamp(80px, 10vw, 140px);
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  /* Clip-path reveal animācija — inicializēta ar JS */
  clip-path: circle(0% at 50% 50%);
  transition: clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.hero-ip__portrait.is-revealed {
  clip-path: circle(50% at 50% 50%);
}

/* Numurētās anotācijas */
.hero-ip__annotations {
  display: flex;
  gap: clamp(16px, 3vw, 40px);
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.4;
  margin-bottom: clamp(24px, 4vw, 48px);
}

/* Foto klasteris */
.hero-ip__photos {
  display: flex;
  gap: clamp(8px, 1.5vw, 16px);
  align-items: flex-end;
}
.hero-ip__photos img {
  height: clamp(160px, 20vw, 280px);
  width: auto;
  object-fit: cover;
  flex: 1 1 auto;
  max-width: 33%;
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.hero-ip__photos img:hover {
  opacity: 0.85;
  transform: scale(1.02);
}

@media (max-width: 640px) {
  .hero-ip__line--portrait { flex-wrap: wrap; }
  .hero-ip__portrait { width: 60px; height: 60px; }
  .hero-ip__photos { flex-wrap: wrap; }
  .hero-ip__photos img { max-width: 48%; }
}
```

**JS — portretiņa reveal + anotāciju stagger:**
```javascript
// Portretiņa reveal pēc 300ms
setTimeout(() => {
  document.querySelector('.hero-ip__portrait')?.classList.add('is-revealed');
}, 300);

// Anotāciju fade-in stagger
document.querySelectorAll('.hero-ip__annotations span').forEach((el, i) => {
  el.style.opacity = 0;
  setTimeout(() => { el.style.transition = 'opacity 0.4s'; el.style.opacity = 0.4; }, 600 + i * 80);
});
```

**Kad izmantot:**
- Fotografi, videografi, sport lifestyle brendi
- Kad foto IR saturs (ne dekorācija) — portretiņš headline iekšā ir paziņojums
- Kopā ar `editorial_photo.md V1` stilu un `photographic_storyteller` layout
- Nav piemērots SaaS, corporate, e-commerce

---

## HI-10: Portrait Cutout Split Hero
**Stils:** aurora_personal.md V1 · minimal_saas.md V1
**Raksturojums:** Divkolonu split — kreisajā teksts ar circle CTA poga + vertikālie social links, labajā lielformāta portreta foto (ne circular) ar aurora gradient blob fona aiz tā. Vārds ar terminal periodu kā paraksts.
**Source:** Davis Workman portfolio exploration, Dribbble 2024

```
┌───────────────────────────────────────────────────┐
│ │FollowUs                                          │
│ │                                                  │
│ A WEB DESIGNER                                     │
│                                                    │
│  Davis              [  lielformāta portreta foto  ]│
│  Workman.           [  aurora blob fons aiz foto  ]│
│                                                    │
│  Bio teksts 2 rindas.                              │
│                                                    │
│  (⊙ Let's Talk)     [                             ]│
│  ● ● ●  soc. ikonas [                             ]│
└───────────────────────────────────────────────────┘
```

**HTML struktūra:**
```html
<section class="hero hero--portrait-split">
  <!-- Aurora blobs -->
  <span class="aurora-blob aurora-blob--1" aria-hidden="true"></span>
  <span class="aurora-blob aurora-blob--2" aria-hidden="true"></span>
  <span class="aurora-blob aurora-blob--3" aria-hidden="true"></span>

  <!-- Vertikālie social links kreisajā -->
  <div class="hero-ps__social-side" aria-label="Sociālie tīkli">
    <span class="hero-ps__follow-label" aria-hidden="true">Follow Us</span>
    <div class="hero-ps__social-icons">
      <a href="#" aria-label="Instagram">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><!-- ig icon --></svg>
      </a>
      <a href="#" aria-label="Twitter/X">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><!-- x icon --></svg>
      </a>
      <a href="#" aria-label="Dribbble">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><!-- dribbble icon --></svg>
      </a>
    </div>
  </div>

  <div class="hero-ps__inner">
    <!-- Kreisā kolonna — saturs -->
    <div class="hero-ps__content">
      <p class="hero-ps__label">A Web Designer</p>
      <h1 class="hero-ps__name">
        Davis<br>Workman<span class="hero-ps__period" aria-hidden="true">.</span>
      </h1>
      <p class="hero-ps__bio">
        I'm a UI designer with 7 years of experience,<br>
        building clean, user-centered digital products.
      </p>
      <a href="#contact" class="btn-circle">Let's<br>Talk</a>
      <div class="hero-ps__icons" aria-label="Sociālie tīkli">
        <!-- ikonu rinda zem CTA -->
        <a href="#" aria-label="Instagram"><svg width="18" height="18"><!-- ig --></svg></a>
        <a href="#" aria-label="Twitter"><svg width="18" height="18"><!-- x --></svg></a>
        <a href="#" aria-label="Dribbble"><svg width="18" height="18"><!-- db --></svg></a>
      </div>
    </div>

    <!-- Labā kolonna — foto -->
    <div class="hero-ps__photo-wrap">
      <img class="hero-ps__photo" src="images/portrait.jpg" alt="Davis Workman — UI Designer" width="560" height="700" loading="eager">
    </div>
  </div>
</section>
```

**CSS (kopēt verbatim):**
```css
.hero--portrait-split {
  position: relative;
  overflow: hidden;
  min-height: 100svh;
  display: flex;
  align-items: center;
  background: #fff;
  padding: 0 clamp(24px, 5vw, 64px);
}

/* Vertikālie social kreisajā */
.hero-ps__social-side {
  position: absolute;
  left: clamp(12px, 2vw, 24px);
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  z-index: 2;
}
.hero-ps__follow-label {
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.4;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  margin-bottom: 8px;
}
.hero-ps__social-icons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.hero-ps__social-icons a {
  opacity: 0.45;
  transition: opacity 0.15s;
  color: inherit;
}
.hero-ps__social-icons a:hover { opacity: 1; }

/* 2-kolonu grid */
.hero-ps__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(24px, 4vw, 64px);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  z-index: 1;
  padding-left: 40px; /* vieta soc. links */
}

/* Teksts */
.hero-ps__label {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.45;
  margin: 0 0 20px;
}
.hero-ps__name {
  font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
  font-weight: 800;
  font-size: clamp(3rem, 6vw, 5.5rem);
  line-height: 1.0;
  letter-spacing: -0.03em;
  color: #0A0A0A;
  margin: 0 0 24px;
}
.hero-ps__period {
  color: #0A0A0A; /* var mainīt uz akcentu krāsu */
}
.hero-ps__bio {
  font-size: 14px;
  line-height: 1.7;
  opacity: 0.65;
  max-width: 360px;
  margin: 0 0 32px;
}

/* Circle poga — no aurora_personal.md */
.btn-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  border: 1.5px solid rgba(0,0,0,0.7);
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  line-height: 1.3;
  text-decoration: none;
  color: #0A0A0A;
  transition: background 0.25s, color 0.25s, transform 0.2s;
  margin-bottom: 24px;
}
.btn-circle:hover {
  background: #0A0A0A;
  color: #fff;
  transform: scale(1.05);
}

/* Ikonu rinda zem CTA */
.hero-ps__icons {
  display: flex;
  gap: 16px;
}
.hero-ps__icons a {
  opacity: 0.4;
  color: inherit;
  transition: opacity 0.15s;
}
.hero-ps__icons a:hover { opacity: 1; }

/* Foto */
.hero-ps__photo-wrap {
  position: relative;
  display: flex;
  justify-content: flex-end;
}
.hero-ps__photo {
  width: 100%;
  max-width: 520px;
  height: auto;
  object-fit: cover;
  object-position: top center;
  border-radius: 4px;
  display: block;
}

/* Mobile */
@media (max-width: 768px) {
  .hero-ps__inner {
    grid-template-columns: 1fr;
    padding-left: 0;
    padding-top: 60px;
  }
  .hero-ps__social-side { display: none; }
  .hero-ps__photo { max-width: 100%; max-height: 50vw; object-fit: cover; }
  .hero-ps__name { font-size: clamp(2.2rem, 10vw, 3.5rem); }
}
```

**Tokens:** `--font-display: 'Plus Jakarta Sans'` · `--aurora-1/2/3` no `aurora_mesh.md`

**Kad izmantot:**
- UI/UX dizaineri, web izstrādātāji, radošie freelanceri
- Kopā ar `aurora_personal.md` stilu un `aurora_mesh.md` krāsu sistēmu
- Kad persona IR produkts — vārds + seja + paraksts
- Nav piemērots aģentūrai, korporācijai, produktam (tikai personal brand)
