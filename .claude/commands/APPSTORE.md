/APPSTORE — App Store Release Checklist

IF blueprint nav nolasīts → Glob ~/Documents/Web/*/blueprint.json, nolasi
NOLASI (ja eksistē): ~/Documents/Web/[slug]/F11.md, F12.md, F1.md

Ģenerē pilnu pre-submission checklist KATRAM App Store release:

━━━ APP STORE RELEASE CHECKLIST ━━━━━━
Projekts: [slug] · Versija: [jautā vai no blueprint]

## PRE-SUBMISSION — XCODE
□ Archive build ir Release scheme (nav Debug)
□ Version (CFBundleShortVersionString) atjaunināts
□ Build number (CFBundleVersion) unikāls un augstāks par iepriekšējo
□ Nav force unwrap (!) production kodā
□ Nav hardcoded API keys vai credentials
□ PrivacyInfo.xcprivacy aizpildīts (NSPrivacyAccessedAPITypes)
□ App icons: 1024×1024 App Store icon + asset catalog pilns
□ Launch screen nav statisks UILaunchImage (deprecated iOS 15)
□ Supported orientations korektīvs
□ Minimum deployment target korektīvs (pēc IOS_CONFIG.min_ios_version)
□ Bitcode/dSYM konfigurācija crash reporting vajadzībām

## APP STORE CONNECT — METADATA
□ App name (max 30z) — atbilst F12 plānam
□ Subtitle (max 30z) — atbilst F12 plānam
□ Keywords (max 100z) — atjaunināti, bez zīmoliem
□ Promotional text (max 170z) — aktuāls
□ Description — pirmās 3 rindkopas = galvenā vērtība
□ Support URL un Marketing URL aizpildīti un strādā
□ Copyright gads aktuāls

## SCREENSHOTS
□ 6.7" (iPhone 16 Pro Max) — OBLIGĀTS, min 1, max 10
□ 6.5" (iPhone 14 Plus) — ieteicams
□ 5.5" (iPhone 8 Plus) — vecākas ierīces
□ iPad 12.9" — ja iPad atbalstīts
□ Screenshots nav ar placeholder saturu
□ Teksta captions lasāmi abās valodās (LV + EN ja lokalizēts)

## REVIEW GUIDELINES — BIEŽĀKIE NORAIDĪJUMU IEMESLI
□ Apple Sign In implementēts (ja izmanto Google/Facebook/u.c. auth)
□ Nav "coming soon" sadaļas vai disabled pogas
□ Visi ekrāni funkcionē — nav test/debug UI redzams
□ In-App Purchase caur Apple sistēmu (ne ārēji maksājumi digital goods)
□ Nav maldinošs apraksts vai neprecīzi screenshots
□ Demo kredenciāļi ievadīti Review Notes (ja nepieciešams login)
□ Minimālā funkcionalitāte: app nav tikai web wrapper vai tukša čaula

## PRIVACY & COMPLIANCE
□ Privacy Policy URL ievadīts App Store Connect
□ Data collection deklarācija ("App Privacy") precīza
□ ATT prompt (AppTrackingTransparency) ja izmanto tracking
□ Export compliance: HTTPS = standard encryption (nav jādeklarē)
□ Age rating questionnaire atbilžu loģika pārbaudīta

## POST-SUBMISSION PLĀNS
□ Phased rollout ieslēgts (7 dienas, sāk ar 1%)
□ Firebase Crashlytics vai Xcode Organizer monitoring aktīvs
□ App Store Connect notifications ieslēgtas
□ Rollout apturēšanas kritēriji zināmi (crash rate > 1%)
□ Review laiks: parasti 24-48h (var būt līdz 7 dienām jaunam app)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SAGLABĀ: Write ~/Documents/Web/[slug]/appstore-checklist.md
PAZIŅO: ✅ App Store checklist ģenerēts → ~/Documents/Web/[slug]/appstore-checklist.md
