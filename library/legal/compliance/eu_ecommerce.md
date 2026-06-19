# ES E-Commerce Likumu prasības

**[IEKŠĒJS] — atskaites punkts izstrādātājam un klientam nodošanas brīdī.**

---

## Galvenās ES direktīvas

| Direktīva | Joma | Būtiskākais |
|-----------|------|-------------|
| 2011/83/ES | Patērētāju tiesības | 14 dienu atgriešana, pirmspasūtījuma info |
| 2019/771/ES | Preču pārdošana | Defektu atbildība 2 gadi |
| 2019/770/ES | Digitālais saturs | Atbilstība + atjauninājumi |
| GDPR (2016/679) | Datu aizsardzība | Privātuma politika, piekrišana |
| PSD2 | Maksājumi | SCA (Strong Customer Authentication) |
| 2022/2065/ES (DSA) | Digitālie pakalpojumi | Lieliem platformiem — nav attiecināms uz maziem |

---

## 1. Pirmspasūtījuma informācija (obligāta)

Pirms "Pasūtīt un maksāt" pogas klientam jābūt redzamam:

- [ ] Kopējā cena (ar PVN)
- [ ] Piegādes izmaksas (vai bezmaksas)
- [ ] Piegādes termiņš
- [ ] Atgriešanas nosacījumi (14 dienu logs)
- [ ] Uzņēmuma kontaktdati
- [ ] Saite uz Lietošanas noteikumiem + Privātuma politiku

**Tehniski:** pogas teksts = "Pasūtīt un apmaksāt" vai ekvivalents — nevis tikai "Turpināt".

---

## 2. 14 dienu atgriešanas tiesības

**Obligāts** visiem patērētāju (B2C) pirkumiem.

**Izņēmumi** (nav jāatgriež):
- Digitālie produkti pēc lejupielādes uzsākšanas (ar klienta piekrišanu checkbox)
- Pēc pasūtījuma personalizētas preces
- Ātrpatērētājas preces (pārtika)
- Izpletņu/drošības iekārtas

**Implementācija:**
```html
<!-- Digitālajiem produktiem — obligāts checkbox -->
<label>
  <input type="checkbox" name="digital_consent" required>
  Saprotu, ka atgriešanas tiesības beidzas pēc lejupielādes uzsākšanas
</label>
```

---

## 3. PVN prasības

### Latvija
- PVN reģistrācija obligāta no €50,000 apgrozījuma gadā (B2C)
- Standarta PVN likme: 21%
- Samazinātā likme: 12% (pārtika, grāmatas, zāles u.c.)

### ES patērētāji citās valstīs (OSS)
Ja pārdod ES patērētājiem citās ES valstīs:
- Ja apgrozījums < €10,000/gadā — piemēro LV PVN
- Ja > €10,000/gadā — jāreģistrējas **OSS (One Stop Shop)** VID
- OSS deklarācija ceturkšņa reizi

**Ieteikums klientam:** uzskaitīt ES valstu pārdošanu no pirmās dienas — ja tuvojas slieksnim, laikus konsultēties ar grāmatvedi.

### Digitālie produkti
Digitālie produkti VIENMĒR pakļauti galamērķa valsts PVN likmei (ne pārdevēja valsts).

---

## 4. Maksājumu drošība (PSD2 / SCA)

**Strong Customer Authentication** — obligāts ES maksājumiem.
Stripe un Montonio to nodrošina automātiski — nav jāimplementē pašam.

Pārbaudīt:
- [ ] Stripe Payment Element (nevis vecs Charges API) — SCA iebūvēts
- [ ] Montonio redirect flow — SCA iebūvēts

---

## 5. Preču atbilstība (2019/771/ES)

Fiziskām precēm — 2 gadu atbildība par defektiem.
Pirmajā gadā: pieņemams, ka defekts pastāvēja pirkuma brīdī (nav jāpierāda klientam).

**Nav izstrādātāja atbildība** — klients (tirgotājs) uzņemas šo pienākumu.
Informēt klientu HANDOFF brīdī.

---

## 6. Digitālā satura atbilstība (2019/770/ES)

Digitāliem produktiem:
- Jābūt aprakstītam kā piedāvājumā
- Ja ir atjauninājumi — jānodrošina (vai jāprecizē ka nav)
- Defekti jālabo saprātīgā termiņā

---

## 7. Kontaktinformācija mājaslapā (obligāta)

Vajadzīgs jebkurai ES e-commerce vietnei:
- [ ] Uzņēmuma juridiskais nosaukums
- [ ] Reģistrācijas numurs
- [ ] Juridiskā adrese
- [ ] E-pasta adrese (vai kontaktforma ar garantētu atbildi)
- [ ] Tālrunis [ieteicams]

---

## 8. Sūdzību izskatīšana

ES Patērētāju strīdu izšķiršanas platforma: **ec.europa.eu/consumers/odr**
Jāpiemin Lietošanas noteikumos (pat ja uzņēmums nepiedalās alternatīvā strīdu izšķiršanā).

Latvijā: **Patērētāju tiesību aizsardzības centrs (PTAC)** — www.ptac.gov.lv

---

## Atbildības tabula

| Prasība | Izpildītāja darbs | Klienta darbs |
|---------|------------------|---------------|
| Pirmspasūtījuma info | Implementē UI | Nodrošina saturu |
| 14 dienu atgriešana | Implementē procesu | Veic atgriešanas |
| PVN aprēķins | Implementē kalkulatoru | Reģistrējas VID/OSS |
| Kontaktdati | Ievieto vietā | Sniedz datus |
| Atgriešanas politika | Publicē veidni | Apstiprina saturu |
| GDPR | Implementē sistēmu | Atbild uz pieprasījumiem |
