<?php
/**
 * AIOS DEVELOP — Rēķina ģenerators
 * /admin/invoice.php?slug=projekts-slug
 * Izdrukājams HTML → PDF (Ctrl+P / ⌘+P → Saglabāt kā PDF)
 */

define('SESSION_NAME', 'aios_admin');
define('ADMIN_PASSWORD', getenv('ADMIN_PASSWORD') ?: 'change-me');

require_once '../api/db.php';

session_name(SESSION_NAME);
session_start();

if (!isset($_SESSION['aios_admin_ok']) || $_SESSION['aios_admin_ok'] !== true) {
    http_response_code(403);
    die('Piekļuve liegta. <a href="index.php">Ienākt</a>');
}

$slug = preg_replace('/[^a-z0-9\-]/', '', $_GET['slug'] ?? '');
if (!$slug) { die('Nav slug parametra.'); }

// ── Ielādē datus ─────────────────────────────────────────────────
try {
    $pdo = db_connect();

    // Projekts
    $row = $pdo->prepare("SELECT id, blueprint, created_at FROM aios_projects WHERE slug = ? LIMIT 1");
    $row->execute([$slug]);
    $project = $row->fetch(PDO::FETCH_ASSOC);
    if (!$project) { die("Projekts '{$slug}' nav atrasts."); }

    $bp      = json_decode($project['blueprint'], true) ?? [];
    $proj_id = (int)$project['id'];

    // Rekvizīti
    $rekv_keys = "('rekv_company','rekv_reg_nr','rekv_pvn_nr','rekv_address','rekv_bank','rekv_iban','rekv_swift','sig_name','sig_email','sig_phone','sig_web_url')";
    $settings  = $pdo->query("SELECT setting_key, setting_value FROM aios_settings WHERE setting_key IN {$rekv_keys}")->fetchAll(PDO::FETCH_KEY_PAIR);

} catch (PDOException $e) {
    die('DB kļūda: ' . htmlspecialchars($e->getMessage()));
}

// ── Datu ekstrakcija no blueprint ─────────────────────────────────
$meta    = $bp['PROJECT_META'] ?? [];
$contact = $bp['CONTACT']      ?? [];
$price   = $bp['PRICE_BREAKDOWN'] ?? [];

$proj_name    = $meta['name']   ?? $slug;
$client_name  = $contact['C1'] ?? $meta['client'] ?? '—';
$client_email = $contact['C2'] ?? $meta['email']  ?? '';
$client_phone = $contact['C3'] ?? '';
$client_org   = $meta['company'] ?? '';

$total_eur    = $price['total'] ?? 0;
$price_tier   = $price['tier']  ?? '';
$price_note   = $price['note']  ?? '';

// Servisu saraksts — no PRICE_BREAKDOWN.lines vai PROJECT_META.types
$lines = [];
if (!empty($price['lines']) && is_array($price['lines'])) {
    foreach ($price['lines'] as $line) {
        $lines[] = [
            'desc'  => $line['label'] ?? $line['name'] ?? '—',
            'qty'   => $line['qty']   ?? 1,
            'price' => $line['price'] ?? $line['total'] ?? 0,
        ];
    }
}
// Fallback — viena rinda no kopējās cenas
if (empty($lines) && $total_eur > 0) {
    $types_raw = $meta['types'] ?? [];
    if (is_string($types_raw)) $types_raw = [$types_raw];
    $service_desc = !empty($types_raw)
        ? implode(' + ', array_map('ucfirst', $types_raw)) . ' — tīmekļa izstrāde'
        : 'Tīmekļa izstrāde · ' . $proj_name;
    $lines[] = ['desc' => $service_desc, 'qty' => 1, 'price' => $total_eur];
}

// ── Rēķina numurs + datums ────────────────────────────────────────
$invoice_year = date('Y', strtotime($project['created_at']));
$invoice_num  = $invoice_year . '-' . str_pad($proj_id, 3, '0', STR_PAD_LEFT);
$invoice_date = date('d.m.Y');
$due_date     = date('d.m.Y', strtotime('+30 days'));

