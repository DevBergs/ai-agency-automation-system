# iOS Design System: Obsidian Flow

**Stils:** Deep navy + amber glassmorphism, editorial serif typography
**Color System:** `library/design/color_systems/digital_sanctuary.md`
**Piemērots:** Productivity apps · Focus tools · Timer apps · Wellness · Habit trackers
**Source:** Focus Lock app (lv.devberg.pomodoro), 2025

---

## Pamatprincipi

1. **Editorial headers** — katram ekrānam overline caption (10pt bold, 2pt tracking) + serif title
2. **Glass cards** — `dsSurfaceLow` fons + `dsOutlineVariant 15%` border + ambients glow accent
3. **Amber = darbība** — viss interaktīvais ir amber; teal = tikai statusi/badges
4. **Gradients** — CTA pogas vienmēr linear gradient (`#FFB95F → #B47200`), nav flat fill
5. **Spacing rhythm** — `.top(60)` nav header, `.bottom(120)` tab bar clearance

---

## Ekrāna struktūra

```
ZStack {
    Color.dsBackground.ignoresSafeArea()

    ScrollView(showsIndicators: false) {
        VStack(alignment: .leading, spacing: 0) {

            // Editorial header
            header
                .padding(.horizontal, 20)
                .padding(.top, 60)    ← nav nav bar, title dzīvo šeit
                .padding(.bottom, 28)

            // Saturs...

            // Bottom clearance
            Spacer(minLength: 120)   ← floating tab bar
        }
    }
}
.navigationBarHidden(true)
```

---

## Editorial Header pattern

```swift
VStack(alignment: .leading, spacing: 6) {
    Text("EKRĀNA STATUSS")           // overline — visiem CAPS, 10pt, 2pt tracking
        .font(.system(size: 10, weight: .bold))
        .tracking(2)
        .foregroundStyle(Color.dsPrimary)   // vai dsSecondary breakam

    Text("Ekrāna Nosaukums")          // serif bold, 36pt
        .font(.system(size: 36, weight: .bold, design: .serif))
        .foregroundStyle(Color.dsOnBackground)
}
```

Overline krāsas pēc konteksta:
- `dsPrimary` (amber) = focus, aktivitāte, darbs
- `dsSecondary` (teal) = stats, progress, panākumi
- `dsOnSurfaceVariant.opacity(0.5)` = neitrāls (sadaļu virsraksti)

---

## Glass Card pattern

```swift
// Standarta karte
VStack { ... }
.padding(16)
.background(Color.dsSurfaceLow, in: RoundedRectangle(cornerRadius: 18))
.overlay(
    RoundedRectangle(cornerRadius: 18)
        .strokeBorder(Color.dsOutlineVariant.opacity(0.15), lineWidth: 1)
)

// Featured / Active karte (ar ambient glow)
ZStack(alignment: .topTrailing) {
    Circle()
        .fill(Color.dsPrimary.opacity(0.08))
        .frame(width: 160, height: 160)
        .blur(radius: 50)
        .offset(x: 60, y: -30)        ← glow top-right stūrī

    VStack { ... }.padding(20)
}
.background(
    RoundedRectangle(cornerRadius: 24)
        .fill(Color.dsSurfaceLow)
        .overlay(RoundedRectangle(cornerRadius: 24)
            .strokeBorder(Color.dsOutlineVariant.opacity(0.15), lineWidth: 1))
)
.clipped()
```

---

## Icon Container pattern

```swift
// Mazs (label rindā)
ZStack {
    RoundedRectangle(cornerRadius: 10)
        .fill(color.opacity(0.12))   ← color = dsPrimary / dsSecondary / cits
        .frame(width: 40, height: 40)
    Image(systemName: "...")
        .font(.system(size: 15))
        .foregroundStyle(color)
}

// Lielāks (featured sadaļā)
ZStack {
    RoundedRectangle(cornerRadius: 12)
        .fill(Color.dsPrimary.opacity(0.12))
        .frame(width: 44, height: 44)
    Image(systemName: "bolt.fill")
        .font(.system(size: 18))
        .foregroundStyle(Color.dsPrimary)
}
```

---

## CTA Button patterns

```swift
// Primary full-width (Start Focus, Upgrade)
Button { ... } label: {
    HStack(spacing: 10) {
        Image(systemName: "play.fill").font(.system(size: 16, weight: .bold))
        Text("Start Focus").font(.system(size: 17, weight: .bold)).tracking(0.5)
    }
    .foregroundStyle(Color.dsOnPrimary)
    .frame(maxWidth: .infinity).frame(height: 60)
    .background(
        LinearGradient(colors: [Color.dsPrimary, Color(hex: "B47200")],
                       startPoint: .leading, endPoint: .trailing)
    )
    .clipShape(RoundedRectangle(cornerRadius: 20))
    .shadow(color: Color.dsPrimary.opacity(0.25), radius: 16, y: 6)
}

// Secondary circle (End, Skip)
ZStack {
    Circle()
        .fill(Color.dsSurfaceLow)
        .overlay(Circle().strokeBorder(Color.dsOutlineVariant.opacity(0.2), lineWidth: 1))
        .frame(width: 56, height: 56)
    Image(systemName: "xmark").font(.system(size: 18, weight: .semibold))
        .foregroundStyle(Color.dsOnSurfaceVariant)
}

// Primary circle (Pause/Resume)
Circle()
    .fill(LinearGradient(colors: [Color.dsPrimary, Color(hex: "B47200")],
                         startPoint: .top, endPoint: .bottom))
    .frame(width: 80, height: 80)
    .shadow(color: Color.dsPrimary.opacity(0.3), radius: 16)
```

