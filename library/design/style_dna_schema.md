# Style DNA Schema

Strukturēts dizaina apraksts — pārvērš redzamo dizainu (screenshot/video) par bibliotēkas ierakstu ar kartējumu uz library kodiem.

---

## JSON struktūra

```json
{
  "source": "URL vai apraksts",
  "captured_at": "YYYY-MM-DD",
  "style": "[styles/ faila nosaukums]",
  "style_variant": "Variant N",

  "layout_type": "[layouts/ faila nosaukums]",
  "section_order": ["hero", "narrative", "proof", "feature", "conversion"],

  "hero_type": {
    "pattern": "H[N]",
    "implementation": "HI-[N]",
    "layout_variant": "[no hero_entropy.layout_variants]",
    "media": "image | video | 3d_model | collage | animated_illustration"
  },

  "grid_system": {
    "feature_pattern": "F[N]",
    "density": "3-col | 2-col | bento | editorial | masonry",
    "rhythm": "tight | balanced | airy"
  },

  "motion_profile": {
    "primary": "[motion_patterns/ faila nosaukums]",
    "timing_preset": "minimal | standard | dramatic | editorial",
    "scroll_direction": "up | left | right | scale",
    "has_preloader": true,
    "has_custom_cursor": false
  },

  "hover_profile": {
    "button": "HV-B[N]",
    "card":   "HV-C[N]",
    "image":  "HV-I[N]",
    "nav":    "HV-N[N]"
  },

  "color_profile": {
    "mode": "light | dark | mixed",
    "bg_hex": "#XXXXXX",
    "text_hex": "#XXXXXX",
    "accent_hex": "#XXXXXX",
    "accent_count": 1,
    "color_system_ref": "[color_systems/ fails vai null]"
  },

  "typography_profile": {
    "heading_font": "Font nosaukums",
    "body_font": "Font nosaukums",
    "heading_style": "serif | sans | mono | display",
    "size_scale": "tight | standard | large | editorial",
    "tracking": "tight | normal | wide | ultra-wide"
  },

  "unique_elements": [
    "Unikāli vizuālie/interakcijai elementi (grain, custom cursor, horizontal scroll utt.)"
  ],

  "library_additions": {
    "new_style": null,
    "new_layout": null,
    "new_section_patterns": [],
    "new_motion_patterns": [],
    "new_color_system": null
  }
}
```

---

## Kartējums → DESIGN_DECISION

Style DNA tieši kartējas uz chief_agent.md DESIGN_DECISION:

| Style DNA lauks | DESIGN_DECISION lauks |
|---|---|
| `style` | `STYLE` |
| `layout_type` | `LAYOUT` |
| `hero_type.pattern` + `hero_type.implementation` | `HERO.pattern` |
| `hero_type.layout_variant` | `HERO.layout` |
| `hero_type.media` | `HERO.media` |
| `motion_profile.primary` | `MOTION.Primary` |
| `hover_profile.*` | `COMPONENT_VARIANTS` hover |
| `grid_system.feature_pattern` | `SECTIONS` F[N] slot |

---

## Izmantošana /CAPTURE laikā

Pēc bibliotēkas failu atjaunināšanas (SOLIS 5), CAPTURE outputā pievienot:

```
━━━ STYLE DNA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{
  "source": "[URL]",
  "style": "[nosaukums]",
  "layout_type": "[nosaukums]",
  "hero_type": { "pattern": "H[N]", "implementation": "HI-[N]" },
  "motion_profile": { "primary": "[nosaukums]", "timing_preset": "[preset]" },
  "hover_profile": { "button": "HV-B[N]", "card": "HV-C[N]", "image": "HV-I[N]", "nav": "HV-N[N]" },
  "color_profile": { "mode": "light|dark", "bg_hex": "#...", "accent_hex": "#..." },
  "typography_profile": { "heading_font": "...", "body_font": "..." }
}
Saglabāts: library/design/style_dna/[source-slug].json
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Style DNA mape

```
library/design/style_dna/
├── [source-slug].json    ← katrs CAPTURE ģenerē vienu failu
└── ...
```

AI F5 fāzē var nolasīt šos failus lai izvairītos no atkārtošanās.
