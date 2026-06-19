# iOS Sound Playback — Uzticamie Šabloni

> Iegūts no FocusLock pomodoro app debug sesijas. Šie šabloni novērš ~3h debug.

---

## PROBLĒMA: Kādēļ `AudioServicesPlayAlertSound` nestrādā

`AudioServicesPlayAlertSound(1013)` uz iOS 16+ ir neuzticams:
- Nespēlē klusajā režīmā bez `AVAudioSession` iestatīšanas
- Sistēmas skaņu ID var mainīties starp iOS versijām
- `AudioToolbox` skaņu ID nav dokumentēti/garantēti

**NEIZMANTOT ražošanas koda skaņai.**

---

## RISINĀJUMS 1 — AVAudioEngine (priekšplāns, garantēts)

Spēlē sintezētu skaņu tieši, bez failiem, bez ID problēmām.

**Kritiskās kļūdas ko izvairīties:**
- ❌ `AVAudioFormat(standardFormatWithSampleRate: 44100, channels: 1)` → mono/stereo konflikts ar engine
- ❌ `Task {}` uz `@MainActor` klasē → bloķē UI threadu
- ✅ Izmanto `engine.mainMixerNode.outputFormat(forBus: 0)` — engine's pašu formātu
- ✅ `Task.detached` — darbojas ārpus MainActor

```swift
import AVFoundation

private func playCompletionSound(frequency: Double = 880.0, duration: Double = 0.6) {
    Task.detached {
        let engine = AVAudioEngine()
        let player = AVAudioPlayerNode()
        engine.attach(player)

        // OBLIGĀTI: engine's pašu formāts — novērš mono/stereo konfliktu
        let format = engine.mainMixerNode.outputFormat(forBus: 0)
        engine.connect(player, to: engine.mainMixerNode, format: format)

        let sampleRate = format.sampleRate
        let channels   = Int(format.channelCount)
        let frameCount = AVAudioFrameCount(sampleRate * duration)

        guard let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frameCount) else { return }
        buffer.frameLength = frameCount

        for ch in 0..<channels {
            guard let data = buffer.floatChannelData?[ch] else { continue }
            for i in 0..<Int(frameCount) {
                let t    = Double(i) / sampleRate
                let fade = min(1.0, (Double(frameCount) - Double(i)) / (sampleRate * 0.12))
                data[i]  = Float(sin(2 * .pi * frequency * t) * 0.55 * fade)
            }
        }

        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: .mixWithOthers)
        try? AVAudioSession.sharedInstance().setActive(true)
        try? engine.start()

        await withCheckedContinuation { (cont: CheckedContinuation<Void, Never>) in
            player.scheduleBuffer(buffer) { cont.resume() }
            player.play()
        }
        engine.stop()
    }
}
```

**Izsaukšana:**
```swift
playCompletionSound(frequency: 880.0, duration: 0.6)  // augsts — darba sesija
playCompletionSound(frequency: 660.0, duration: 0.5)  // zems — pārtraukums
```

**Priekšrocības:** Nav failu, nav ID, strādā klusajā režīmā (ar `.playback` sesiju), pilna kontrole.

---

## RISINĀJUMS 2 — UNUserNotificationCenterDelegate (fonā + priekšplānā)

Kad sesija beidzas fonā, notifikācija atskaņo skaņu. Bet priekšplānā iOS pēc noklusējuma KLUSINA notifikācijas. Fix:

```swift
// NotificationService.swift — jābūt NSObject
final class NotificationService: NSObject, UNUserNotificationCenterDelegate {

    override init() {
        super.init()
        UNUserNotificationCenter.current().delegate = self
    }

    // Ļauj skaņai atskaņoties kamēr app ir priekšplānā
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.sound, .banner])
    }
}
```

**Svarīgi:** `NotificationService` jāinicializē VIENREIZ app dzīves ciklā (DI konteiners, ne `@State`).

**Ierobežojums:** Notifikācija un sesijas beigas var atnākt ar 1-2 sek starpību. Kombinē ar Risinājumu 1.

