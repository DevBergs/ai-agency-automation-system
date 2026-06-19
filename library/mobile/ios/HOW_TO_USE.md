# library/mobile/ios/ — iOS Native App Bibliotēka

Izmanto ar PROJECT_TYPE = ios_native_app.

## Struktūra

```
library/mobile/ios/
├── HOW_TO_USE.md              ← šis fails
├── architecture/
│   └── swiftui_vs_uikit.md   ← F11: UI framework lēmumu matrica
├── appstore/
│   └── review_guidelines_lv.md ← F12: App Store noraidījumu iemesli LV
└── design/
    └── obsidian_flow.md       ← iOS design system: amber×teal on deep navy
```

## Kad lietot

| Fails | Kad nolasīt | Kas nolasa |
|---|---|---|
| `architecture/swiftui_vs_uikit.md` | F11 EXEC sākumā | F11 komanda |
| `appstore/review_guidelines_lv.md` | F12 EXEC sākumā | F12 komanda |
| `design/obsidian_flow.md` | F11 / dizaina lēmumi | Kad veido dark-themed productivity iOS app |

## iOS Projekta Flow

```
EXTRACT (ios_native_app)
→ IOS_CONFIG aktivizēts (platform, min_ios, backend, auth, push, features)
→ PHASE_PLAN: [F1, F2[iOS], F3, F3.5, F4[iOS], F10[iOS+], F11, F12]

F5 IZLAISTS — nav web faili iOS projektiem
F11 aizstāj web F4 SEO/deploy aspektus ar Xcode/Swift aspektiem
F12 = App Store submission pakete
/APPSTORE = pre-release checklist (palaist pirms katra release)
```
