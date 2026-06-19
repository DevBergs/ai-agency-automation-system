# E-Commerce Operāciju Rokasgrāmata

**IEKŠĒJS FAILS — neklientam nerādīt.** Klienta valodā skatīt `CLIENT_BRIEF.md`.

Šis fails atbild: kā tiek uzturēti API, kas ir atbildīgs par ko, un kā organizēt biznesu — gan kad pats uzturi klientiem, gan kad nododiet visu klientam.

---

## 1. Ko nozīmē "API uzturēšana"

Ir divi dažādi jautājumi ko cilvēki sajauc:

```
A) API ATSLĒGAS (keys)          — tās mainās RETI, tikai ja tiek rotētas
B) API UZVEDĪBA (breaking changes) — tās mainās pēc provaidera paziņojuma
```

### A) API atslēgas
Stripe un Montonio **neizdod jaunas atslēgas automātiski**. Tās ir derīgas līdz:
- Tu pats tās rotē (ieteicams ik gadu drošības dēļ)
- Klients izdzēš kontu vai atsauc atslēgu
- Provaidera drošības incidents (paziņo pa e-pastu)

**Tev kā uzturētājam** jādara: Nekā. Atslēgas pašas nemainās.

### B) API versiju izmaiņas
Stripe/Montonio retāk, bet maina API — paziņo e-pastā ≥ 6 mēnešus iepriekš.

```
Stripe paziņo: "API versija 2023-08-16 tiks deprecated 2025-01-01"
  → Tev jāpārbauda: vai mana integrācija izmanto novecojušas metodes?
  → Tev jādara: atjaunot kodu 1-2 × gadā (nav ikdienas darbs)
```

**Montonio** ir mazāks provaidera → paziņo retāk, bet izmaiņas ir.

### Kas patiešām prasa uzmanību regulāri:

| Ko uzraudzīt | Cik bieži | Kā |
|--------------|-----------|-----|
| Webhook endpoint darbojas | Automātiski | Uptime monitor (Uptime Robot, bezmaksas) |
| SSL sertifikāts | 1× gadā vai auto | Let's Encrypt auto-renew |
| Provaidera e-pasts (deprecation) | Kad atnāk | E-pasta brīdinājums |
| Checkout flow strādā | 1× mēnesī | Manuāls test ar €0.01 |
| Server + Node.js/PHP versija | 1× gadā | Hosting panelī |

---

## 2. Divi biznesa modeļi

### MODELIS A — Tu uzturi (Aģentūras modelis)

```
Tu = tehniskais atbildīgais
Klients = maksā mēneša retainer, nesatraucas par tehnoloģijām
```

**Kā tas strādā:**
- Klients reģistrē SAVU Stripe kontu (nauda iet tieši klientam, ne caur tevi)
- Klients reģistrē SAVU Montonio kontu
- Klients reģistrē SAVU AWS/DO Spaces kontu
- **TU** glabā viņu API atslēgas savā infrastruktūrā (vai viņa serverī ko tu pārvalda)
- **TU** esi atbildīgs par koda atjauninājumiem, servera uzturēšanu

**Tavs ieņēmumu modelis:**
```
Uzstādīšana:    €800–2000 (vienreizējs)
Retainer:       €80–200/mēnesī (hosting + uzturēšana + support)
```

**Priekšrocības:**
- Atkārtoti ieņēmumi
- Tu kontrolē kvalitāti
- Klients nesajūk ar tehnoloģijām

**Riski:**
- Tu esi atbildīgs ja kaut kas nestrādā (SLA)
- Klientu API atslēgas ir pie tevis → atbildība par drošību

---

### MODELIS B — Pilna nodošana (Handoff modelis)

```
Tu = izstrādātājs
Klients = saņem pilnu sistēmu, pats pārvalda visu
```

**Kā tas strādā:**
- Klients reģistrē visus savus kontus (Stripe, Montonio, S3)
- Tu izstrādā sistēmu un nodod klientam ar `.env` failu un dokumentāciju
- Pēc nodošanas — klients pats vai viņa IT cilvēks uztur
- Tu piedāvā apmaksātus support pakalpojumus pēc vajadzības

