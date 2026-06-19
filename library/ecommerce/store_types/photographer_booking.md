# Veikala tips: Photographer Booking

**Kad:** Fotogs pieņem pieteikumus sesijām — portrets, kāzas, corporate, notikumi
**Galvenā vērtība:** Klients pats konfigurē sesiju + redz cenu uzreiz → mazāk e-pasta sarakste
**Atšķirība no `photographer_gallery.md`:** Šis ir PRĒ-sesijas modulis (pieteikums → apstiprinājums). Gallery ir PĒC-sesijas (foto piegāde). Bieži izmanto abus kopā.

---

## Sistēmas plūsma

```
Klients atvēra mājaslapu →
  1. Izvēlas sesijas tipu + ilgumu
  2. Izvēlas datumu (kalendārs ar brīvajiem datumiem)
  3. Izvēlas laika nišu
  4. Pievieno papildinājumus (add-ons)
  5. Redz cenu REĀLLAIKĀ (bez lapas pārlādēšanas)
  6. Aizpilda datus (vārds, e-pasts, tālrunis, piezīmes)
  7. Lejupielādē PDF piedāvājumu (opcija, pirms vai pēc nosūtīšanas)
  8. Nosūta pieteikumu

Aizkulisēs →
  → Pieteikums saglabāts DB (status: pending)
  → Iegūts nākamais rēķina numurs (DB sequence, atomic)
  → Ģenerēts rēķins PDF (server-side, PDFKit)
  → Fotografam nosūtīts e-pasts ar pieteikumu + rēķins kā pielikums
  → Klientam nosūtīts apstiprinājuma e-pasts ar booking_ref

Fotogs →
  Saņem e-pastu ar visu info + gatavu rēķinu PDF
  Apstiprina/noraida caur admin paneli
  Rēķinu var nosūtīt klientam tieši no e-pasta
```

---

## Cenu kalkulatora loģika (frontend JS)

```js
// config.js vai inline <script>
const PRICING = {
  session_types: {
    portrait:   { label: 'Portrets',      base: 150 },
    wedding:    { label: 'Kāzas',         base: 800 },
    corporate:  { label: 'Korporatīvs',   base: 300 },
    event:      { label: 'Notikums',      base: 250 },
    family:     { label: 'Ģimene',        base: 180 },
  },
  duration: {
    '1h':       { label: '1 stunda',      multiplier: 1.0 },
    '2h':       { label: '2 stundas',     multiplier: 1.5 },
    '4h':       { label: '4 stundas',     multiplier: 2.2 },
    'full_day': { label: 'Visa diena',    multiplier: 3.5 },
  },
  location: {
    studio:     { label: 'Studija',       surcharge: 0   },
    outdoor:    { label: 'Daba / ārā',    surcharge: 0   },
    travel:     { label: 'Ceļošana (>30km)', surcharge: 50 },
  },
  addons: {
    retouch_5:  { label: '5 foto retušs',          price: 30  },
    retouch_all:{ label: 'Pilna retušs (visas)',    price: 120 },
    extra_hour: { label: 'Papildu stunda',          price: 80  },
    second_photographer: { label: 'Otrais fotogs', price: 200 },
    drone:      { label: 'Drons',                  price: 150 },
    express:    { label: 'Ekspres (24h piegāde)',   price: 80  },
  },
  vat_rate: 0.21,  // 21% PVN (izslēgt ja nav PVN maksātājs)
};

function calculatePrice(selection) {
  const type     = PRICING.session_types[selection.session_type];
  const dur      = PRICING.duration[selection.duration];
  const loc      = PRICING.location[selection.location];
  const addonSum = selection.addons.reduce((sum, key) => sum + PRICING.addons[key].price, 0);

  const subtotal = (type.base * dur.multiplier) + loc.surcharge + addonSum;
  const vat      = subtotal * PRICING.vat_rate;
  const total    = subtotal + vat;

  return { subtotal, vat, total };
}

// Pievienot event listeners visiem input/select elementiem
document.querySelectorAll('[data-price-field]').forEach(el => {
  el.addEventListener('change', updatePriceDisplay);
});

function updatePriceDisplay() {
  const selection = getFormSelection(); // nolasa formu
  const price = calculatePrice(selection);

  document.getElementById('price-subtotal').textContent = price.subtotal.toFixed(2) + ' €';
  document.getElementById('price-vat').textContent      = price.vat.toFixed(2) + ' €';
  document.getElementById('price-total').textContent    = price.total.toFixed(2) + ' €';
}
```

