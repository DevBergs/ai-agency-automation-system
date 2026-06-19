# iOS Live Activity + Widget — Iestatīšanas ceļvedis

> Iegūts no FocusLock pomodoro app. Katrs punkts = reāla kļūda kas tika labota.

---

## Nepieciešamās kapacitātes

### Galvenā app (Main Target)
- Signing & Capabilities → + Capability → **Push Notifications**
- Signing & Capabilities → + Capability → **App Groups** → `group.[bundle.id]`
- Signing & Capabilities → + Capability → **Background Modes** → ✓ Audio (lai Darwin notif. darbojas)

### Widget Extension
- Signing & Capabilities → + Capability → **App Groups** → `group.[bundle.id]` (tas pats!)

### Info.plist (GENERATE_INFOPLIST_FILE = YES gadījumā)

Live Activity neparādīsies ja nav šis iestatījums. **Xcode UI Info tab NESAGLABĀ** šo iestatījumu ar `GENERATE_INFOPLIST_FILE = YES`. Jāpievieno tieši Build Settings:

```
Target → Build Settings → All → Meklē: INFOPLIST_KEY_NSSupportsLiveActivities
Vērtība: YES
```

Vai manuāli `project.pbxproj`:
```
INFOPLIST_KEY_NSSupportsLiveActivities = YES;
```

---

## FocusLockAttributes — OBLIGĀTI identisks abos targetošos

`FocusLockAttributes` struct **jādefinē divos failos** — galvenajā app un widget extension. Tie ir DAŽĀDI Xcode targeti ar savu kompilāciju.

```swift
// Gan PomodoroBlockerApp.swift, gan AppIntent.swift (widget) — identiski!
struct FocusLockAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var timeRemaining: Int
        var totalDuration: Int
        var sessionType: String
        var isRunning: Bool
        var sessionCount: Int
        var profileName: String?
        var timerEndDate: Date?    // Ja pievieno šeit — jāpievieno ABOS

        var progress: Double { ... }
        var timeString: String { ... }
        var sessionLabel: String { ... }
    }
    var startedAt: Date
}
```

**Kļūda:** Definē tikai vienā targetā → `Activity<FocusLockAttributes>` kompilācijas kļūda otrā targetā.

---

## Widget Cross-Process Komunikācija (Darwin Notifications)

Widget intent → galvenā app komunikācija:

### Widget Extension (AppIntent.swift)

```swift
private let appGroup = "group.lv.devberg.pomodoro"
private let darwinCenter = CFNotificationCenterGetDarwinNotifyCenter()

struct PauseResumeIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Pauze / Turpināt"

    func perform() async throws -> some IntentResult {
        let defaults = UserDefaults(suiteName: appGroup)!
        // KĻŪDA: nelasīt iepriekšējo widgetAction vērtību lai toggle!
        // PAREIZI: lasīt faktisko timer stāvokli
        let isRunning = defaults.bool(forKey: "timerIsRunning")
        let action = isRunning ? "pause" : "resume"
        defaults.set(action, forKey: "widgetAction")
        defaults.set(Date(), forKey: "widgetActionDate")

        CFNotificationCenterPostNotification(
            darwinCenter,
            CFNotificationName("com.app.timerAction" as CFString),
            nil, nil, true
        )
        return .result()
    }
}
```

### Galvenā App (TimerViewModel.swift)

```swift
private func observeWidgetActions() {
    CFNotificationCenterAddObserver(
        CFNotificationCenterGetDarwinNotifyCenter(),
        Unmanaged.passRetained(self).toOpaque(),
        { _, observer, _, _, _ in
            guard let ptr = observer else { return }
            let vm = Unmanaged<TimerViewModel>.fromOpaque(ptr).takeUnretainedValue()
            Task { @MainActor in vm.handleWidgetAction() }
        },
        "com.app.timerAction" as CFString,
        nil,
        .deliverImmediately
    )
}

// Izsauc ARĪ no observeForeground — ja app bija suspended kad poga tika spiesta
private func handleWidgetAction() {
    let action = shared.string(forKey: "widgetAction") ?? ""
    shared.removeObject(forKey: "widgetAction")
    switch action {
    case "pause":  if timerState == .running { pause() }
    case "resume": if timerState == .paused  { resume() }
    case "end":    endSession(interrupted: true)
    default: break
    }
}
```

**Kļūda:** Darwin notifikācijas netiek saņemtas ja app ir suspended (iOS aptur procesu ~30 sek fonā).
**Fix:** Izsaukt `handleWidgetAction()` arī `observeForeground()` callbackā.

---

## Widget Interaktīvās Pogas — KRITISKAIS NOTEIKUMS

`Button(intent:)` widgetos darbojas tikai **iOS 17+**.

### ❌ NEPAREIZI — openAppWhenRun = true (NEIZMANTOT!)

```swift
struct StartFocusIntent: AppIntent {
    static var openAppWhenRun: Bool = true  // ← KĻŪDA
    // iOS izpilda perform() GALVENAJĀ APP PROCESĀ
    // Bet intent ir definēts tikai WIDGET EXTENSION targetā
    // → perform() nekad netiek izsaukts → poga nereaģē
}
```

**Kāpēc tas nestrādā:** `openAppWhenRun = true` liek iOS meklēt un izpildīt intentu galvenās app procesā. Bet ja intent ir definēts tikai widget extension targetā (nevis main app targetā), iOS to neatrod → `perform()` nekad netiek izsaukts → UserDefaults netiek rakstīts → app nesaņem signālu.

