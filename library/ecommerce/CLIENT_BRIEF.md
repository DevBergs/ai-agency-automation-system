# Klientam: E-Commerce Skaidrojums

**Šis fails = gatavs teksts PDF piedāvājumam un nodošanas dokumentācijai.**
Rakstīts klienta valodā — bez tehniskiem terminiem.
SECURITY.md ir IEKŠĒJS fails — klientam NEKAD nerādīt.

---

## Sadaļa priekš PROPOSAL PDF (kad ecommerce: true)

Iekļaut piedāvājumā kā atsevišķu sadaļu: **"Kā darbojas jūsu maksājumu sistēma"**

---

### Teksts klientam (LV)

**Maksājumu drošība**

Jūsu veikalā maksājumus apstrādā **Stripe** (starptautiskās kartes, Apple Pay, Google Pay) un/vai **Montonio** (Latvijas bankas — SEB, Swedbank, Citadele u.c.). Šie ir sertificēti maksājumu pakalpojumu sniedzēji ar augstāko drošības standartu (PCI DSS Level 1).

Tas nozīmē: **jūsu klientu kartes dati nekad nesasniedz jūsu vai mūsu serveri.** Tā ir Stripe/Montonio atbildība — tāpēc tā tiek risināta profesionālāk nekā jebkurš pašveidots risinājums.

**Piegāde**

Fizisko preču piegādei integrēsim **Omniva** un/vai **DPD** API. Izsūtot preci, sistēma automātiski ģenerē piegādes uzlīmi. Paketes pārvadāšana un atbildība par to ir kurjerdienesta — ne jūsu vai mūsu — ziņā.

**Ko jūs saņemat un kas pie jums paliek**

| Ko | Kur |
|----|-----|
| Veikala vietne | Jūsu serveris vai hostings |
| Maksājumu konts | Jūsu Stripe/Montonio konts (nauda iet tieši jums) |
| Piegādes konts | Jūsu Omniva/DPD konts |
| Visi klientu dati | Jūsu datubāze |

Mēs nevaram piekļūt jūsu naudai vai darījumiem — tie ir tieši starp jūsu klientu un jūsu bankas kontu.

**Jūsu pienākumi kā tirgotājam**

Kā e-veikala īpašniekam jums jānodrošina:
- PVN (21%) rēķini klientiem (var automatizēt ar grāmatvedības sistēmu)
- Atgriešanas politika (14 dienas, ES likums)
- Privātuma politika un sīkdatņu piekrišana
- Stripe/Montonio konta reģistrācija uz jūsu uzņēmuma vārda

---

## Sadaļa priekš HANDOFF dokumenta

Iekļaut nodošanas dokumentā: **"Jūsu e-commerce konti — ko darīt tālāk"**

---

### Teksts klientam nodošanā

**1. Stripe konts**
- Pieejams: dashboard.stripe.com
- Tur redzat: visus darījumus, izmaksas uz banku, strīdus
- Izmaksu grafiks: parasti T+2 darba dienas uz jūsu IBAN
- Ja problēma ar maksājumu: Stripe atbalsts stripe.com/contact

**2. Montonio konts** *(ja integrēts)*
- Pieejams: partner.montonio.com
- Tur redzat: bankas pārskaitījumu darījumus, komisijas
- Ja problēma: Montonio atbalsts montonio.com/contact

**3. Omniva / DPD** *(ja integrēts)*
- Piegādes uzlīmes tiek ģenerētas automātiski pie izsūtīšanas
- Tracking numuri tiek nosūtīti klientam automātiski
- Strīdi par paketi: tieši ar Omniva/DPD klientu atbalstu

**4. Ko darīt ja kaut kas nedarbojas**
- Veikals nedarbojas → sazinieties ar mums (retainer klientiem: [kontakts])
- Maksājums neieradās → skatieties Stripe/Montonio dashboard
- Pakete pazuda → sazinieties ar Omniva/DPD

---

## Ko NEIEKĻAUT klientam

```
❌ SECURITY.md saturs — tas ir iekšēja tehniskā informācija
❌ API atslēgas vai .env failu saturs
❌ Servera pieslēgšanās dati (nodod atsevišķi, šifrēti)
❌ DB paroles vai piekļuves dati
❌ Iekšēja infrastruktūras informācija
```

---

## Izmantošana PROPOSAL komandā

Kad `blueprint.json` satur `ecommerce: true` →
iekļauj `what_is_included` sarakstā:

```
- Stripe vai Montonio maksājumu integrācija (LV bankas + kartes)
- Omniva/DPD piegādes uzlīmju ģenerēšana [ja physical]
- Droša failu piegāde ar laika ierobežojumu [ja digital]
- Webhook apstrāde un pasūtījumu statusa automatizācija
- Klientu e-pasta notifikācijas (apmaksa / izsūtīšana)
```

Un `what_is_excluded` sarakstā:

```
- Stripe/Montonio/Omniva/DPD konta reģistrācija (klients reģistrē pats)
- Maksājumu komisijas (Stripe ~1.5%, Montonio ~1%, Omniva/DPD pēc līguma)
- PVN rēķinu programmatūra (ieteicam: iZettle, Jumis, vai grāmatvedis)
- Produktu fotogrāfijas un apraksti
```