---

## Toggle pattern

```swift
Toggle("", isOn: $binding)
    .labelsHidden()
    .tint(Color.dsPrimary)   // vienmēr amber, ne system blue
```

---

## Floating Glass Tab Bar

```swift
// DSTabBar: .ultraThinMaterial + navy tint + amber active
.background(.ultraThinMaterial)
.background(Color(hex: "1B2339").opacity(0.7))
.clipShape(RoundedRectangle(cornerRadius: 28))
.overlay(RoundedRectangle(cornerRadius: 28)
    .strokeBorder(Color.dsOutlineVariant.opacity(0.15), lineWidth: 1))
.shadow(color: Color.dsOnBackground.opacity(0.05), radius: 20, y: 10)

// Active tab indicator
.background(
    selectedTab == index ? Color.dsPrimary.opacity(0.12) : Color.clear,
    in: RoundedRectangle(cornerRadius: 14)
)
.foregroundStyle(selectedTab == index ? Color.dsPrimary : Color.dsOnSurfaceVariant.opacity(0.5))

// Haptics
.sensoryFeedback(.selection, trigger: selectedTab)
```

Positioning:
```swift
DSTabBar(selectedTab: $selectedTab)
    .padding(.horizontal, 20)
    .padding(.bottom, 28)
// RootView ZStack .alignment(.bottom)
```

---

## Section Label pattern

```swift
// Satura sadaļu virsraksti (Settings, Stats utt.)
Text("SADAĻAS NOSAUKUMS")
    .font(.system(size: 10, weight: .bold))
    .tracking(2)
    .foregroundStyle(Color.dsOnSurfaceVariant.opacity(0.4))
    .padding(.horizontal, 20)
    .padding(.bottom, 12)
```

---

## Pulse / Ambient animation

```swift
// Ambient glow pulsing (timer running state)
@State private var pulse = false

Circle()
    .fill(Color.dsPrimary.opacity(0.06))
    .frame(width: 360, height: 360)
    .blur(radius: 60)
    .scaleEffect(pulse ? 1.08 : 0.95)
    .animation(.easeInOut(duration: 2.5).repeatForever(autoreverses: true), value: pulse)

// Text pulse (mode label)
Text("Focus")
    .scaleEffect(pulse ? 1.02 : 1.0)
    .animation(.easeInOut(duration: 2.5).repeatForever(autoreverses: true), value: pulse)
```

---

## Progress Ring

```swift
ZStack {
    // Track
    Circle().stroke(Color.dsSurfaceHighest.opacity(0.35), lineWidth: 14)

    // Progress
    Circle()
        .trim(from: 0, to: progress)
        .stroke(
            LinearGradient(colors: [Color.dsPrimary, Color(hex: "B47200")],
                           startPoint: .topLeading, endPoint: .bottomTrailing),
            style: StrokeStyle(lineWidth: 14, lineCap: .round)
        )
        .rotationEffect(.degrees(-90))
        .animation(.linear(duration: 1), value: progress)
        .shadow(color: Color.dsPrimary.opacity(0.2), radius: 8)
}
.aspectRatio(1, contentMode: .fit)
```

---

## Onboarding pattern

- 3 lapas, `TabView .page` stils
- Page dots: `Capsule()` — aktīvā = `width: 20, amber`; pārējās = `width: 6, dsSurfaceHighest`
- `.animation(.spring(response: 0.3), value: page)` uz dot platuma
- Katrai lapai `.onAppear { withAnimation(.easeOut(duration: 0.6)) { appeared = true } }`
- Ikonu/vizuāls: `scaleEffect(appeared ? 1 : 0.8) + opacity`
- Teksts: `offset(y: appeared ? 0 : 20) + opacity`
- Sarakstu elementi: staggered `.animation(.easeOut.delay(idx * 0.1), value: appeared)`

---

## Swipe Actions (rindas)

```swift
.swipeActions(edge: .trailing, allowsFullSwipe: true) {
    Button(role: .destructive) {
        UserDefaults.standard.removeObject(forKey: "key_\(item.id)")
        context.delete(item)
    } label: { Label("Delete", systemImage: "trash") }
}
```

---

## Forced Dark Mode

```swift
// RootView / MainTabView
.preferredColorScheme(.dark)

// Sheets
.preferredColorScheme(.dark)   // vai .presentationBackground(Color.dsSurfaceLow)
```
