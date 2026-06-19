# Color System: Digital Sanctuary

**Mood:** Focused productivity, deep concentration, premium dark
**Use with:** iOS productivity apps, focus/timer tools, wellness apps, minimal SaaS
**Source:** Obsidian Flow — Focus Lock iOS app design system (2025)

---

## Palette: Amber × Teal on Deep Navy

```
/* Surfaces */
--bg:              #0B1326   /* Deep Navy — primary background */
--surface:         #0B1326   /* same as bg */
--surface-low:     #131B2E   /* elevated cards, bottom sheets */
--surface-high:    #222A3D   /* chip backgrounds, icon fills */
--surface-highest: #2D3449   /* disabled states, inactive track */

/* Brand */
--primary:         #FFB95F   /* Amber — Focus, CTAs, active states */
--primary-dark:    #B47200   /* Amber dark — gradient end */
--secondary:       #4EDEA3   /* Teal — Break/success, badges */
--on-primary:      #472A00   /* Text on amber background */

/* Text */
--text:            #DAE2FD   /* Primary text — slightly cool white */
--text-variant:    #C6C6CD   /* Secondary text, labels */
--outline-variant: #45464D   /* Borders, dividers */
```

### Gradient recipes

```
/* Amber CTA gradient */
background: linear-gradient(135deg, #FFB95F 0%, #B47200 100%);

/* Amber ring / progress */
background: linear-gradient(from top-leading: #FFB95F, to bottom-trailing: #B47200);

/* Amber → Teal hero accent (rare use) */
background: linear-gradient(180deg, #FFB95F 0%, #4EDEA3 100%);
```

### Glow / ambient recipes

```
/* Amber glow — ambient behind timer ring */
box-shadow: 0 0 60px 20px rgba(255, 185, 95, 0.06);
filter: blur(60px);

/* Teal dot pulse — active indicator */
box-shadow: 0 0 8px 2px rgba(78, 222, 163, 0.8);

/* Card ambient — top-right corner */
background: radial-gradient(circle at 80% 20%, rgba(255,185,95,0.08), transparent 60%);
```

---

## Usage Rules

- Background: vienmēr `#0B1326` — ne melns, bet tumši zilganā navy
- Amber (`#FFB95F`) = focus state, aktīvs elements, CTA — vienmēr ar gradient
- Teal (`#4EDEA3`) = break/success/badge — neizmantot CTA pogām
- Kartītes: `#131B2E` fons + `#45464D` 15% opacity border
- Text uz amber: `#472A00` (tumši brūns) — ne balts!
- Icon container fill: `color.opacity(0.12)` uz dark surface
- Neizmantot tīru `#000000` vai `#FFFFFF` — vienmēr design token
- Glass effect: `.ultraThinMaterial` + `Color(hex:"1B2339").opacity(0.7)`

---

## iOS Swift Tokens (AccentColor.swift)

```swift
// Surfaces
static let dsBackground        = Color(hex: "0B1326")
static let dsSurfaceLow        = Color(hex: "131B2E")
static let dsSurfaceHigh       = Color(hex: "222A3D")
static let dsSurfaceHighest    = Color(hex: "2D3449")

// Brand
static let dsPrimary           = Color(hex: "FFB95F")
static let dsSecondary         = Color(hex: "4EDEA3")
static let dsOnPrimary         = Color(hex: "472A00")

// Text
static let dsOnBackground      = Color(hex: "DAE2FD")
static let dsOnSurfaceVariant  = Color(hex: "C6C6CD")
static let dsOutlineVariant    = Color(hex: "45464D")
```

---

## Atbilstošie stili

- `styles/system_dashboard.md` — datu/metrikas ekrāniem
- `styles/dark_tech.md` — web versija (citi akcenti)
- Apple HIG Dark Mode princips — bet ar brand warmth (amber nevis blue)