// ── Rekvizīti ─────────────────────────────────────────────────────
$r_company = $settings['rekv_company'] ?? 'DEVBERG';
$r_reg     = $settings['rekv_reg_nr']  ?? '';
$r_pvn     = $settings['rekv_pvn_nr']  ?? '';
$r_address = $settings['rekv_address'] ?? '';
$r_bank    = $settings['rekv_bank']    ?? '';
$r_iban    = $settings['rekv_iban']    ?? '';
$r_swift   = $settings['rekv_swift']   ?? '';
$r_email   = $settings['sig_email']    ?? '';
$r_phone   = $settings['sig_phone']    ?? '';
$r_web     = $settings['sig_web_url']  ?? '';
$r_name    = $settings['sig_name']     ?? '';

// ── Aprēķini ──────────────────────────────────────────────────────
$subtotal = array_sum(array_map(fn($l) => $l['qty'] * $l['price'], $lines));
$pvn_pct  = !empty($r_pvn) ? 21 : 0;    // PVN 21% ja PVN maksātājs
$pvn_eur  = round($subtotal * $pvn_pct / 100, 2);
$total    = round($subtotal + $pvn_eur, 2);

function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES); }
function eur(float $v): string { return number_format($v, 2, ',', ' ') . ' €'; }
?>
<!DOCTYPE html>
<html lang="lv">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Rēķins <?= h($invoice_num) ?> · <?= h($proj_name) ?></title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Helvetica Neue', Arial, sans-serif;
    font-size: 13px;
    color: #1A1C1E;
    background: #fff;
    padding: 48px;
    max-width: 800px;
    margin: 0 auto;
  }

  /* Print: fill page */
  @page { size: A4; margin: 20mm; }
  @media print {
    body { padding: 0; max-width: none; }
    .no-print { display: none !important; }
    .page-break { page-break-before: always; }
  }

  /* Print button */
  .no-print {
    position: fixed;
    top: 24px; right: 24px;
    display: flex; gap: 8px;
  }
  .btn {
    background: #1A1C1E;
    color: #fff;
    border: none;
    padding: 9px 18px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border-radius: 0;
    text-decoration: none;
    display: inline-block;
  }
  .btn.outline {
    background: none;
    color: #1A1C1E;
    border: 1px solid #C8C8CC;
  }

  /* Header */
  .inv-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 48px;
    padding-bottom: 28px;
    border-bottom: 2px solid #1A1C1E;
  }
  .inv-logo {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: #1A1C1E;
  }
  .inv-logo span { color: #3D5C3A; }
  .inv-title-block { text-align: right; }
  .inv-title {
    font-size: 28px;
    font-weight: 300;
    letter-spacing: -0.03em;
    color: #1A1C1E;
    text-transform: uppercase;
  }
  .inv-num {
    font-size: 13px;
    color: #6E6E73;
    margin-top: 4px;
    font-family: monospace;
    letter-spacing: 0.05em;
  }

  /* Parties */
  .parties {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    margin-bottom: 40px;
  }
  .party-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #6E6E73;
    margin-bottom: 10px;
  }
  .party-name {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 6px;
    color: #1A1C1E;
  }
  .party-detail {
    font-size: 12px;
    color: #3A3A3C;
    line-height: 1.7;
  }

  /* Dates */
  .inv-dates {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    background: #F5F5F7;
    padding: 16px 20px;
    margin-bottom: 36px;
  }
  .date-cell label {
    display: block;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #6E6E73;
    margin-bottom: 4px;
  }
  .date-cell span {
    font-size: 13px;
    font-weight: 600;
    color: #1A1C1E;
    font-family: monospace;
  }

  /* Services table */
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 24px;
  }
  thead tr {
    border-bottom: 1.5px solid #1A1C1E;
  }
  th {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #6E6E73;
    padding: 8px 0 10px;
    text-align: left;
  }
  th:last-child, td:last-child { text-align: right; }
  th:nth-child(2), td:nth-child(2) { text-align: center; width: 60px; }
  th:nth-child(3), td:nth-child(3) { text-align: right; width: 110px; }
  td {
    padding: 14px 0;
    border-bottom: 1px solid #E5E5EA;
    font-size: 13px;
    color: #1A1C1E;
    vertical-align: top;
  }
  td .desc-sub {
    font-size: 11px;
    color: #6E6E73;
    margin-top: 3px;
  }

  /* Totals */
  .totals {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 40px;
  }
  .totals-box {
    width: 260px;
  }
  .total-row {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    font-size: 13px;
    border-bottom: 1px solid #E5E5EA;
    color: #3A3A3C;
  }
  .total-row.grand {
    border-bottom: none;
    border-top: 2px solid #1A1C1E;
    margin-top: 4px;
    padding-top: 10px;
    font-size: 16px;
    font-weight: 700;
    color: #1A1C1E;
  }

  /* Payment details */
  .payment-box {
    background: #F5F5F7;
    padding: 20px 24px;
    margin-bottom: 40px;
  }
  .payment-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #6E6E73;
    margin-bottom: 12px;
  }
  .payment-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 24px;
    font-size: 12px;
  }
  .payment-grid dt { color: #6E6E73; }
  .payment-grid dd { color: #1A1C1E; font-weight: 600; font-family: monospace; }

  /* Note */
  .inv-note {
    font-size: 11px;
    color: #6E6E73;
    line-height: 1.6;
    border-top: 1px solid #E5E5EA;
    padding-top: 20px;
  }

  /* Footer */
  .inv-footer {
    margin-top: 48px;
    padding-top: 16px;
    border-top: 1px solid #E5E5EA;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    font-size: 11px;
    color: #6E6E73;
  }
</style>
</head>
<body>

<!-- Print controls -->
<div class="no-print">
  <button class="btn" onclick="window.print()">Drukāt / PDF</button>
  <a class="btn outline" href="index.php">← Atpakaļ</a>
</div>

<!-- Invoice header -->
<div class="inv-header">
  <div>
    <div class="inv-logo"><?= h($r_company) ?: 'DEVBERG' ?></div>
    <?php if ($r_name && $r_name !== $r_company): ?>
      <div style="font-size:12px;color:#6E6E73;margin-top:4px;"><?= h($r_name) ?></div>
    <?php endif; ?>
  </div>
  <div class="inv-title-block">
    <div class="inv-title">Rēķins</div>
    <div class="inv-num"># <?= h($invoice_num) ?></div>
  </div>
</div>

<!-- Parties -->
<div class="parties">
  <div>
    <div class="party-label">Pakalpojuma sniedzējs</div>
    <div class="party-name"><?= h($r_company) ?></div>
    <div class="party-detail">
      <?php if ($r_reg):     ?><?= h($r_reg) ?><br><?php endif; ?>
      <?php if ($r_pvn):     ?>PVN: <?= h($r_pvn) ?><br><?php endif; ?>
      <?php if ($r_address): ?><?= h($r_address) ?><br><?php endif; ?>
      <?php if ($r_email):   ?><?= h($r_email) ?><br><?php endif; ?>
      <?php if ($r_phone):   ?><?= h($r_phone) ?><br><?php endif; ?>
      <?php if ($r_web):     ?><?= h($r_web) ?><?php endif; ?>
    </div>
  </div>
  <div>
    <div class="party-label">Pasūtītājs</div>
    <div class="party-name"><?= h($client_name) ?></div>
    <div class="party-detail">
      <?php if ($client_org):   ?><?= h($client_org) ?><br><?php endif; ?>
      <?php if ($client_email): ?><?= h($client_email) ?><br><?php endif; ?>
      <?php if ($client_phone): ?><?= h($client_phone) ?><?php endif; ?>
    </div>
  </div>
</div>

<!-- Dates -->
<div class="inv-dates">
  <div class="date-cell">
    <label>Rēķina datums</label>
    <span><?= $invoice_date ?></span>
  </div>
  <div class="date-cell">
    <label>Apmaksas termiņš</label>
    <span><?= $due_date ?></span>
  </div>
  <div class="date-cell">
    <label>Projekts</label>
    <span><?= h($slug) ?></span>
  </div>
</div>

<!-- Services table -->
<table>
  <thead>
    <tr>
      <th>Pakalpojums / Darba apraksts</th>
      <th>Daudzums</th>
      <th>Summa</th>
      <th>Kopā</th>
    </tr>
  </thead>
  <tbody>
    <?php foreach ($lines as $line): ?>
    <tr>
      <td>
        <?= h($line['desc']) ?>
        <?php if ($price_note): ?>
          <div class="desc-sub"><?= h($price_note) ?></div>
        <?php endif; ?>
      </td>
      <td style="text-align:center;"><?= (int)$line['qty'] ?></td>
      <td style="text-align:right;"><?= eur($line['price']) ?></td>
      <td style="text-align:right;"><?= eur($line['qty'] * $line['price']) ?></td>
    </tr>
    <?php endforeach; ?>
  </tbody>
</table>

<!-- Totals -->
<div class="totals">
  <div class="totals-box">
    <div class="total-row">
      <span>Starpsumma</span>
      <span><?= eur($subtotal) ?></span>
    </div>
    <?php if ($pvn_pct > 0): ?>
    <div class="total-row">
      <span>PVN <?= $pvn_pct ?>%</span>
      <span><?= eur($pvn_eur) ?></span>
    </div>
    <?php else: ?>
    <div class="total-row">
      <span style="color:#6E6E73;font-size:11px;">PVN nav piemērojams</span>
      <span>—</span>
    </div>
    <?php endif; ?>
    <div class="total-row grand">
      <span>Apmaksai</span>
      <span><?= eur($total) ?></span>
    </div>
  </div>
</div>

<!-- Payment details -->
<?php if ($r_iban): ?>
<div class="payment-box">
  <div class="payment-label">Maksājuma rekvizīti</div>
  <dl class="payment-grid">
    <dt>Saņēmējs</dt>      <dd><?= h($r_company) ?></dd>
    <?php if ($r_bank): ?>
    <dt>Banka</dt>         <dd><?= h($r_bank) ?></dd>
    <?php endif; ?>
    <dt>IBAN</dt>          <dd><?= h($r_iban) ?></dd>
    <?php if ($r_swift): ?>
    <dt>BIC/SWIFT</dt>     <dd><?= h($r_swift) ?></dd>
    <?php endif; ?>
    <dt>Mērķis</dt>        <dd>Rēķins <?= h($invoice_num) ?></dd>
    <dt>Summa</dt>         <dd><?= eur($total) ?></dd>
  </dl>
</div>
<?php endif; ?>

<!-- Note -->
<div class="inv-note">
  Lūdzam veikt maksājumu <?= $due_date ?> vai agrāk, norādot maksājuma mērķī rēķina numuru <strong><?= h($invoice_num) ?></strong>.
  <?php if (!$r_pvn): ?>
  Pakalpojums nav apliekams ar PVN (PVN reģistrācija nav veikta).
  <?php endif; ?>
</div>

<!-- Footer -->
<div class="inv-footer">
  <div>
    <?= h($r_company) ?>
    <?php if ($r_reg): ?> · Reģ. nr. <?= h($r_reg) ?><?php endif; ?>
    <?php if ($r_address): ?> · <?= h($r_address) ?><?php endif; ?>
  </div>
  <div><?= $invoice_date ?></div>
</div>

</body>
</html>
