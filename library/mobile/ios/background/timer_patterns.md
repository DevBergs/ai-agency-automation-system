# iOS Background Timer Šabloni

> Iegūts no FocusLock pomodoro app. `Task.sleep` fonā apstājas — šeit risinājumi.

---

## PROBLĒMA: `Task.sleep` apstājas fonā

```swift
// ❌ KĻŪDA: iOS aptur šo Task ~30 sek pēc app iziešanas no priekšplāna
timerTask = Task {
    while timeRemaining > 0 {
        try? await Task.sleep(nanoseconds: 1_000_000_000)
        timeRemaining -= 1
    }
}
```

iOS suspend background apps. `Task.sleep` tiek "iesaldēts". Timers apstājas.

---

## RISINĀJUMS: timerEndDate šablons

Saglabā BEIGU DATUMU, nevis seko sekundēm. Aprēķina atlikušo laiku no datuma.

### ViewModel izmaiņas

```swift
// Privāts — beigu datums
private var timerEndDate: Date?

func start() {
    // 1. Uzstāda beigu datumu
    timerEndDate = Date().addingTimeInterval(TimeInterval(timeRemaining))
    timerState = .running

    // 2. Ieplāno notifikāciju (darbojas fonā bez app)
    notificationService.scheduleSessionEnd(in: timeRemaining, ...)

    // 3. UI countdown (apstāsies fonā — bet tas ir OK)
    startCountdown()
}

private func startCountdown() {
    timerTask?.cancel()
    timerTask = Task {
        while timeRemaining > 0 && !Task.isCancelled {
            try? await Task.sleep(nanoseconds: 1_000_000_000)
            guard !Task.isCancelled else { return }
            timeRemaining -= 1
        }
        if !Task.isCancelled { sessionDidComplete() }
    }
}

// Izsauc no init()
private func observeForeground() {
    NotificationCenter.default.addObserver(
        forName: UIApplication.willEnterForegroundNotification,
        object: nil, queue: .main
    ) { [weak self] _ in
        guard let self else { return }

        // Apstrādā pending widget action (ja app bija suspended)
        self.handleWidgetAction()

        // Pārrēķina no timerEndDate
        guard self.timerState == .running, let endDate = self.timerEndDate else { return }
        let remaining = max(0, Int(endDate.timeIntervalSinceNow))
        if remaining == 0 {
            self.timerTask?.cancel()
            self.sessionDidComplete()
        } else {
            self.timeRemaining = remaining
            self.timerTask?.cancel()
            self.startCountdown()
        }
    }
}
```

### Rezultāts

| Scenārijs | Darbība |
|-----------|---------|
| App priekšplānā visu laiku | `Task.sleep` skaita normāli |
| App iet fonā, atgriežas | `observeForeground` pārrēķina no `timerEndDate` |
| App fonā, sesija beidzas | Notifikācija informē lietotāju |
| App atgriežas pēc sesijas beigām | `remaining == 0` → `sessionDidComplete()` |

---

## Live Activity + timerEndDate

`Text(date, style: .timer)` iOS rāda countdown NEATKARĪGI no app. Darbojas Lock Screen bez app updates.

### ContentState

```swift
public struct ContentState: Codable, Hashable {
    var timeRemaining: Int
    var totalDuration: Int
    var sessionType: String
    var isRunning: Bool
    var sessionCount: Int
    var profileName: String?
    var timerEndDate: Date?   // ← OBLIGĀTI pievienot
}
```

### Live Activity view

```swift
Group {
    if let endDate = state.timerEndDate, state.isRunning {
        Text(endDate, style: .timer)  // iOS native countdown — darbojas bez app
    } else {
        Text(state.timeString)         // Fallback (pauzēts, pabeigts)
    }
}
.font(.system(size: 32, weight: .bold, design: .serif))
.monospacedDigit()
.contentTransition(.numericText())
```

### ViewModel liveActivityState()

```swift
private func liveActivityState() -> FocusLockAttributes.ContentState {
    .init(
        timeRemaining: timeRemaining,
        totalDuration: totalDuration,
        sessionType: sessionType.rawValue,
        isRunning: timerState == .running,
        sessionCount: sessionCount,
        profileName: activeProfileName,
        timerEndDate: timerState == .running ? timerEndDate : nil  // nil kad pauzēts/pabeigts!
    )
}
```

**Kļūda:** Ja `timerEndDate` ir pagātnē un `isRunning = true`, `Text(date, style: .timer)` SKAITA UZ AUGŠU.
**Fix:** Pārsūti `timerEndDate: nil` kad `timerState != .running`.

---

## Kad sesija beidzas: Live Activity stratēģija

```swift
private func sessionDidComplete() {
    timerState = .completed
    // ...
    endLiveActivity()  // ✅ DZĒST Live Activity — nevis atjaunot
    // Ja atjaunina (.updateLiveActivity), timerEndDate ir pagātnē → timer skaitās uz augšu
}
```

Live Activity ir paredzēta AKTĪVAM timerim. Kad sesija beidzas → dzēst. Jaunā sesijā → jauna Live Activity.

---

## Background State Restore (app restarts)

```swift
func saveBackgroundState() {
    if timerState == .running, let endDate = timerEndDate {
        shared.set(endDate, forKey: "timerEndDate")
        shared.set(true, forKey: "timerWasRunning")
    } else {
        shared.removeObject(forKey: "timerEndDate")
        shared.set(false, forKey: "timerWasRunning")
    }
}

private func restoreStateIfNeeded() {
    guard let endDate = shared.object(forKey: "timerEndDate") as? Date,
          shared.bool(forKey: "timerWasRunning") else { return }
    let remaining = Int(endDate.timeIntervalSinceNow)
    if remaining > 0 {
        timeRemaining = remaining
        timerState = .idle  // lietotājs manuāli resume
    } else {
        sessionDidComplete()
    }
}
```

Izsauc `saveBackgroundState()` no SceneDelegate/AppDelegate `sceneDidEnterBackground`.
