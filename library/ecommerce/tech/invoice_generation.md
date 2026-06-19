# Tech modulis: Rēķina ģenerēšana

**Kad:** Jebkurš projekts kur automātiski jāģenerē rēķins PDF
**Universāls:** Photographer booking · E-commerce · Pakalpojumi · SaaS
**Pielāgošana:** `invoice.config.js` — mainīt rekvizītus + `buildItems()` — mainīt rindas

---

## Projekta failu struktūra

```
server/
├── config/
│   └── invoice.config.js     ← REDIĢĒT: rekvizīti + iestatījumi
└── utils/
    └── invoice-generator.js  ← kodā nemainīt (izņemot buildItems)
```

---

## `server/config/invoice.config.js` — rediģē vienreiz projekta sākumā

```js
module.exports = {

  // ── Izrakstītāja rekvizīti ──────────────────────────────────────
  issuer: {
    name:      '[VĀRDS UZVĀRDS]',          // fiziska persona VAI
    company:   '[UZŅĒMUMA NOSAUKUMS]',     // juridiskas personas nosaukums
    reg_nr:    '[REĢISTRĀCIJAS NR]',       // vai personas kods fiziskai personai
    vat_nr:    '[PVN REĢISTRĀCIJAS NR]',   // dzēst rindu ja nav PVN maksātājs
    address:   '[JURIDISKĀ ADRESE]',
    email:     '[E-PASTS]',
    phone:     '[TĀLRUNIS]',
    website:   '[MĀJASLAPA]',              // opcija, vai null
    bank:      '[BANKAS NOSAUKUMS]',
    iban:      '[IBAN]',
    swift:     '[SWIFT/BIC]',              // opcija starptautiskiem maksājumiem
    logo_path: null,                        // absolūts ceļš uz PNG, vai null
  },

  // ── Rēķina iestatījumi ──────────────────────────────────────────
  invoice: {
    prefix:       'RK',    // prefikss → RK-1001, RK-1002...
    start_number: 1001,    // sākuma numurs (pēc maiņas: SELECT setval('invoice_seq', N))
    due_days:     10,      // apmaksas termiņš dienās
    currency:     'EUR',
    vat_rate:     0.21,    // 0.21 = 21% PVN; 0 ja nav PVN maksātājs
    notes:        null,    // piezīme rēķina apakšā, vai null
    footer_text:  'Rēķins ir sagatavots elektroniski un ir derīgs bez paraksta.',
  },

};
```

---

## `server/utils/invoice-generator.js`