---

## Kalendārs — brīvo datumu sistēma

**Bibliotēka:** [Flatpickr](https://flatpickr.js.org/) — 16KB, nav dependency, iebūvēts LV lokalizācijas atbalsts

```html
<!-- CDN -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
<script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
<script src="https://cdn.jsdelivr.net/npm/flatpickr/dist/l10n/lv.js"></script>
```

```js
// Aizņemtie datumi no servera (GET /api/blocked-dates)
fetch('/api/blocked-dates')
  .then(r => r.json())
  .then(blocked => {
    flatpickr('#session-date', {
      locale: 'lv',
      minDate: 'today',
      disable: blocked,        // ['2024-06-15', '2024-06-20', ...]
      dateFormat: 'Y-m-d',
      disableMobile: false,
      onChange: (dates) => loadTimeSlots(dates[0]),
    });
  });

// Pēc datuma izvēles → ielādē pieejamās laika nišas
async function loadTimeSlots(date) {
  const dateStr = date.toISOString().split('T')[0];
  const res = await fetch(`/api/time-slots?date=${dateStr}`);
  const slots = await res.json();

  const container = document.getElementById('time-slots');
  container.innerHTML = slots.map(s =>
    `<button type="button" class="time-slot ${s.available ? '' : 'disabled'}"
      data-time="${s.time}" ${s.available ? '' : 'disabled'}>
      ${s.label}
    </button>`
  ).join('');
}
```

```js
// server: GET /api/blocked-dates
app.get('/api/blocked-dates', async (req, res) => {
  const rows = await db.query('SELECT date FROM blocked_dates WHERE date >= NOW()');
  res.json(rows.map(r => r.date.toISOString().split('T')[0]));
});

// server: GET /api/time-slots?date=2024-06-15
app.get('/api/time-slots', async (req, res) => {
  const { date } = req.query;
  // Pārbaud vai slots jau aizņemts
  const booked = await db.query(
    'SELECT session_time FROM bookings WHERE session_date = $1 AND status != $2',
    [date, 'cancelled']
  );
  const bookedTimes = booked.map(r => r.session_time);

  const allSlots = [
    { time: '09:00', label: 'Rīts (09:00)' },
    { time: '12:00', label: 'Pusdienas (12:00)' },
    { time: '15:00', label: 'Pēcpusdiena (15:00)' },
    { time: '18:00', label: 'Vakars (18:00)' },
  ];

  res.json(allSlots.map(s => ({
    ...s,
    available: !bookedTimes.includes(s.time),
  })));
});
```

---

## PDF piedāvājums — klientam (frontend jsPDF)

PDF tiek ģenerēts **tieši pārlūkā** — bez servera, bez apmaksas apstiprinājuma. Klients var lejupielādēt pirms nosūtīšanas.

```html
<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"></script>
```

```js
function generateQuotePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const selection = getFormSelection();
  const price = calculatePrice(selection);
  const ref = 'PH-' + Date.now().toString(36).toUpperCase();

  // Header
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('[FOTOGRĀFA VĀRDS / STUDIJA]', 20, 25);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100);
  doc.text('[e-pasts] · [tālrunis] · [mājaslapa]', 20, 33);

  // Atsauce + datums
  doc.setTextColor(0);
  doc.setFontSize(10);
  doc.text(`Piedāvājums: ${ref}`, 20, 45);
  doc.text(`Datums: ${new Date().toLocaleDateString('lv')}`, 20, 52);

  // Klienta dati
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Klients', 20, 65);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(document.getElementById('client-name').value || '—', 20, 72);
  doc.text(document.getElementById('client-email').value || '—', 20, 78);

  // Sesijas detaļas
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Sesijas detaļas', 20, 92);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  const details = [
    ['Sesijas tips', PRICING.session_types[selection.session_type]?.label],
    ['Ilgums',       PRICING.duration[selection.duration]?.label],
    ['Datums',       selection.date || '—'],
    ['Laiks',        selection.time || '—'],
    ['Atrašanās vieta', PRICING.location[selection.location]?.label],
  ];
  details.forEach(([label, val], i) => {
    doc.text(`${label}:`, 20, 100 + i * 7);
    doc.text(val || '—', 80, 100 + i * 7);
  });

  // Cenu sadalījums
  let y = 145;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Cenu aprēķins', 20, y); y += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  doc.text('Bāzes cena:', 20, y);
  doc.text((PRICING.session_types[selection.session_type]?.base || 0) + ' €', 150, y, { align: 'right' });
  y += 7;

  selection.addons.forEach(key => {
    const addon = PRICING.addons[key];
    if (addon) {
      doc.text(addon.label + ':', 20, y);
      doc.text(addon.price + ' €', 150, y, { align: 'right' });
      y += 7;
    }
  });

  doc.line(20, y, 150, y); y += 6;
  doc.text('Bez PVN:', 20, y);
  doc.text(price.subtotal.toFixed(2) + ' €', 150, y, { align: 'right' }); y += 7;
  doc.text('PVN 21%:', 20, y);
  doc.text(price.vat.toFixed(2) + ' €', 150, y, { align: 'right' }); y += 7;

  doc.setFont('helvetica', 'bold');
  doc.text('KOPĀ:', 20, y);
  doc.text(price.total.toFixed(2) + ' €', 150, y, { align: 'right' }); y += 15;

  // Piezīme
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text('Šis ir informatīvs piedāvājums. Rezervācija tiks apstiprināta pēc fotogrāfa atbildes.', 20, y);

  doc.save(`sesija-piedavajums-${ref}.pdf`);
}
```

---

## Rēķina ģenerēšana

→ **Universālais modulis:** [`tech/invoice_generation.md`](../tech/invoice_generation.md)

Visa implementācija (`invoice.config.js` + `invoice-generator.js` + DB sequence + lietošanas piemēri) atrodas universālajā tech modulī. Tas darbojas ar jebkuru projekta tipu — e-commerce, pakalpojumiem, SaaS. Šeit tikai fotogrāfa projekta specifiskā adaptācija.

### Fotogrāfa adaptācija — `buildItems(booking)`

Universālā `generateInvoicePDF(recipient, items, price, invoice_number)` izsaukumam nepieciešams sagatavot `recipient` un `items`. Šī ir **vienīgā projekta specifiskā daļa**:

```js
// Sagatavo recipient no booking datiem
function buildRecipient(booking) {
  return {
    name:    booking.client_name,
    company: booking.client_company || null,
    reg_nr:  booking.client_reg_nr  || null,
    vat_nr:  booking.client_vat_nr  || null,
    address: booking.client_address || null,
    email:   booking.client_email,
  };
}

// Sagatavo rēķina rindas no booking + PRICING konfigurācijas
function buildItems(booking) {
  const items = [];

  const sessionType = PRICING.session_types[booking.session_type];
  const duration    = PRICING.duration[booking.duration];

  items.push({
    description: `${sessionType.label} — ${duration.label}`,
    qty:        1,
    unit_price: sessionType.base * duration.multiplier,
    total:      sessionType.base * duration.multiplier,
  });

  const loc = PRICING.location[booking.location_type];
  if (loc?.surcharge > 0) {
    items.push({ description: `${loc.label} (ceļa maksa)`, qty: 1, unit_price: loc.surcharge, total: loc.surcharge });
  }

  const addons = Array.isArray(booking.addons) ? booking.addons : JSON.parse(booking.addons || '[]');
  addons.forEach(key => {
    const addon = PRICING.addons[key];
    if (addon) items.push({ description: addon.label, qty: 1, unit_price: addon.price, total: addon.price });
  });

  return items;
}
```

Integrācija `POST /api/booking` apstrādātājā:

```js
const { generateInvoicePDF } = require('./utils/invoice-generator');

// POST /api/booking iekšienē, pēc DB saglabāšanas:
const recipient  = buildRecipient(booking);
const items      = buildItems(booking);
const invoicePDF = await generateInvoicePDF(recipient, items, serverPrice, invoice_number);
// → pievienot e-pasta pielikumam (skat. nodaļu zemāk)
```

---

## Pieteikuma nosūtīšana + e-pasts fotografam

```js
// POST /api/booking
const { generateInvoicePDF } = require('./utils/invoice-generator');

app.post('/api/booking', async (req, res) => {
  const {
    session_type, duration, location, date, time, addons,
    client_name, client_email, client_phone, notes,
    // Rēķina rekvizīti (visi optional — privātpersonai nav vajadzīgi)
    client_company, client_reg_nr, client_vat_nr, client_address,
  } = req.body;

  // Whitelist validācija
  const validTypes = ['portrait','wedding','corporate','event','family'];
  if (!validTypes.includes(session_type)) return res.status(400).json({ error: 'Invalid session_type' });

  // Pārbaud vai datums/laiks nav aizņemts
  const conflict = await db.query(
    'SELECT id FROM bookings WHERE session_date = $1 AND session_time = $2 AND status != $3',
    [date, time, 'cancelled']
  );
  if (conflict.length > 0) return res.status(409).json({ error: 'Šis laiks ir aizņemts' });

  // Cena servera pusē (neuzticies client-side summai)
  const serverPrice = calculatePrice({ session_type, duration, location, addons });

  // Nākamais rēķina numurs — atomic, race-condition safe
  const numRow = await db.query('SELECT nextval(\'invoice_seq\') AS num');
  const invoice_number = Number(numRow[0].num);

  // Saglabā booking DB
  const booking_ref = 'PH-' + Date.now().toString(36).toUpperCase();
  const booking = {
    booking_ref, client_name, client_email, client_phone,
    client_company: client_company || null,
    client_reg_nr:  client_reg_nr  || null,
    client_vat_nr:  client_vat_nr  || null,
    client_address: client_address || null,
    session_type, session_date: date, session_time: time,
    duration, location_type: location,
    addons: JSON.stringify(addons),
    calculated_price: serverPrice.total,
    invoice_number, notes,
  };

  await db.query(`
    INSERT INTO bookings
    (booking_ref, client_name, client_email, client_phone,
     client_company, client_reg_nr, client_vat_nr, client_address,
     session_type, session_date, session_time, duration, location_type,
     addons, calculated_price, invoice_number, notes)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
  `, Object.values(booking));

  // Ģenerē rēķina PDF (server-side, PDFKit)
  const invoicePDF = await generateInvoicePDF(booking, invoice_number, serverPrice);

  // E-pasts fotografam ar rēķinu kā pielikumu
  await sendBookingEmail({
    to: process.env.PHOTOGRAPHER_EMAIL,
    subject: `Jauns pieteikums: ${booking_ref} — ${client_name}`,
    booking, price: serverPrice,
    attachment: { filename: `rekins-${booking_ref}.pdf`, content: invoicePDF },
  });

  // Apstiprinājums klientam (bez rēķina — tikai booking_ref)
  await sendConfirmationEmail({ to: client_email, booking_ref, client_name, session_type, date, time, price: serverPrice });

  res.json({ success: true, booking_ref });
});
```

```js
// E-pasts fotografam ar rēķinu kā pielikumu
async function sendBookingEmail({ to, subject, booking, price, attachment }) {
  const b = booking;
  const addonList = JSON.parse(b.addons || '[]').map(k => PRICING.addons[k]?.label).join(', ') || '—';
  const cfg = require('./config/invoice.config');
  const invoice_nr = `${cfg.invoice.prefix}-${b.invoice_number}`;

  await mailer.sendMail({
    from:    process.env.EMAIL_FROM,
    to,
    subject,
    html: `
      <h2>Jauns sesijas pieteikums</h2>
      <p><strong>Ref:</strong> ${b.booking_ref} &nbsp;|&nbsp; <strong>Rēķins:</strong> ${invoice_nr}</p>
      <hr>
      <h3>Klients</h3>
      <table>
        <tr><td>Vārds</td><td>${b.client_name}</td></tr>
        <tr><td>E-pasts</td><td>${b.client_email}</td></tr>
        <tr><td>Tālrunis</td><td>${b.client_phone || '—'}</td></tr>
        ${b.client_company ? `<tr><td>Uzņēmums</td><td>${b.client_company}</td></tr>` : ''}
        ${b.client_reg_nr  ? `<tr><td>Reģ. nr</td><td>${b.client_reg_nr}</td></tr>`  : ''}
        ${b.client_vat_nr  ? `<tr><td>PVN nr</td><td>${b.client_vat_nr}</td></tr>`   : ''}
        ${b.client_address ? `<tr><td>Adrese</td><td>${b.client_address}</td></tr>`  : ''}
      </table>
      <h3>Sesija</h3>
      <table>
        <tr><td>Tips</td><td>${b.session_type}</td></tr>
        <tr><td>Datums</td><td>${b.session_date} ${b.session_time}</td></tr>
        <tr><td>Ilgums</td><td>${b.duration}</td></tr>
        <tr><td>Papildinājumi</td><td>${addonList}</td></tr>
        <tr><td>Piezīmes</td><td>${b.notes || '—'}</td></tr>
      </table>
      <h3>Cena</h3>
      <p>Bez PVN: ${price.subtotal.toFixed(2)} €<br>
         PVN: ${price.vat.toFixed(2)} €<br>
         <strong>Kopā: ${price.total.toFixed(2)} €</strong></p>
      <p>📎 Rēķins pievienots kā PDF pielikums.</p>
      <p><a href="${process.env.APP_URL}/admin/bookings/${b.booking_ref}">Apskatīt admin panelī →</a></p>
    `,
    attachments: [
      { filename: attachment.filename, content: attachment.content, contentType: 'application/pdf' }
    ],
  });
}
```

---

## DB shēma

```sql
-- Rēķina numuru secība (atomic, race-condition safe)
-- start_number no invoice.config.js → start_number - 1 (jo nextval atdod nākamo)
CREATE SEQUENCE invoice_seq START 1001;

-- Pieteikumi
CREATE TABLE bookings (
  id               SERIAL PRIMARY KEY,
  booking_ref      VARCHAR(20) UNIQUE NOT NULL,

  -- Klienta pamata dati
  client_name      VARCHAR(100) NOT NULL,
  client_email     VARCHAR(255) NOT NULL,
  client_phone     VARCHAR(30),

  -- Klienta rēķina rekvizīti (visi optional — privātpersonai tukši)
  client_company   VARCHAR(150),
  client_reg_nr    VARCHAR(30),
  client_vat_nr    VARCHAR(30),
  client_address   TEXT,

  -- Sesijas dati
  session_type     VARCHAR(50) NOT NULL,
  session_date     DATE NOT NULL,
  session_time     VARCHAR(10) NOT NULL,
  duration         VARCHAR(20) NOT NULL,
  location_type    VARCHAR(50),
  addons           JSONB DEFAULT '[]',

  -- Cena un rēķins
  calculated_price DECIMAL(10,2),
  invoice_number   INT,           -- no invoice_seq, saglabāts atsaucei

  -- Statuss un piezīmes
  notes            TEXT,
  status           VARCHAR(20) DEFAULT 'pending',  -- pending / confirmed / cancelled
  admin_notes      TEXT,
  created_at       TIMESTAMP DEFAULT NOW()
);

-- Fotogrāfa brīvdienas / bloķētie datumi
CREATE TABLE blocked_dates (
  id          SERIAL PRIMARY KEY,
  date        DATE NOT NULL,
  time_slot   VARCHAR(10),  -- NULL = visa diena bloķēta
  reason      VARCHAR(100)
);

CREATE INDEX idx_bookings_date ON bookings(session_date, session_time);
CREATE INDEX idx_blocked_dates_date ON blocked_dates(date);
```

---

## Admin panelis — minimums

```js
// GET /admin/bookings — saraksts
app.get('/admin/bookings', requireAuth, async (req, res) => {
  const bookings = await db.query(
    'SELECT * FROM bookings ORDER BY session_date ASC, created_at DESC'
  );
  res.json(bookings);
});

// PATCH /admin/bookings/:ref — apstiprināt / atcelt
app.patch('/admin/bookings/:ref', requireAuth, async (req, res) => {
  const { status, admin_notes } = req.body;
  const valid = ['confirmed', 'cancelled', 'pending'];
  if (!valid.includes(status)) return res.status(400).json({ error: 'Invalid status' });

  await db.query(
    'UPDATE bookings SET status = $1, admin_notes = $2 WHERE booking_ref = $3',
    [status, admin_notes, req.params.ref]
  );

  // Ja apstiprināts → e-pasts klientam
  if (status === 'confirmed') {
    const booking = await db.query('SELECT * FROM bookings WHERE booking_ref = $1', [req.params.ref]);
    await sendConfirmedEmail(booking[0]);
  }

  res.json({ success: true });
});

// POST /admin/blocked-dates — bloķēt datumu
app.post('/admin/blocked-dates', requireAuth, async (req, res) => {
  const { date, time_slot, reason } = req.body;
  await db.query('INSERT INTO blocked_dates (date, time_slot, reason) VALUES ($1, $2, $3)',
    [date, time_slot || null, reason || null]);
  res.json({ success: true });
});
```

---

## Kombinācija ar photographer_gallery.md

Ja fotogs izmanto ABUS moduļus (booking + gallery):

```
1. Klients aizpilda booking formu → saņem booking_ref
2. Fotogs veic sesiju
3. Fotogs augšupielādē bildes → izveido galēriju ar CLIENT_EMAIL
4. Klients saņem galērijas saiti → izvēlas bildes → maksā
   (photographer_gallery.md flow)
```

```sql
-- Saistīt booking ar gallery
ALTER TABLE galleries ADD COLUMN booking_ref VARCHAR(20) REFERENCES bookings(booking_ref);
```

---

## Constraints un ierobežojumi

- **Frontend PDF** (jsPDF) — informatīvs piedāvājums, nav saistošs juridisks dokuments
- **Server PDF** (PDFKit) — rēķins fotografam, satur rekvizītus no `invoice.config.js`
- Cena tiek aprēķināta no jauna servera pusē — **neuzticies `req.body.price`**
- `invoice_seq` PostgreSQL sequence garantē unikālus numurus pat paralēlu pieteikumu gadījumā
- Klienta rekvizītu lauki formā — optional; privātpersonām tikai vārds + e-pasts
- Pieteikums ≠ rezervācija — tikai pēc fotoga apstiprinājuma
- `invoice.config.js` maina tikai izstrādātājs — nav admin paneļa UI (vienkāršība > funkcijas)
- Ja vajag tiešu maksājumu (depozīts) → pievienot `payment_integration.md` moduļi

---

## Claude promts koda ģenerēšanai

```
Izveido fotogrāfa sesiju booking sistēmu.

Tech stack: Node.js + Express + PostgreSQL
Frontend: Vanilla JS (bez frameworka)

Ietver:
1. Sesiju konfigurators ar PRICING objektu (session_types, duration, location, addons)
2. Flatpickr kalendārs ar brīvo datumu ielādi no /api/blocked-dates
3. Laika nišu izvēle pēc datuma (no /api/time-slots?date=)
4. Reāllaikā atjaunojams cenu kalkulators (#price-total elements)
5. Klienta rēķina rekvizītu lauki formā (uzņēmums, reģ. nr, PVN nr, adrese — visi optional)
6. jsPDF informatīvs piedāvājums klientam (frontend, pirms nosūtīšanas)
7. POST /api/booking ar server-side cenu validāciju + DB saglabāšanu
8. Rēķina PDF ģenerēšana (server-side, PDFKit) — invoice.config.js + invoice_seq (skat. tech/invoice_generation.md)
9. E-pasta paziņojums fotogrāfam ar rēķinu PDF kā pielikumu
10. Apstiprinājuma e-pasts klientam
11. DB shēma: bookings + blocked_dates tabulas

Cenas konfigurācija: [IEVIETOT PRICING objektu ar klienta cenām]
Fotoga e-pasts: process.env.PHOTOGRAPHER_EMAIL
```
