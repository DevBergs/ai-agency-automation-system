# E-pasta Mārketings — Metodika un Uzstādīšanas Varianti

> Personīgais ceļvedis — platformu izvēle, automatizācijas struktūra, personalizācijas metodika.

---

## Platformu Salīdzinājums

| Platforma | Bezmaksas limits | Labākais priekš | Cena no |
|-----------|-----------------|-----------------|---------|
| **Brevo** (Sendinblue) | 300 e-pasti/dienā, ∞ kontakti | Automatizācija + transakciju | €0 |
| **Mailchimp** | 500 kontakti, 1 000/mēnesī | Vienkārši newsletter projekti | €0 |
| **Klaviyo** | 250 kontakti | E-komercija (Shopify/WooCommerce) | €0 |
| **ActiveCampaign** | Nav bezmaksas | CRM + e-pasts, B2B lead nurturing | €15/mēn |
| **Omnisend** | 250 kontakti, SMS | E-komercija + SMS kombinācija | €0 |

**Ieteikumi pēc projekta tipa:**
- **Landing page / pakalpojumi** → Brevo (bezmaksas, spēcīga automatizācija)
- **E-komercija** → Klaviyo (dziļa integrācija, revenue attribution)
- **B2B / konsultācijas** → ActiveCampaign (CRM + lead scoring)
- **Sporta klubs / organizācija** → Mailchimp vai Brevo (vienkārši, bezmaksas)

---

## Automatizācijas Scenāriji — Metodika

### 1. Welcome Secība (3–5 e-pasti)

```
Reģistrācija / abonēšanās
    ↓
E-pasts 1 (uzreiz): Sveiciens + ko sagaidīt
    ↓ (1 diena)
E-pasts 2: Vērtīgs saturs / iepazīšanās ar produktu
    ↓ (3 dienas)
E-pasts 3: Sociālie pierādījumi / atsauksmes
    ↓ (2 dienas)
E-pasts 4: Piedāvājums (pirmā pirkuma atlaide vai CTA)
    ↓ (3 dienas)
E-pasts 5: Pēdējais atgādinājums + FAQ
```

**Personalizācija:** `{{first_name}}` + dinamisks saturs pēc reģistrācijas avota.

---

### 2. Pamestais Grozs (3 e-pasti)

```
Produkts pievienots grozam → iziet bez pirkuma
    ↓ (1 stunda)
E-pasts 1: "Aizmirsāt kaut ko?" — produkta attēls + cena
    ↓ (24 stundas)
E-pasts 2: Sociālie pierādījumi / atsauksmes par produktu
    ↓ (48 stundas)
E-pasts 3: Ierobežots laika piedāvājums / atlaide
```

**Konversijas rādītājs:** vidēji 5–15% no atgūtiem.

---

### 3. Lead Nurturing (B2B vai augstcenu produkti)

```
Lead forma aizpildīta / resurss lejupielādēts
    ↓ (uzreiz)
E-pasts 1: Resurss piegādāts + ievads
    ↓ (3 dienas)
E-pasts 2: Problēmas amplifikācija — "Ko tas nozīmē tev?"
    ↓ (4 dienas)
E-pasts 3: Risinājums + Case study
    ↓ (3 dienas)
E-pasts 4: Iebildžu apstrāde + FAQ
    ↓ (3 dienas)
E-pasts 5: CTA — konsultācija / demo / pirkums
```

---

### 4. Reaktivācija (neaktīvie 90+ dienas)

```
Segments: nav atvēris e-pastus 90 dienās
    ↓
E-pasts 1: "Vai viss kārtībā?" — emocionāls, nekomerciāls
    ↓ (5 dienas, ja nav atvēris)
E-pasts 2: Vērtīgs saturs / jaunums
    ↓ (5 dienas, ja nav atvēris)
E-pasts 3: Pēdējā iespēja — "Vai palikt sarakstā?"
    ↓ (nav atvēris → izdzēst no saraksta)
```

**Mērķis:** saglabāt saraksta tīrību, uzlabot deliverability.

---

### 5. Pēcpirkuma Secība

