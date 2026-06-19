# Email Library — E-pasta mārketings

**Aģents:** `agents/email/email-specialist.md` (F7)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/email/
├── HOW_TO_USE.md
│
├── sequences/            ← E-pasta sēriju veidnes
│   ├── welcome_sequence.md   (3-5 e-pasti: onboarding jaunam abonentam)
│   ├── abandoned_cart.md     (e-commerce: 3 e-pasti 24h/48h/72h)
│   └── post_purchase.md      (pateicība → review → upsell)
│
├── templates/            ← Viena e-pasta veidnes
│   ├── transactional.md      (pasūtījums, apstiprinājums, piegāde — struktūra)
│   └── newsletter.md         (ikmēneša ziņu struktūra, subject line formulas)
│
├── subject_lines/        ← Temata rindu formulas
│   └── formulas.md           (curiosity, urgency, personalization, benefit)
│
└── providers/            ← E-pasta servisu integrācija
    ├── postmark.md           (transaktionālie — API, veidnes, webhook)
    └── resend.md             (alternatīva Postmark — Node.js SDK)
```

---

## Kā papildināt

Pēc katra F7 projekta:
1. Efektīvas subject line formulas → `subject_lines/formulas.md`
2. Jaunas sērijas struktūras → `sequences/`
3. Tehniskās integrācijas detaļas → `providers/`

## Atlases loģika (nākotnē)

```
blueprint → ECOMMERCE + EMAIL_PROVIDER →
  e-commerce      → sequences/abandoned_cart + sequences/post_purchase
  pakalpojumi     → sequences/welcome_sequence
  Postmark        → providers/postmark
  Resend          → providers/resend
```