---

## IETEICAMĀ KOMBINĀCIJA (timer apps)

```swift
private func sessionDidComplete() {
    // 1. Tieša skaņa (priekšplānā, uzticams)
    playCompletionSound()

    // 2. Haptic feedback
    UINotificationFeedbackGenerator().notificationOccurred(.success)

    // 3. Notifikācijas skaņa (fonā, via delegate)
    // — automātiski, ja scheduleSessionEnd() tika izsaukts
}
```

---

## RISINĀJUMS 3 — Silent Audio Loop (fona skaņa, IETEICAMĀKAIS)

Spēlē klusu audio loop kamēr timers darbojas. iOS tur app dzīvu fonā → `Task.sleep` turpina → `playCompletionSound()` izsaucas tieši no fona procesa.

**Priekšrocība:** Tas pats AVAudioEngine bīps priekšplānā UN fonā. Pat klusajā režīmā.

### 1. App startā (RootView.swift vai AppEnvironment)
```swift
import AVFoundation

// .task vai init — OBLIGĀTI pirms timer start
try? AVAudioSession.sharedInstance().setCategory(.playback, options: .mixWithOthers)
try? AVAudioSession.sharedInstance().setActive(true)
```

### 2. TimerViewModel — silent loop
```swift
private var silentEngine: AVAudioEngine?
private var silentPlayer: AVAudioPlayerNode?

private func startSilentLoop() {
    let engine = AVAudioEngine()
    let player = AVAudioPlayerNode()
    engine.attach(player)
    let format = engine.mainMixerNode.outputFormat(forBus: 0)
    engine.connect(player, to: engine.mainMixerNode, format: format)
    engine.mainMixerNode.outputVolume = 0.01  // gandrīz kluss

    let frameCount = AVAudioFrameCount(format.sampleRate)  // 1 sek buferis
    guard let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frameCount) else { return }
    buffer.frameLength = frameCount
    // Buffer tukšs = klusums

    try? engine.start()
    player.scheduleBuffer(buffer, at: nil, options: .loops)  // bezgalīga cilpa
    player.play()

    silentEngine = engine
    silentPlayer = player
}

private func stopSilentLoop() {
    silentPlayer?.stop()
    silentEngine?.stop()
    silentEngine = nil
    silentPlayer = nil
}
```

### 3. Timer kontrole
```swift
func start() {
    // ...
    startSilentLoop()  // ← app paliek dzīvs fonā
}

func pause() {
    stopSilentLoop()
    // ...
}

func endSession() {
    stopSilentLoop()
    // ...
}

private func playCompletionSound() {
    stopSilentLoop()  // ← apstādina loop pirms bīpa
    Task.detached { /* AVAudioEngine beep ... */ }
}
```

### Rezultāts
| Scenārijs | Skaņa |
|-----------|-------|
| App priekšplānā | AVAudioEngine bīps ✅ |
| App fonā (home screen, cits app) | AVAudioEngine bīps ✅ |
| Klusais režīms (fiziskais slēdzis) | AVAudioEngine bīps ✅ (`.playback` category) |
| App terminēts | Notifikācijas skaņa (fallback) |

**Atbilst Sports Timer implementācijai** — tas pats princips.

---

## Background Audio Mode (papildu)

Lai app dzīvotu fonā un spētu saņemt Darwin notifikācijas:

**Xcode:** Target → Signing & Capabilities → + Capability → Background Modes → ✓ Audio, AirPlay, and Picture in Picture

Aktivizē audio sesiju kad timers sākas:
```swift
func start() {
    try? AVAudioSession.sharedInstance().setCategory(.playback, options: .mixWithOthers)
    try? AVAudioSession.sharedInstance().setActive(true)
    // ... timer logic
}

func pause() {
    try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    // ... timer logic
}
```

**Efekts:** iOS neaptur app procesu → Darwin cross-process notifikācijas (widget→app) saņemamas.
