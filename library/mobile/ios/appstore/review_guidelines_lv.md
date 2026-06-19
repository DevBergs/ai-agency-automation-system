# App Store Review Guidelines — Biežākie Noraidījumi (LV)

Top 15 noraidījumu iemesli + risinājumi. F12 izmanto šo kā checklist.

---

## 1. Guideline 4.0 — Dizains (Nepietiekama funkcionalitāte)

**Simptoms:** "Your app is not useful enough" vai "Your app is a simple web wrapper"
**Iemesls:** App dara par maz vai ir tikai WebView bez native funkcionalitātes
**Risinājums:** Pievienot native funkcijas (push notifications, offline mode, native UI). Ja galvenais saturs ir web — native wrapper nav pieņemams.

---

## 2. Guideline 2.1 — App Completeness (Crash vai Bugs)

**Simptoms:** "Your app crashed on launch" vai "Features don't work as described"
**Iemesls:** Bugs release buildā, nav testēts uz real device
**Risinājums:** Testēt uz fiziskai ierīcei (ne tikai simulātor). Firebase Crashlytics pirms submission. TestFlight beta tests vismaz nedēļu.

---

## 3. Guideline 5.1.1 — Data Collection and Storage (Privacy)

**Simptoms:** "Your app collects user data without proper disclosure"
**Iemesls:** Nav privacy manifest, nav NSPrivacyUsageDescription strings, vai apraksts neatbilst faktiskajai datu vākšanai
**Risinājums:**
- `PrivacyInfo.xcprivacy` — deklarēt visus "required reason" APIs
- `Info.plist` — NSPrivacyUsageDescription katrai permission
- App Privacy deklarācija App Store Connect — precīza

---

## 4. Guideline 4.8 — Sign in with Apple (OBLIGĀTS)

**Simptoms:** "You must implement Sign in with Apple"
**Iemesls:** App piedāvā login ar Google/Facebook/Twitter bet nav Apple Sign In
**Noteikums:** JA app piedāvā JEBKURU trešo pušu auth → Apple Sign In OBLIGĀTS
**Risinājums:** AuthenticationServices framework, ASAuthorizationAppleIDButton

---

## 5. Guideline 3.1.1 — In-App Purchase (Maksājumi)

**Simptoms:** "Your app must use in-app purchase for digital content"
**Iemesls:** Digital goods vai premium features ar ārējo payment gateway (Stripe, PayPal)
**Noteikums:** Digital goods/subscriptions = Apple IAP obligāts. Physical goods = Stripe OK.
**Risinājums:** StoreKit 2 (iOS 15+) vai StoreKit 1 (iOS 12+) integrācija

---

## 6. Guideline 2.3 — Accurate Metadata

**Simptoms:** "Your screenshots do not accurately represent your app"
**Iemesls:** Screenshots rāda funkcijas ko app neatbalsta, vai ir placeholder text
**Risinājums:** Screenshots no reāla app (ne mockups ar neeksistējošu UI). Ja UI mainās — atjaunināt screenshots.

---

## 7. Guideline 1.4 — Physical Harm (App functions correctly)

**Simptoms:** Specifisks health/fitness apps
**Iemesls:** Neprecīzi veselības dati vai nav atbilstoši disclaimeri
**Risinājums:** "Not a medical device" disclaimer. Precīzi sensors data.

---

## 8. Guideline 2.3.3 — Accurate Metadata (Spam keywords)

**Simptoms:** "Your keywords include competitor names"
**Iemesls:** Keywords laukā ir Apple, Google, Microsoft vai citu zīmolu nosaukumi
**Risinājums:** Noņemt visus brand names no keywords lauka. Izmantot tikai generic descriptive terms.

---

## 9. Guideline 5.1.2 — Data Use and Sharing (Permission Strings)

**Simptoms:** "Missing purpose strings" vai "Your app uses [API] without reason"
**Iemesls:** Nav Info.plist NSPrivacyUsageDescription attiecīgajai permission
**Risinājums:** Katrai permission (kamera, mikrofons, lokācija, kontakti) — skaidrs iemesls lietotājam (ne "required for app functionality")

---

## 10. Guideline 4.2.3 — Minimum Functionality (Duplicate Apps)

**Simptoms:** "This app is a duplicate of another app"
**Iemesls:** App ir identiski līdzīgs citam App Store app
**Risinājums:** Diferenciācija — funkcionalitāte, dizains, vai niche target audience

---

## 11. Guideline 3.2.1 — Other Business Model Issues (Subscriptions)

**Simptoms:** "Your app's subscription terms are not clear"
**Iemesls:** Nav redzams ko subscription ietver, nav cancellation info
**Risinājums:** Pirms purchase — skaidrs apraksts. App Store rāda auto-renew info automātiski, bet app UX arī jābūt skaidram.

---

## 12. Guideline 2.3.7 — Accurate Metadata (Age Rating)

**Simptoms:** "Your app's age rating is incorrect"
**Iemesls:** Nepareizi aizpildīts questionnaire — piem., app ir gambling elements bet deklarēts kā "None"
**Risinājums:** Godīgi atbildēt questionnaire. Ja nešaubīgi — izvēlēties augstāku rating.

---

## 13. Guideline 1.1.6 — Objectionable Content

**Simptoms:** "Contains defamatory content"
**Iemesls:** User-generated content bez moderācijas mehānisma
**Risinājums:** Report/block funkcija. Content guidelines. Moderācija workflow.

---

## 14. Demo Account Nav Pievienots

**Simptoms:** "We were unable to review your app as it requires a login but you did not provide a demo account"
**Iemesls:** Nav demo credentials Review Notes laukā App Store Connect
**Risinājums:** App Store Connect → Version Information → Review Notes → ievadīt: User: demo@company.com / Pass: DemoPass123

---

## 15. Guideline 5.1.5 — Location Data

**Simptoms:** "Your app requests location access but it's not necessary for the app to function"
**Iemesls:** "Always On" lokācija kad pietiek ar "When In Use", vai lokācija nav nepieciešama vispār
**Risinājums:** Minimālās permissions. "When In Use" pirms "Always". Skaidrs iemesls.

---

## Submission Process (hronologisks)

1. **Xcode** → Product → Archive → Validate App → Distribute App → App Store Connect
2. **App Store Connect** → My Apps → [App] → + Version → aizpildīt metadata
3. **TestFlight** → iesniegt uz Internal testing vispirms
4. **Submit for Review** → pievienot Review Notes (demo account, test instructions)
5. **Review laiks:** 24-48h parasti, jauns app var būt 5-7 dienas
6. **Ja noraidīts:** Resolution Center → atbildēt ar konkrētu fix aprakstu