```js
const PDFDocument = require('pdfkit');  // npm install pdfkit
const config = require('../config/invoice.config');

/**
 * Universāls rēķina ģenerators.
 *
 * @param {Object} recipient  - { name, company?, reg_nr?, vat_nr?, address?, email }
 * @param {Array}  items      - [{ description, qty, unit_price, total }]
 * @param {Object} price      - { subtotal, vat, total }
 * @param {number} invoice_number - no DB sequence
 * @returns {Promise<Buffer>}  - PDF bufferis (pievienojams e-pastam vai saglabājams failā)
 */
async function generateInvoicePDF(recipient, items, price, invoice_number) {
  const cfg = config.issuer;
  const inv = config.invoice;

  const invoice_nr = `${inv.prefix}-${invoice_number}`;
  const issue_date = new Date().toLocaleDateString('lv-LV');
  const due_date   = new Date(Date.now() + inv.due_days * 86400000).toLocaleDateString('lv-LV');

  return new Promise((resolve, reject) => {
    const doc    = new PDFDocument({ margin: 50, size: 'A4' });
    const chunks = [];
    doc.on('data',  c => chunks.push(c));
    doc.on('end',   () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Logo
    if (cfg.logo_path) {
      try { doc.image(cfg.logo_path, 50, 45, { width: 120 }); } catch {}
    }

    // Virsraksts + meta
    doc.fontSize(20).font('Helvetica-Bold').text('RĒĶINS', 400, 50, { align: 'right' });
    doc.fontSize(10).font('Helvetica')
       .text(`Nr: ${invoice_nr}`,          400, 78,  { align: 'right' })
       .text(`Datums: ${issue_date}`,       400, 92,  { align: 'right' })
       .text(`Apmaksāt līdz: ${due_date}`, 400, 106, { align: 'right' });

    // Izrakstītājs
    const startY = cfg.logo_path ? 180 : 140;
    doc.fontSize(11).font('Helvetica-Bold').text('Pakalpojuma sniedzējs:', 50, startY);
    doc.fontSize(10).font('Helvetica');
    let y = startY + 18;
    [
      cfg.company || cfg.name,
      cfg.reg_nr  ? `Reģ. nr: ${cfg.reg_nr}` : null,
      cfg.vat_nr  ? `PVN nr: ${cfg.vat_nr}`   : null,
      cfg.address, cfg.email, cfg.phone,
    ].filter(Boolean).forEach(l => { doc.text(l, 50, y); y += 15; });

    // Saņēmējs
    doc.fontSize(11).font('Helvetica-Bold').text('Klients:', 300, startY);
    doc.fontSize(10).font('Helvetica');
    let cy = startY + 18;
    [
      recipient.company || recipient.name,
      recipient.company ? recipient.name : null,
      recipient.reg_nr  ? `Reģ. nr: ${recipient.reg_nr}` : null,
      recipient.vat_nr  ? `PVN nr: ${recipient.vat_nr}`  : null,
      recipient.address, recipient.email,
    ].filter(Boolean).forEach(l => { doc.text(l, 300, cy); cy += 15; });

    // Tabula
    const tableY = Math.max(y, cy) + 25;
    doc.fontSize(10).font('Helvetica-Bold')
       .rect(50, tableY, 495, 20).fill('#f0f0f0').fillColor('black')
       .text('Pakalpojums', 55,  tableY + 5)
       .text('Skaits',      340, tableY + 5)
       .text('Vienības cena', 385, tableY + 5)
       .text('Summa',        450, tableY + 5, { width: 90, align: 'right' });

    doc.font('Helvetica');
    let rowY = tableY + 25;
    items.forEach((item, i) => {
      if (i % 2 === 1) doc.rect(50, rowY - 3, 495, 18).fill('#fafafa').fillColor('black');
      doc.text(item.description,                  55,  rowY, { width: 280 })
         .text(String(item.qty),                  340, rowY)
         .text(item.unit_price.toFixed(2) + ' €', 380, rowY, { width: 60, align: 'right' })
         .text(item.total.toFixed(2) + ' €',      450, rowY, { width: 90, align: 'right' });
      rowY += 20;
    });

    // Kopsavilkums
    doc.moveTo(50, rowY + 5).lineTo(545, rowY + 5).stroke(); rowY += 15;
    doc.font('Helvetica')
       .text('Bez PVN:', 380, rowY)
       .text(price.subtotal.toFixed(2) + ' €', 450, rowY, { width: 90, align: 'right' });
    rowY += 18;
    if (inv.vat_rate > 0) {
      doc.text(`PVN ${(inv.vat_rate * 100).toFixed(0)}%:`, 380, rowY)
         .text(price.vat.toFixed(2) + ' €', 450, rowY, { width: 90, align: 'right' });
      rowY += 18;
    }
    doc.font('Helvetica-Bold').fontSize(12)
       .text('KOPĀ:', 380, rowY)
       .text(price.total.toFixed(2) + ' €', 450, rowY, { width: 90, align: 'right' });

    // Bankas dati
    rowY += 40;
    doc.font('Helvetica-Bold').fontSize(10).text('Apmaksas rekvizīti:', 50, rowY);
    doc.font('Helvetica').fontSize(9); rowY += 15;
    [
      `Banka: ${cfg.bank}`,
      `IBAN: ${cfg.iban}`,
      cfg.swift ? `SWIFT: ${cfg.swift}` : null,
      `Maksājuma mērķis: ${invoice_nr}`,
      `Apmaksāt līdz: ${due_date}`,
    ].filter(Boolean).forEach(l => { doc.text(l, 50, rowY); rowY += 13; });

    // Piezīmes + footer
    if (inv.notes) {
      rowY += 10;
      doc.font('Helvetica-Oblique').fontSize(9).text(inv.notes, 50, rowY);
    }
    doc.fontSize(8).fillColor('#999')
       .text(inv.footer_text, 50, 780, { align: 'center', width: 495 });

    doc.end();
  });
}

module.exports = { generateInvoicePDF };
```