```
Pirkums veikts
    ↓ (uzreiz)
Transakciju e-pasts: Pasūtījuma apstiprinājums + piegādes info
    ↓ (1–3 dienas pēc piegādes)
E-pasts 1: "Kā iet ar [produktu]?" — onboarding ieteikumi
    ↓ (7 dienas)
E-pasts 2: Atsauksmes lūgums (automatizēts Trustpilot/Google)
    ↓ (14 dienas)
E-pasts 3: Cross-sell / upsell ieteikumi
    ↓ (30 dienas)
E-pasts 4: Lojalitātes programma / atkārtotā pirkuma stimuls
```

---

## Personalizācijas Metodika

### Pamata ({{tokens}})
```
Sveiki, {{first_name}}!
Tavs pasūtījums #{{order_id}} ir ceļā.
```

### Vidēja (segmentācija)
Segmentē pēc:
- **Iegādes vēstures** → klientiem vs. lead
- **Aktivitātes** → aktīvie (atver >50%) vs. pasīvie
- **Ģeogrāfijas** → Rīga vs. reģioni
- **Interesēm** → pēc klikšķiem iepriekšējos e-pastos

### Augsta (dinamisks saturs)
Brevo un Klaviyo atbalsta dinamiskus blokus — vienam e-pastam dažāds saturs dažādiem segmentiem:
```
{% if contact.city == "Riga" %}
  Nāc uz mūsu Rīgas biroju!
{% else %}
  Pasūti online ar bezmaksas piegādi!
{% endif %}
```

---

## Tehniskie Uzstādīšanas Varianti

### Variants A — Brevo + Next.js / Node.js

```javascript
// Kontakta pievienošana Brevo sarakstam
const response = await fetch('https://api.brevo.com/v3/contacts', {
  method: 'POST',
  headers: {
    'api-key': process.env.BREVO_API_KEY,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: userEmail,
    firstName: userName,
    listIds: [3], // saraksta ID no Brevo
    updateEnabled: true,
  }),
});
```

**Welcome automātisks:** Brevo dashboard → Automations → "Contact added to list" trigger.

---

### Variants B — Klaviyo + Shopify/WooCommerce

Klaviyo integrējas automātiski caur plugin. Dati plūst:
```
Shopify darījums → Klaviyo events → Automātiska secība
```

Klaviyo atbalsta revenue attribution — redzi precīzi cik katrs e-pasts nopelnīja.

---

### Variants C — Mailchimp + HTML forma

```html
<!-- Mailchimp embed forma -->
<form action="https://[tavs].us1.list-manage.com/subscribe/post" method="POST">
  <input type="hidden" name="u" value="[USER_ID]">
  <input type="hidden" name="id" value="[LIST_ID]">
  <input type="email" name="EMAIL" placeholder="Tavs e-pasts">
  <button type="submit">Abonēt</button>
</form>
```

---

## Deliverability — Pamata Uzstādīšana

Lai e-pasti nenonāktu spam mapē:

1. **SPF raksts** DNS zonā:
   ```
   v=spf1 include:sendinblue.com ~all
   ```

2. **DKIM** — platforma ģenerē, pievieno DNS kā TXT rakstu.

3. **DMARC** (obligāts Gmail 2024+ prasībām):
   ```
   v=DMARC1; p=quarantine; rua=mailto:tavs@domena.lv
   ```

4. **Sūtīšanas domēns** — sūti no `info@tavs-domens.lv`, nevis `@gmail.com`.

5. **Saraksta higiēna** — reizi kvartālā noņem hard bounce un neaktīvos.

---

## S4 Fāzē Ģenerētais OUTPUT

Balstoties uz `EMAIL_CONFIG` blueprint failā, S4 ģenerē:
- Ieteiktā platforma ar pamatojumu
- Automatizācijas shēma (konkrēti trigger → secība)
- Tehniskie uzstādīšanas soļi (API kods vai forma)
- DNS ierakstu saraksts (SPF, DKIM, DMARC)
- Segmentācijas struktūra

---

*AI_OS_2.0 — library/email/email_marketing.md*