**Tavs ieņēmumu modelis:**
```
Izstrāde:       €1500–4000 (vienreizējs)
Onboarding:     €200 (kontu setup + dokumentācija)
Ad-hoc support: €60–100/h (klients piezvana kad vajag)
```

**Priekšrocības:**
- Nav pastāvīgas atbildības
- Tīrs izejpunkts
- Klients pilnībā īpašnieks

**Riski:**
- Nav atkārtotu ieņēmumu
- Klients var sajukt un zvanīt bieži

---

### MODELIS C — Hibrīds (Ieteicams jaunam biznesam)

```
Klients ir ĪPAŠNIEKS (konti, domēns, nauda)
Tu esi PĀRVALDNIEKS (tehniskā uzturēšana pēc retainer)
```

**Kāpēc tas ir labākais:**
- Klients nevar apgalvot ka tu "tur ķīlā" viņa biznesu
- Tu nekad netiec sajaukts ar klienta naudas plūsmu
- Retainer ir pamatots (tu patiešām kaut ko dari)
- Ja klients vēlas iziet — viņam ir visi piekļuves dati

**Dokumentācija klientam pie nodošanas:**
```
📁 [klients-nosaukums]-credentials/
  ├── README.md          ← kā pieslēgties, ko nozīmē katrs pakalpojums
  ├── stripe.md          ← Stripe dashboard saite, kam zvana ja problēma
  ├── montonio.md        ← Montonio partneru portāls, kontakts
  ├── hosting.md         ← servera pieslēgšanās, domēna pārvaldnieks
  └── s3.md              ← AWS/DO konts, bucket nosaukumi
```

---

## 3. Centralizēta konfigurācijas pārvaldība (Tavam biznesam)

Ja tu pārvalda vairākus klientus, vajag sistēmu kur "vienā vietā" redzi visu.

### Variants A: `.env` faili uz katra klienta servera

```
Katram klientam savs serveris (VPS vai shared hosting):
  /var/www/client-a/.env   → CLIENT_A Stripe key, Montonio key
  /var/www/client-b/.env   → CLIENT_B Stripe key, Montonio key

Ieguvums: pilnīga izolācija
Trūkums: jāpiesakās uz katra servera atsevišķi
```

### Variants B: Tavs centrālais config serveris

```
Tava admin platforma → glabā klientu konfigurācijas
  Klients A: { stripe_key: "sk_live_...", montonio_key: "...", webhook_url: "..." }
  Klients B: { stripe_key: "sk_live_...", montonio_key: "...", webhook_url: "..." }

Tavs kods pie startup: fetch('/admin/config/client-a') → ielādē `.env`
Ieguvums: viena vieta atjaunināšanai
Trūkums: ja tavs config serveris krīt — visi klienti cieš
```

### Variants C (Ieteicams): Katram klientam savs serveris + tu izmanto SSH/deploy tool

```
Tu izmanto Ploi.io, Forge.io vai Deployer:
  → No sava datora: update CLIENT_A env var "STRIPE_KEY" = "sk_live_new..."
  → Tool automātiski atjauno .env uz klienta servera un restart app

Ieguvums: centralizēta pārvaldība, izolēta infrastruktūra
Cena: Ploi.io €8/mēnesī, Forge €19/mēnesī
```

---

## 4. Webhook URL uzturēšana

Webhooks ir **kritiski** — tie ir URL uz kuriem Stripe/Montonio sūta "maksājums veiksmīgs".

```
Klients A:  https://client-a.com/webhook/stripe
Klients B:  https://client-b.com/webhook/montonio

Ja šis URL pārstāj atbildēt → pasūtījumi netiek apstiprināti → klients zaudē naudu
```

### Automātiska uzraudzība (bezmaksas):

```
Uptime Robot (uptimerobot.com):
  - Bezmaksas: 50 monitoru, 5 min intervāls
  - Uzrauga: vai webhook URL atbild ar 200
  - Brīdina: e-pasts vai SMS ja nedarbojas

Betterstack (betterstack.com):
  - Brīvais plāns: 10 monitoru
  - Labāka UI, detaļotāki incidenta ziņojumi
```