---

## DB: rēķina numuru secība

```sql
-- Izpildi migrācijā vienreiz
-- start_number no invoice.config.js
CREATE SEQUENCE invoice_seq START 1001;
```

```js
// Iegūt nākamo numuru (atomic, race-condition safe)
const row = await db.query("SELECT nextval('invoice_seq') AS num");
const invoice_number = Number(row[0].num);
```

**Ja mainīts start_number config failā:**
```sql
SELECT setval('invoice_seq', 1001);  -- jaunā vērtība
```

---

## Kā izmantot no jebkura projekta

### 1. Sagatavo recipient un items

```js
// Pielāgo katram projekta tipam — šī ir vienīgā vieta ko maina

// Photographer booking:
const recipient = {
  name:    booking.client_name,
  company: booking.client_company,
  reg_nr:  booking.client_reg_nr,
  vat_nr:  booking.client_vat_nr,
  address: booking.client_address,
  email:   booking.client_email,
};
const items = [
  { description: 'Portreta fotosesija — 2h', qty: 1, unit_price: 225, total: 225 },
  { description: 'Pilna retušs',             qty: 1, unit_price: 120, total: 120 },
];

// E-commerce pasūtījums:
const recipient = { name: order.name, email: order.email, address: order.address };
const items = order.items.map(i => ({
  description: i.product_name,
  qty:         i.quantity,
  unit_price:  i.price,
  total:       i.quantity * i.price,
}));

// Pakalpojumu rēķins:
const recipient = { name: client.name, company: client.company, email: client.email };
const items = [{ description: 'Tīmekļa vietnes izstrāde', qty: 1, unit_price: 1200, total: 1200 }];
```

### 2. Ģenerē un pievieno e-pastam

```js
const { generateInvoicePDF } = require('./utils/invoice-generator');

const invoice_number = Number((await db.query("SELECT nextval('invoice_seq') AS num"))[0].num);
const price = { subtotal: 345, vat: 72.45, total: 417.45 };

const pdfBuffer = await generateInvoicePDF(recipient, items, price, invoice_number);

// Pievienot Nodemailer/Postmark/Resend e-pastam:
attachments: [{ filename: `rekins-${invoice_number}.pdf`, content: pdfBuffer, contentType: 'application/pdf' }]
```

---

## Projektu adaptācija

| Projekts | recipient dati | items avots |
|----------|---------------|-------------|
| Photographer booking | booking forma (client_*) | PRICING objekts + addons |
| Physical e-commerce | checkout forma | order.items no DB |
| Digital marketplace | checkout forma | product licence tips |
| Pakalpojumi (booking) | booking forma | manuāls vai pakalpojumu saraksts |
| SaaS subscription | user profils | subscription plan |

---

## Ierobežojumi

- PDF ģenerēts server-side — **piemērots e-pasta pielikumam**, ne tikai skatīšanai pārlūkā
- `invoice.config.js` maina izstrādātājs — nav admin UI (ja vajag → pievienot admin formu)
- LV lokalizācija (`lv-LV`) datumiem — mainīt ja cita valoda
- Nav digitālā paraksta — juridisks spēks atkarīgs no valsts likumiem; footer norāda ka derīgs bez paraksta
- `pdfkit` neatbalsta Unicode fontus by default — lv diakritiskās zīmes (ā,ē,ī,ū,ģ,ķ,ļ,ņ,š,ž) var izskatīties nepareizi bez custom fonta; risinājums: ielādēt `fonts/OpenSans-Regular.ttf` vai citu Unicode fontu
