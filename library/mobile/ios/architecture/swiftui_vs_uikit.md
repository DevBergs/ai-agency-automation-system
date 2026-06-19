# SwiftUI vs UIKit — Lēmumu Matrica

## Ātrā atbilde

**SwiftUI** = noklusējums (iOS 16+, jaunam projektam, mazāka komanda)
**UIKit** = tikai specifiskos gadījumos (zemāks iOS target, sarežģīts custom UI)
**Mixed** = SwiftUI screens + UIKit custom components (kad tiešām vajadzīgs)

---

## Detalizēta matrica

| Situācija | SwiftUI | UIKit | Mixed |
|---|---|---|---|
| Min iOS 17+ | ✅ Prioritāte | — | — |
| Min iOS 16 | ✅ Labi | — | — |
| Min iOS 15 | ⚠️ Daļēji (nav NavigationStack) | ✅ Stable | ✅ |
| Min iOS 14 vai vecāks | — | ✅ Obligāts | — |
| Sarežģīts custom animation | ⚠️ Ierobežots | ✅ CALayer pilna kontrole | ✅ |
| Camera / AR / AVFoundation | ⚠️ UIViewRepresentable wrapper | ✅ Native | ✅ |
| MapKit (interactive) | ⚠️ iOS 17+ labs, vecāks — ne | ✅ MKMapView | ✅ |
| Vienkārši forms/lists | ✅ Deklaratīvs, ātrāk | — | — |
| Komplekss table view (custom cells) | ⚠️ Sarežģīts | ✅ UICollectionView | ✅ |
| Jauna komanda bez iOS exp. | ✅ Ātrāka mācīšanās | — | — |
| Legacy codebase paplašināšana | — | ✅ Konsekvence | ✅ |

---

## SwiftUI priekšrocības

- **Deklaratīvs syntax** — mazāk koda, vieglāk saprast
- **Live Preview** Xcode — nekavējoša vizuālā feedback
- **@State, @ObservableObject, @Environment** — tīrs state management
- **Cross-platform** — kods darbojas iPadOS, macOS (Catalyst), tvOS, watchOS
- **SwiftData integrācija** (iOS 17+) — bezmaz bez boilerplate

## UIKit priekšrocības

- **Pilna kontrole** — katrs pixel, katrs gesture, katrs lifecycle event
- **Stabils** — 15+ gadu API, nav breaking changes
- **Performance** — kritiskiem custom scroll/animation
- **Backwards compatibility** — iOS 13+ bez kompromisiem
- **Lielāka StackOverflow/resource bāze** — vieglāk atrast risinājumus

---

## Arhitektūras Patterns

### MVVM (ieteicams 80% projektu)
```
View (SwiftUI View / UIViewController)
  ↕ @Published properties
ViewModel (ObservableObject)
  ↕ async/await calls
Model + Services (APIService, AuthService)
```
**Kad:** Lielākā daļa projektu — forms, lists, dashboards, e-komercija.

### TCA — The Composable Architecture (Point-Free)
```
View → Action → Reducer → State → View
             ↕
           Effects (async side effects)
```
**Kad:** Sarežģīts state (vairāki ekrāni share state), augsta testability prasība, lielāka komanda.
**SPM:** `github.com/pointfreeco/swift-composable-architecture`

### Clean Architecture (enterprise)
```
Presentation Layer (Views + ViewModels)
     ↕ Use Cases (Application Layer)
Domain Layer (Entities + Repository Protocols)
     ↕ Implementations
Data Layer (API + DB + Cache)
```
**Kad:** Lieli projekti (10+ screens), vairāki devs, long-term maintenance.

---

## F11 Lēmuma Process

1. Pārbaudīt `IOS_CONFIG.min_ios_version`
   - ios16 vai ios17 → **SwiftUI**
   - ios14 vai ios15 → **UIKit vai Mixed**

2. Pārbaudīt features (`IOS_CONFIG.features`)
   - `camera` → Mixed (UIKit wrapper)
   - `widgets` → SwiftUI (WidgetKit = SwiftUI only)
   - `watch` → SwiftUI (watchOS preferred)

3. Pārbaudīt `F10.md` navigation complexity
   - Vienkārša TabBar → SwiftUI NavigationStack
   - Sarežģīts custom nav → UIKit vai Mixed

**Dokumentēt lēmumu F11.md sadaļā 1 ar konkrētu pamatojumu.**