### ✅ PAREIZI — openAppWhenRun = false (noklusējums)

```swift
struct StartFocusIntent: AppIntent {
    static var title: LocalizedStringResource = "Sākt sesiju"
    // openAppWhenRun = false (noklusējums) — NERAKSTĪT šo rindu
    // perform() izpildās widget extension procesā (kur intent ir definēts)

    func perform() async throws -> some IntentResult {
        UserDefaults(suiteName: appGroup)?.set("start", forKey: "widgetAction")
        UserDefaults(suiteName: appGroup)?.set(Date(), forKey: "widgetActionDate")
        CFNotificationCenterPostNotification(
            darwinCenter,
            CFNotificationName("com.app.timerAction" as CFString),
            nil, nil, true
        )
        return .result()
    }
}
```

App NETIEK atvērta automātiski — taimeris sākas fonā, widget atjaunojas. Ja nepieciešams atvērt app, izmanto URL scheme (`widgetURL` vai `Link`).

### Galvenā app — Polling Watcher (OBLIGĀTS)

Darwin notifikācijas nav uzticamas (iOS var tās nezaudēt). **Polling watcher** ir garantētais risinājums:

```swift
// TimerViewModel.swift
private var actionWatcherTask: Task<Void, Never>?

// Izsaukt no init()
private func startActionWatcher() {
    actionWatcherTask = Task { @MainActor [weak self] in
        while !Task.isCancelled {
            try? await Task.sleep(nanoseconds: 500_000_000) // 0.5s
            guard let self, !Task.isCancelled else { return }
            let action = self.shared.string(forKey: "widgetAction") ?? ""
            guard !action.isEmpty else { continue }
            self.handleWidgetAction()
        }
    }
}

private func handleWidgetAction() {
    let action = shared.string(forKey: "widgetAction") ?? ""
    shared.removeObject(forKey: "widgetAction")
    switch action {
    case "pause":  if timerState == .running { pause() }
    case "resume": if timerState == .paused  { resume() }
    case "end":    endSession(interrupted: true)
    case "start":
        if timerState == .completed { transitionToNext() }
        if timerState == .idle { start() }
    default: break
    }
}
```

**Kāpēc polling strādā:** Ik 0.5s pārbauda UserDefaults — darbojas neatkarīgi no Darwin delivery, app lifecycle, vai cold/warm launch.

### Kopsavilkums — Widget Poga → App Komunikācija

| Metode | Uzticamība | Kad izmantot |
|--------|-----------|--------------|
| Darwin notification vien | ❌ Nav uzticams | Nekad |
| `openAppWhenRun = true` | ❌ Intent netiek atrasts | Nekad (ja intent tikai widget target) |
| Polling watcher (0.5s) | ✅ Garantēts | VIENMĒR — galvenā metode |
| Darwin + polling | ✅ Ātrāks | Ieteicams (Darwin kā backup) |

---

## Widget Timeline Atjaunošana

```swift
// TimerViewModel.swift — izsaukt pēc katra stāvokļa maiņas
private func syncToWidget() {
    shared.set(timeRemaining,          forKey: "currentTimerSeconds")
    shared.set(totalDuration,          forKey: "totalDuration")
    shared.set(timerState == .running, forKey: "timerIsRunning")  // ← widget pogām!
    shared.set(sessionType.rawValue,   forKey: "sessionType")
    shared.set(totalSessionsToday,     forKey: "sessionsToday")
    WidgetCenter.shared.reloadAllTimelines()
}
```

`timerIsRunning` shared UserDefaults lauks ir kritisks — `PauseResumeIntent` to lasa lai noteiktu pareizo action.

---

## Bieži sastopamās kļūdas (Checklist)

| Simptoms | Cēlonis | Risinājums |
|----------|---------|------------|
| `[LiveActivity] Kļūda: unsupportedTarget` | Nav `NSSupportsLiveActivities` | Pievieno Build Settings |
| Live Activity nerāda laiku | `timerEndDate: nil` tiek padots | Pārbaud `liveActivityState()` |
| Laiks skaitās uz augšu pēc sesijas | `timerEndDate` pagātnē + `isRunning: true` | `endLiveActivity()` nevis `updateLiveActivity()` |
| Widget poga nereaģē | `openAppWhenRun = true` → intent netiek atrasts main app | Noņem `openAppWhenRun` (noklusējums = false) + polling watcher |
| Widget poga nereaģē | App suspended → Darwin notif. zaudētas | Polling watcher + `handleWidgetAction()` priekšplānā |
| App Groups nestrādā simulatorā | Zināma Apple ierobežojuma | Testē uz reāla iPhone |
| Widget rāda nepareizus datus | `timerIsRunning` nav sinhronizēts | Pārbaud `syncToWidget()` |
| `CODE_SIGN_ENTITLEMENTS` kļūda | `\n` ceļa beigās | Noņem no pbxproj |

---

## Xcode 16: PBXFileSystemSynchronizedRootGroup

Xcode 16 automātiski iekļauj VISUS failus mapē targetā. Ja widget extension targetam ir pievienota galvenā app mape → kompilācijas kļūdas.

**Fix:** `project.pbxproj` → widget extension `fileSystemSynchronizedGroups` → noņem galvenās app mapi, atstāj tikai widget mapi.

`PBXFileSystemSynchronizedBuildFileExceptionSet` — izmanto lai IZSLĒGTU specifiskus failus no targa kompilācijas.