```js
// Webhook health check endpoint — pievieno visiem klientiem
app.get('/webhook/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION || '1.0',
  });
});
// Uptime Robot uzrauga: GET https://client.com/webhook/health → sagaida 200
```

---

## 5. Kā API atslēgas nonāk pie klienta

### Onboarding process (klients saņem savus kontus):

```
SOLIS 1 — Montonio (15 min)
  → Klients iet uz partner.montonio.com → Reģistrējas
  → Tu palīdz aizpildīt: uzņēmuma info, IBAN, webhook URL
  → Montonio verificē kontu (1-3 dienas)
  → Klients saņem ACCESS_KEY + SECRET_KEY → nodod tev

SOLIS 2 — Stripe (10 min)
  → Klients iet uz stripe.com → Reģistrējas ar uzņēmuma datiem
  → Tu iestatī: webhook endpoint, maksājumu metodes (Apple Pay, kartes)
  → Klients saņem sk_live_... + pk_live_... + webhook signing secret

SOLIS 3 — AWS/DO Spaces (20 min, ja vajadzīgs)
  → Klients reģistrē AWS kontu (vai tu izveido DO Spaces uz sava konta)
  → Tu izveido: private bucket, public bucket, IAM lietotājs ar minimālām tiesībām
  → Klients saņem: ACCESS_KEY_ID + SECRET_ACCESS_KEY + bucket nosaukumus

SOLIS 4 — Tu ieliek .env failā uz servera
  → STRIPE_SECRET_KEY=sk_live_...
  → MONTONIO_ACCESS_KEY=...
  → S3_ACCESS_KEY=...
```

---

## 6. Kad kaut kas mainās (Provider update)

### Kā uzzināt:
```
Stripe:   dashboard.stripe.com/settings/billing → e-pasta paziņojumi
          + status.stripe.com (incidents un planned changes)
Montonio: partner.montonio.com → paziņojumi (mazāks uzņēmums, tieša komunikācija)
AWS:      aws.amazon.com/premiumsupport/knowledge-center/subscribe-notifications/
```

### Ko darīt pie breaking change:
```
1. Izlasīt migration guide (Stripe to parāda skaidri)
2. Testēt SANDBOX vidē (katram klientam ir sandbox mode)
3. Izvietot izmaiņas vienam klientam (canary deploy)
4. Pārbaudīt manuāli: testpirkums no sākuma līdz beigām
5. Izvietot visiem klientiem
```

---

## 7. Atbildes matrica

| Jautājums | Modelis A (tu uzturi) | Modelis B (klients īpašnieks) |
|-----------|----------------------|-------------------------------|
| Kas reģistrē Stripe? | **Klients** (nauda iet tieši) | Klients |
| Kas glabā API atslēgas? | **Tu** (uz klienta servera) | Klients |
| Kas atjaunina kodu? | **Tu** | Klients vai tu (apmaksāts) |
| Kas uzrauga webhook? | **Tu** | Klients vai tu (apmaksāts) |
| Kas maksā Stripe komisiju? | Klients (no savas kases) | Klients |
| Kas saņem support zvanus? | **Tu** | Klients zvana tev (apmaksāts) |
| Kas ir atbildīgs par downtime? | **Tu** (SLA) | Klients (vai kopīgi, līgumā) |

**Svarīgi:** Stripe un Montonio komisiju (1.5–2.9%) **VIENMĒR** maksā klients no sava konta — tu nekad neesi starpnieks klientu naudai.

---

## 8. Atbildības sadale — kas par ko atbild

Pareiza arhitektūra nozīmē: katrs speciālists atbild par savu jomu.
**Tu kā izstrādātājs neuzņemies atbildību par to, ko var uzņemties specializēts pakalpojums.**

```
MAKSĀJUMI        → Stripe / Montonio
FIZISKĀ PIEGĀDE  → Omniva / DPD / Latvijas Pasts
PRODUKTS         → Klients (tirgotājs)
KRĀPŠANA         → Stripe Radar / Montonio
KODS + DATI      → Tu (izstrādātājs)
```

