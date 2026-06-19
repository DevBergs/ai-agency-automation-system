# E-Commerce Pielikums — Veidne

**[IEKŠĒJS] — pielikums pie Pakalpojumu līguma. Paraksta abas puses.**

---

## E-COMMERCE ATBILDĪBU PIELIKUMS

**Pielikums pie Pakalpojumu līguma:** [DATUMS]

**Projekts:** [DOMĒNS]

Šis pielikums precizē atbildību sadalījumu starp Izpildītāju un Pasūtītāju attiecībā uz tiešsaistes veikalu.

---

### 1. Trešo pušu pakalpojumu izmantošana

Tiešsaistes veikals izmanto sertificētus trešo pušu pakalpojumu sniedzējus. Katrs sniedzējs uzņemas atbildību savā jomā:

| Joma | Pakalpojums | Sniedzēja atbildība | Izpildītāja darbs |
|------|-------------|---------------------|-------------------|
| Maksājumi (LV bankas) | Montonio | PCI DSS, SCA, banku integrācija | Webhook kods |
| Maksājumi (kartes) | Stripe | PCI DSS, krāpšanas novēršana | Webhook kods |
| Piegāde (LV) | Omniva/DPD | Pakotņu pārvadāšana | Label ģenerēšana |
| Failu glabāšana | AWS S3 / DO Spaces | Datu glabāšanas drošība | Piekļuves kontrole |
| E-pasta sūtīšana | Postmark / Resend | Piegādājamība | Satura kods |
| Hosting | Hetzner / DigitalOcean | GDPR infrastruktūra, darbspēja | Servera konfigurācija |

**Izpildītājs nenes atbildību** par trešo pušu pakalpojumu darbības pārtraukumiem, cenu izmaiņām vai pakalpojumu izbeigšanu.

---

### 2. Maksājumu sistēma

Kartes dati (numurs, CVC, derīguma termiņš) **nekad neskar Izpildītāja serveri**.
Tiek izmantots Stripe/Montonio iframe — kartes dati nonāk tieši pie pakalpojumu sniedzēja.

**Izpildītāja atbildība:** integrācijas kods, pasūtījumu apstrāde, webhook uzticamība.
**Stripe/Montonio atbildība:** PCI DSS Level 1 sertifikācija, kartes datu drošība, krāpšanas atklāšana.

---

### 3. Pasūtītāja atbildības

Pasūtītājs uzņemas atbildību par:

**Juridiskais:**
- Uzņēmuma reģistrāciju un licencēm (ja nepieciešamas)
- PVN reģistrāciju (ja apgrozījums pārsniedz ES slieksni)
- Preču vai pakalpojumu atbilstību normatīvajiem aktiem
- Privātuma politikas un noteikumu saturu (Izpildītājs sagatavo veidni)

**Operacionālais:**
- Krājumu pārvaldību un preču pieejamību
- Pasūtījumu apstrādi un piegādi
- Klientu apkalpošanu
- Atgriešanas un kompensāciju pieprasījumu risināšanu

**Kontu pārvaldība:**
- Stripe / Montonio — konta verifikācija, izmaksas
- Omniva / DPD — līgums un cenrādis
- S3 / Spaces — konts un rēķini
- Hosting — rēķini, domēna atjaunošana

---

### 4. Izpildītāja atbildības

Izpildītājs nodrošina:
- Drošu integrāciju ar sertificētiem pakalpojumu sniedzējiem
- Pasūtījumu datu aizsardzību (parametrizēti DB vaicājumi, šifrēšana)
- Webhook uzticamību (idempotency, kļūdu apstrāde)
- Sistēmas nodošanu ar pilnu dokumentāciju

**Nav iekļauts** bez atsevišķas vienošanās:
- Ikmēneša uzturēšana (skatīt Uzturēšanas vienošanos)
- API versiju atjaunināšana, ja mainās pakalpojumu sniedzēja API
- Jaunas funkcionalitātes pievienošana

---

### 5. Datu aizsardzība (GDPR)

Izpildītājs realizē GDPR atbilstošu sistēmu:
- Tiek glabāti tikai nepieciešamie dati (vārds, e-pasts, piegādes adrese)
- Kartes dati netiek glabāti
- Pasūtītāja klientiem ir tiesības pieprasīt datu dzēšanu

Pasūtītājs ir datu pārzinis (Data Controller) savas mājaslapas apmeklētāju datiem.
Izpildītājs ir datu apstrādātājs (Data Processor) izstrādes laikā.

---

### 6. Paraksti

**Izpildītājs:** ___________________ Datums: ___________

**Pasūtītājs:** ___________________ Datums: ___________
