# Mobile Library — App, PWA un iOS arhitektūra

## Aģenti

| Aģents | Fails | Loma |
|--------|-------|------|
| F10 — App Flow Architect | `agents/mobile/app-architect.md` | Vispārīgs mobile UX flow |
| F11 — iOS Architecture Specialist | `agents/mobile/ios-architect.md` | SwiftUI/UIKit, MVVM, APNs |
| F12 — App Store Submission Agent | `agents/mobile/appstore-agent.md` | ASO, screenshots, compliance |

---

## Struktūra

```
library/mobile/
├── HOW_TO_USE.md         ← šis fails
│
├── ios/                  ← iOS natīvās lietotnes (Swift/SwiftUI)
│   ├── HOW_TO_USE.md         ← iOS bibliotēkas indekss
│   ├── architecture/
│   │   └── swiftui_vs_uikit.md   ← lēmumu matrica (kad katrs)
│   └── appstore/
│       └── review_guidelines_lv.md ← Top 15 noraidījumu iemesli LV
│
├── pwa/                  ← Progressive Web App (plānots)
│   ├── pwa_setup.md
│   └── offline_patterns.md
│
├── ui_patterns/          ← Mobile UI (plānots)
│   ├── bottom_nav.md
│   ├── touch_gestures.md
│   └── mobile_forms.md
│
└── performance/          ← Mobile ātrums (plānots)
    ├── lazy_loading.md
    └── bundle_size.md
```

---

## Atlases loģika

```
PROJECT_TYPE →
  ios_native_app → ios/architecture/ + ios/appstore/ (F11 + F12)
  mobile_app     → ui_patterns/ + performance/ (F10)
  PWA            → pwa/ + performance/ (F10)
```

---

## Promti

iOS-specifiskie promti glabājas `prompts/ios/` — atdalīti no web promptiem:
- `prompts/ios/F4_ios_tech.txt` — tech stack (Xcode, backend, push)
- `prompts/ios/F11_ios_arch.txt` — arhitektūras lēmumi
- `prompts/ios/F12_appstore.txt` — App Store metadata + compliance