### Maksājumi — Stripe vai Montonio uzņemas:
- Kartes datu glabāšanu un apstrādi (PCI DSS Level 1)
- Krāpniecības noteikšanu (Stripe Radar automātiski)
- Chargeback izskatīšanu (klients strīdas ar Stripe, ne ar tevi)
- 3DS2 / SCA autentifikāciju (bankas prasība EU)
- Atteikta maksājuma apstrādi

**Tu NEKAD neglabā kartes numuru, CVV vai kārtas datumus. Tev nav jābūt PCI DSS sertificētam.**

### Fiziskā piegāde — Omniva / DPD uzņemas:
- Paketes fizisko pārvadāšanu
- Zaudētas vai bojātas paketes atlīdzību
- Tracking un klients paziņojumus
- Pēdējā jūdzes piegādi

**Tu tikai ģenerē piegādes uzlīmi caur API. Piegādes atbildība beidzas, kad pakete nodota kurjeram.**

### Produkts — Klients (tirgotājs) uzņemas:
- Produkta atbilstību aprakstam
- Garantiju un atgriešanu
- VAT / PVN nomaksu
- Patērētāju tiesību aizsardzību

**Tu esi tehnoloģijas piegādātājs, ne tirgotājs. Šo skaidri norādi līgumā.**

### Tu (izstrādātājs) uzņemas:
- Koda drošību (SQL injection, XSS, CSRF — skatīt SECURITY.md)
- Datu aizsardzību (GDPR) — klientu e-pasti, adreses
- Sistēmas pieejamību (ja retainer ar SLA)
- Webhook apstrādes pareizību

### Ko iekļaut līgumā ar klientu:
```
✓ "Maksājumu apstrādi veic Stripe/Montonio. Izstrādātājs nav atbildīgs
   par maksājumu darījumiem vai to drošību."

✓ "Piegādes pakalpojumu sniedz [Omniva/DPD]. Izstrādātājs nav atbildīgs
   par piegādes kavējumiem vai zaudētu preci."

✓ "Izstrādātājs ir atbildīgs par sistēmas tehnisko darbību, nevis par
   tirgotāja darbību, produktiem vai ES patērētāju tiesību ievērošanu."

✓ "Klients ir atbildīgs par PVN/VAT aprēķināšanu un nomaksu."
```

---

### Drošo piegādātāju saraksts (vienmēr izmantot)

| Joma | Pakalpojums | Ko tas uzņemas | Tava atbildība |
|------|-------------|----------------|----------------|
| Maksājumi LV bankas | **Montonio** | PCI, bankas API, SCA | Webhook kods |
| Maksājumi kartes | **Stripe** | PCI, krāpšana, chargeback | Webhook kods |
| Piegāde LV | **Omniva API** | Paketes pārvadāšana | Label ģenerēšana |
| Piegāde EU | **DPD API** | Starptautiska piegāde | Label ģenerēšana |
| Faili/attēli | **AWS S3 / DO Spaces** | Fiziskā glabāšana, redundance | Piekļuves kontrole |
| E-pasti | **Postmark / Resend** | Piegādes reputācija, DKIM | Satura kods |
| Hosting EU | **Hetzner / DigitalOcean** | GDPR atbilstoša infrastruktūra | Servera konfigurācija |

**Princips:** Ja pakalpojumam ir **ISO/PCI/SOC2 sertifikāts** — viņi uzņemas atbildību savā jomā. Tu tikai integrē.

---

## 9. Ieteikums jaunam biznesam

```
FĀZE 1 (0-5 klienti): Modelis C — Hibrīds
  → Klients īpašnieks, tu pārvalda tehniski
  → Retainer €80-150/mēnesī
  → Viss uz atsevišķiem serveriem (DigitalOcean droplets, €6/mēn katrs)
  → Nav centralizētas platformas — pārāk agri

FĀZE 2 (5-15 klienti): Ieviest Ploi.io vai Forge
  → Centralizēta server pārvaldība
  → Env vars mainās no vienas vietas
  → Webhook monitori Uptime Robot visiem vienlaicīgi

FĀZE 3 (15+ klienti): Apsvērt pašu admin panel
  → Dashboard kur redzi visu klientu statusu
  → Automātiska webhook health check uzraudzība
  → Tikai ja tas ir primārais biznesa modelis
```
