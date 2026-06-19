# GDPR Atbilstības saraksts

**[IEKŠĒJS] — pārbaudīt pirms projekta publicēšanas. Neklientam nerādīt.**

---

## Kas ir obligāts KATRAM projektam

### Dokumentācija
- [ ] **Privātuma politika** publicēta mājaslapā (`/privacy-policy`)
- [ ] **Lietošanas noteikumi** publicēti (`/terms`)
- [ ] Privātuma politika datēta un aktuāla

### Datu vākšana
- [ ] Vāc tikai nepieciešamos datus (datu minimizācija)
- [ ] Katram datu tipam ir definēts **tiesiskais pamats** (līguma izpilde / leģitīmās intereses / piekrišana)
- [ ] Nav vākti sensitīvi dati (veselība, reliģija, etniskā izcelsme) bez skaidras piekrišanas

### Formas
- [ ] Kontaktformai nav obligāts pieraksts e-pasta sarakstam
- [ ] Ja ir biļetens/newsletter — **atsevišķa piekrišanas atzīme** (nav iepriekš atzīmēta)
- [ ] Formas nosūta datus pa HTTPS

### Sīkdatnes
- [ ] Ja izmanto analytics (GA, FB Pixel) — ir **piekrišanas baneris**
- [ ] Obligātās sīkdatnes (sesija, grozs) dokumentētas Sīkdatņu politikā
- [ ] Analītikas sīkdatnes **netiek ielādētas pirms piekrišanas** (ja piekrišana vajadzīga)

### Trešo pušu pakalpojumi
- [ ] Visi izmantotie pakalpojumi uzskaitīti Privātuma politikā
- [ ] EU hosting vai Standard Contractual Clauses (SCC) ja dati tiek sūtīti uz ASV

---

## Papildu prasības E-COMMERCE projektiem

- [ ] Pasūtījumu datu glabāšana dokumentēta (termiņš: 7 gadi grāmatvedībai)
- [ ] Klienta e-pasts TIKAI pasūtījuma apstrādei — ne mārketingam bez atsevišķas piekrišanas
- [ ] Atgriešanas politika publicēta
- [ ] Digitālie produkti — piekrišana par tiesību zaudēšanu pēc lejupielādes apstiprināta

---

## Klientu tiesību nodrošinājums

- [ ] Ir iespēja pieprasīt **datu dzēšanu** (e-pasts kontakts) — 30 dienu atbilde
- [ ] Ir iespēja saņemt **savu datu kopiju** pēc pieprasījuma
- [ ] Ir iespēja **labot** nepareizus datus

---

## Datu drošība

- [ ] HTTPS uzstādīts, SSL sertifikāts aktīvs
- [ ] DB pieejama tikai no servera (nav publiska)
- [ ] Paroles glabātas ar **bcrypt hash** (ne MD5, ne SHA1)
- [ ] API atslēgas `.env` failā (ne kodā)
- [ ] `.gitignore` ietver `.env`

---

## Nav obligāts (bet ieteicams)

- [ ] DPA (Data Processing Agreement) ar hosting provaideri — parasti pietiek ar GDPR compliant hosting (Hetzner EU)
- [ ] Privacy by Design process dokumentācija
- [ ] Datu pārkāpuma (breach) paziņošanas process (72h DVI)

---

## Latvijas specifika

**Datu valsts inspekcija (DVI)** — www.dvi.gov.lv
Uzņēmumi ar <250 darbiniekiem un maziem datu apjomiem — DVI reģistrācija **nav obligāta**.
Bet jāatbild uz DVI pieprasījumiem un jānodrošina klientu tiesības.

**GDPR pārkāpumu sankcijas:**
- Līdz €10M vai 2% apgrozījuma — par procesuāliem pārkāpumiem
- Līdz €20M vai 4% apgrozījuma — par būtiskiem pārkāpumiem (nelikumīga datu apstrāde)

*Praksē LV mazajiem uzņēmumiem: brīdinājums → labojumu termiņš → tad sods.*
