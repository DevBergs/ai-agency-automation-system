<?php
/**
 * AIOS — Blueprint Form Handler
 * POST /api/form.php
 *
 * Saņem blueprint JSON no anketas, saglabā MySQL datubāzē
 * un nosūta e-pasta paziņojumu.
 */

require_once 'db.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

/* ─── Preflight (CORS) ─────────────────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

/* ─── Tikai POST ───────────────────────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

/* ─── KONFIGURĀCIJA ────────────────────────────────────────────── */
// Admin e-pasts — ielādē no DB, fallback uz hardcoded
define('ADMIN_EMAIL_FALLBACK', 'info@aios.lv');
define('FROM_EMAIL_FALLBACK',  'noreply@aios.lv');
define('MAX_BODY',    2 * 1024 * 1024);               // 2 MB limits

/* ─── Lasa request body ────────────────────────────────────────── */
$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY);

if (!$rawBody) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Empty request body']);
    exit;
}

$blueprint = json_decode($rawBody, true);

if ($blueprint === null || json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON: ' . json_last_error_msg()]);
    exit;
}

/* ─── Rate limiting (max 3 submit/stundā no viena IP) ──────────── */
$clientIp = substr($_SERVER['REMOTE_ADDR'] ?? '', 0, 45);
try {
    $rl_pdo  = db_connect();
    $rl_stmt = $rl_pdo->prepare(
        "SELECT COUNT(*) FROM aios_projects WHERE ip = :ip AND created_at > DATE_SUB(NOW(), INTERVAL 1 HOUR)"
    );
    $rl_stmt->execute([':ip' => $clientIp]);
    if ((int)$rl_stmt->fetchColumn() >= 3) {
        http_response_code(429);
        echo json_encode(['success' => false, 'error' => 'Pārāk daudz pieprasījumu. Mēģiniet vēlāk.'], JSON_UNESCAPED_UNICODE);
        exit;
    }
} catch (PDOException $e) {
    // Rate check kļūda — atļaujam cauri, neblokējam lietotāju
}

/* ─── Validācija ───────────────────────────────────────────────── */
$slug = $blueprint['PROJECT_META']['slug']
     ?? $blueprint['PROJECT_INFO']['slug']
     ?? null;

if (!$slug || !preg_match('/^[a-z0-9][a-z0-9\-]{1,60}$/', $slug)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid or missing project slug']);
    exit;
}

/* ─── Pievieno servera metadatus ───────────────────────────────── */
$blueprint['_server'] = [
    'received_at' => date('c'),
    'ip'          => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    'user_agent'  => substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 200),
];

$blueprintJson = json_encode($blueprint, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

/* ─── Saglabā MySQL datubāzē ───────────────────────────────────── */
try {
    $pdo  = db_connect();
    $stmt = $pdo->prepare(
        "INSERT INTO aios_projects (slug, blueprint, ip, user_agent)
         VALUES (:slug, :blueprint, :ip, :ua)
         ON DUPLICATE KEY UPDATE
           blueprint  = VALUES(blueprint),
           ip         = VALUES(ip),
           user_agent = VALUES(user_agent),
           updated_at = NOW()"
    );
    $stmt->execute([
        ':slug'      => $slug,
        ':blueprint' => $blueprintJson,
        ':ip'        => substr($_SERVER['REMOTE_ADDR'] ?? '', 0, 45),
        ':ua'        => substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 255),
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'DB kļūda: ' . $e->getMessage()]);
    exit;
}

/* ─── E-pasta paziņojums ───────────────────────────────────────── */
$clientName  = $blueprint['PROJECT_META']['client_name']
            ?? $blueprint['CLIENT']['name']
            ?? 'Nav norādīts';
$projectName = $blueprint['PROJECT_META']['name']
            ?? $blueprint['PROJECT_INFO']['name']
            ?? $slug;
$submittedAt = date('d.m.Y H:i');

define('DEFAULT_SIGNATURE_HTML',
    '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;font-size:12px;color:#555;">' .
    '<tr><td style="padding-bottom:2px;"><strong style="color:#1C1C1E;">Aivars Karlsbergs</strong></td></tr>' .
    '<tr><td style="color:#888;">DEVBERG · Tīmekļa izstrāde</td></tr>' .
    '<tr><td style="padding-top:4px;">' .
    '<a href="https://www.aios.lv" style="color:#3D5C3A;text-decoration:none;">aios.lv</a>' .
    ' &nbsp;·&nbsp; <a href="mailto:info@aios.lv" style="color:#3D5C3A;text-decoration:none;">info@aios.lv</a>' .
    '</td></tr></table>'
);

function aios_send_mail($to, $subject, $html_body, $from_name, $from_email, $attachments = []) {
    $boundary = '----=_AIOS_' . md5(uniqid(rand(), true));
    $headers  = "From: {$from_name} <{$from_email}>\r\n";
    $headers .= "Reply-To: {$from_email}\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";
    $headers .= "X-Mailer: AIOS-Engine\r\n";

    $body  = "--{$boundary}\r\n";
    $body .= "Content-Type: text/html; charset=utf-8\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($html_body)) . "\r\n";

    foreach ($attachments as $att) {
        $body .= "--{$boundary}\r\n";
        $body .= "Content-Type: {$att['mime']}; name=\"{$att['name']}\"\r\n";
        $body .= "Content-Disposition: attachment; filename=\"{$att['name']}\"\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $body .= chunk_split(base64_encode($att['data'])) . "\r\n";
    }
    $body .= "--{$boundary}--\r\n";

    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
}

function build_admin_email_html($blueprint, $slug, $submittedAt, $projectName, $clientName) {
    $type = htmlspecialchars(
        is_array($blueprint['PROJECT_TYPE'] ?? null)
            ? implode(', ', $blueprint['PROJECT_TYPE'])
            : ($blueprint['PROJECT_TYPE'] ?? ($blueprint['PROJECT_META']['type'] ?? '—')),
        ENT_QUOTES
    );
    $email   = htmlspecialchars($blueprint['PROJECT_META']['email'] ?? $blueprint['CLIENT']['email'] ?? '—', ENT_QUOTES);
    $phone   = htmlspecialchars($blueprint['PROJECT_META']['phone'] ?? $blueprint['CLIENT']['phone'] ?? '—', ENT_QUOTES);
    $goal    = htmlspecialchars($blueprint['PROJECT_META']['goal'] ?? ($blueprint['GOAL_MODEL']['main_goal'] ?? '—'), ENT_QUOTES);
    $deadline = htmlspecialchars($blueprint['PROJECT_SCOPE']['deadline'] ?? '—', ENT_QUOTES);
    $budget  = htmlspecialchars($blueprint['PROJECT_SCOPE']['budget'] ?? '—', ENT_QUOTES);

    return <<<HTML
<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
  body{font-family:Arial,sans-serif;font-size:13px;color:#1C1C1E;background:#F5F1EB;margin:0;padding:24px;}
  .card{background:#fff;max-width:560px;margin:0 auto;padding:28px 32px;border:1px solid #e5e5e5;}
  h1{font-size:18px;margin:0 0 4px;} .sub{color:#666;font-size:12px;margin:0 0 24px;}
  table{width:100%;border-collapse:collapse;font-size:12px;}
  td{padding:8px 10px;border-bottom:1px solid #f0f0f0;vertical-align:top;}
  td:first-child{color:#888;width:140px;font-weight:600;white-space:nowrap;}
  .badge{display:inline-block;padding:2px 8px;background:#1C1C1E;color:#fff;font-size:10px;letter-spacing:.05em;}
  .actions{margin-top:24px;padding-top:16px;border-top:1px solid #f0f0f0;}
  .btn{display:inline-block;padding:10px 20px;background:#1C1C1E;color:#fff;text-decoration:none;font-size:12px;font-weight:600;margin-right:8px;}
  .sig{margin-top:28px;padding-top:16px;border-top:1px solid #f0f0f0;font-size:11px;color:#999;}
</style></head><body>
<div class="card">
  <h1>📋 Jauns projekts</h1>
  <p class="sub">Iesniegts: {$submittedAt}</p>
  <table>
    <tr><td>Projekts</td><td><strong>{$projectName}</strong></td></tr>
    <tr><td>Slug</td><td><span class="badge">{$slug}</span></td></tr>
    <tr><td>Klients</td><td>{$clientName}</td></tr>
    <tr><td>E-pasts</td><td><a href="mailto:{$email}">{$email}</a></td></tr>
    <tr><td>Tālrunis</td><td>{$phone}</td></tr>
    <tr><td>Tips</td><td>{$type}</td></tr>
    <tr><td>Mērķis</td><td>{$goal}</td></tr>
    <tr><td>Termiņš</td><td>{$deadline}</td></tr>
    <tr><td>Budžets</td><td>{$budget}</td></tr>
  </table>
  <div class="actions">
    <a href="https://www.aios.lv/admin/" class="btn">Atvērt admin →</a>
  </div>
  <div class="sig">Blueprint JSON pievienots kā pielikums · AIOS Engine</div>
</div>
</body></html>
HTML;
}

// ─── Scope Engine (PHP) — orientējoša cenas aplēse ───────────────
function calculate_scope(array $bp): array {
    $score       = 0;
    $factors     = [];
    $addons      = [];
    $multipliers = [];

    $types   = (array)($bp['PROJECT_TYPE'] ?? []);
    $style   = (array)($bp['DESIGN_DIRECTION']['style']  ?? []);
    $extras  = (array)($bp['PROJECT_SCOPE']['extras']    ?? []);
    $ec      = $bp['ECOMMERCE_CONFIG'] ?? ['_active' => false];

    // Scope faktori
    if (array_intersect($types, ['saas_platforma', 'apmacibas_kurss'])) {
        $score += 2; $factors[] = 'Lielāks projekts (SaaS / apmācību platforma)';
    }
    if (!empty($ec['_active'])) {
        $score += 3; $factors[] = 'E-commerce aktīvs';
        // EC features count
        $ec_feat = 0;
        foreach (['catalog', 'payments', 'shipping', 'checkout', 'accounts', 'inventory'] as $f) {
            if (!empty($ec[$f]) && $ec[$f] !== []) $ec_feat++;
        }
        if (!empty($ec['subscriptions'])) $ec_feat++;
        if ($ec_feat > 3) { $score += 2; $factors[] = 'Daudz e-komercijas funkciju (>'.$ec_feat.')'; }
    }
    if (in_array('multilingual', $extras) || in_array('multi_lang', $extras)) {
        $score += 2; $factors[] = 'Daudzvalodu vietne';
    }
    if (in_array('luksusa_premium', $style) || in_array('luxury', $style)) {
        $score += 1; $factors[] = 'Premium vizuālais stils';
        $multipliers[] = ['name' => 'Premium dizains', 'factor' => 1.30, 'label' => '×1.30'];
    } elseif (array_intersect($style, ['radoss_eksperimentals', 'radoss', 'editorial'])) {
        $score += 1; $factors[] = 'Radošs / eksperimentāls stils';
        $multipliers[] = ['name' => 'Radošs dizains', 'factor' => 1.15, 'label' => '×1.15'];
    }

    // Tier
    if ($score >= 7)      $tier = 'Premium';
    elseif ($score >= 4)  $tier = 'Advanced';
    else                  $tier = 'Basic';

    $base_prices = ['Basic' => 800, 'Advanced' => 1400, 'Premium' => 2200];
    $base = $base_prices[$tier];

    // Addoni
    $addon_sum = 0;
    if (!empty($ec['_active'])) {
        $addons[]   = ['item' => 'E-commerce modulis (katalogs, grozs, maksājumi)', 'price' => 600];
        $addon_sum += 600;
    }
    if (in_array('multilingual', $extras) || in_array('multi_lang', $extras)) {
        $addons[]   = ['item' => 'Papildu valoda', 'price' => 300];
        $addon_sum += 300;
    }
    if (array_intersect($style, ['luksusa_premium', 'radoss_eksperimentals', 'radoss', 'luxury', 'editorial'])) {
        $addons[]   = ['item' => 'Custom animācijas', 'price' => 200];
        $addon_sum += 200;
    }
    $addons[]   = ['item' => 'Meklētājprogrammu optimizācija', 'price' => 200];
    $addon_sum += 200;

    $subtotal = $base + $addon_sum;

    // Multiplikatori
    $final_mult = 1.0;
    foreach ($multipliers as $m) $final_mult *= $m['factor'];
    $total    = (int) round($subtotal * $final_mult);
    $advance  = (int) round($total * 0.5);
    $delivery = $total - $advance;

    return compact('score','tier','base','addons','addon_sum','subtotal','multipliers','final_mult','total','advance','delivery','factors');
}

function scope_type_label(array $types): string {
    $map = [
        'fizisks_produkts'      => 'E-komercijas veikals (fiziskas preces)',
        'digitalais_produkts'   => 'Digitālā produkta mājaslapa',
        'pakalpojums_vienreizejs'=> 'Pakalpojumu mājaslapa',
        'pakalpojums_abonements'=> 'Pakalpojumu abonements / SaaS',
        'konsultacijas'         => 'Konsultāciju mājaslapa',
        'saas_platforma'        => 'SaaS platforma',
        'apmacibas_kurss'       => 'Apmācību kurss / platforma',
        'ios_native_app'        => 'iOS native aplikācija',
    ];
    $labels = [];
    foreach ($types as $t) {
        $labels[] = $map[$t] ?? $t;
    }
    return implode(', ', $labels) ?: '—';
}

function build_client_email_html(string $clientName, string $projectName, string $submittedAt, array $blueprint, string $signature): string {
    $safeClient  = htmlspecialchars($clientName,  ENT_QUOTES);
    $safeProject = htmlspecialchars($projectName, ENT_QUOTES);
    $sc          = calculate_scope($blueprint);
    $typeLabel   = htmlspecialchars(scope_type_label((array)($blueprint['PROJECT_TYPE'] ?? [])), ENT_QUOTES);

    // Cenu sadalījums HTML
    $addonRows = '';
    foreach ($sc['addons'] as $a) {
        $addonRows .= '<tr><td style="color:#555;padding:4px 0;">+ ' . htmlspecialchars($a['item'], ENT_QUOTES) . '</td>'
                    . '<td style="text-align:right;white-space:nowrap;padding:4px 0;">' . number_format($a['price'], 0, ',', ' ') . ' €</td></tr>';
    }
    $multRows = '';
    foreach ($sc['multipliers'] as $m) {
        $multRows .= '<tr><td style="color:#888;font-size:11px;padding:2px 0;">× ' . htmlspecialchars($m['name'], ENT_QUOTES) . '</td>'
                   . '<td style="text-align:right;color:#888;font-size:11px;padding:2px 0;">' . $m['label'] . '</td></tr>';
    }
    $fmtTotal    = number_format($sc['total'],    0, ',', ' ');
    $fmtBase     = number_format($sc['base'],     0, ',', ' ');
    $fmtAdvance  = number_format($sc['advance'],  0, ',', ' ');
    $fmtDelivery = number_format($sc['delivery'], 0, ',', ' ');
    $tier        = htmlspecialchars($sc['tier'], ENT_QUOTES);

    // EC line
    $ecLine = !empty($blueprint['ECOMMERCE_CONFIG']['_active'])
        ? '<li>E-commerce modulis (katalogs, grozs, maksājumu integrācija)</li>' : '';

    return <<<HTML
<!DOCTYPE html><html lang="lv"><head><meta charset="utf-8">
<style>
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:Arial,sans-serif;font-size:13px;color:#1C1C1E;background:#F5F1EB;padding:24px;}
  .card{background:#fff;max-width:560px;margin:0 auto;border:1px solid #ddd;}
  .hdr{padding:24px 28px 20px;border-bottom:3px solid #1C1C1E;}
  .hdr-title{font-size:20px;font-weight:700;letter-spacing:-.02em;margin-bottom:2px;}
  .hdr-sub{font-size:11px;color:#888;}
  .price-block{background:#1C1C1E;color:#fff;padding:20px 28px;}
  .price-label{font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-bottom:6px;}
  .price-amount{font-size:34px;font-weight:700;letter-spacing:-.03em;}
  .price-note{font-size:10px;color:rgba(255,255,255,.45);margin-top:4px;}
  .section{padding:18px 28px;border-bottom:1px solid #f0f0f0;}
  .sec-title{font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#aaa;margin-bottom:10px;}
  table.breakdown{width:100%;border-collapse:collapse;font-size:12px;}
  table.breakdown td{padding:4px 0;vertical-align:top;}
  .total-row td{font-weight:700;font-size:14px;border-top:1px solid #e5e5e5;padding-top:10px!important;margin-top:6px;}
  .pay-row td{font-size:11px;color:#888;padding:2px 0!important;}
  .included{list-style:none;font-size:12px;}
  .included li{padding:5px 0 5px 18px;position:relative;border-bottom:1px solid #fafafa;}
  .included li:last-child{border:none;}
  .included li::before{content:'✓';position:absolute;left:0;color:#3D5C3A;font-weight:700;}
  .steps{counter-reset:s;}
  .step{counter-increment:s;padding:8px 0 8px 34px;position:relative;font-size:12px;color:#333;border-bottom:1px solid #f5f5f5;}
  .step:last-child{border:none;}
  .step::before{content:counter(s);position:absolute;left:0;top:8px;width:22px;height:22px;background:#1C1C1E;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;border-radius:50%;}
  .cta-block{padding:20px 28px;}
  .btn{display:inline-block;padding:12px 22px;background:#1C1C1E;color:#fff;text-decoration:none;font-weight:700;font-size:13px;letter-spacing:.02em;}
  .validity{font-size:10px;color:#aaa;margin-top:10px;}
  .sig-block{padding:16px 28px;border-top:1px solid #f0f0f0;font-size:11px;color:#999;}
  a{color:#3D5C3A;}
</style></head><body>
<div class="card">

  <div class="hdr">
    <div class="hdr-title">Projekta kopsavilkums</div>
    <div class="hdr-sub">{$safeProject} &nbsp;·&nbsp; {$submittedAt}</div>
  </div>

  <div class="price-block">
    <div class="price-label">Orientējošās izmaksas</div>
    <div class="price-amount">~{$fmtTotal} €</div>
    <div class="price-note">Galīgā cena tiek apstiprināta pēc konsultācijas · ±10–15%</div>
  </div>

  <div class="section">
    <div class="sec-title">Cenu sadalījums · {$tier}</div>
    <table class="breakdown">
      <tr><td>Bāzes cena ({$tier})</td><td style="text-align:right;white-space:nowrap;">{$fmtBase} €</td></tr>
      {$addonRows}
      {$multRows}
      <tr class="total-row"><td>Kopā</td><td style="text-align:right;">~{$fmtTotal} €</td></tr>
      <tr class="pay-row"><td>50% avansā</td><td style="text-align:right;">{$fmtAdvance} €</td></tr>
      <tr class="pay-row"><td>50% pēc nodošanas</td><td style="text-align:right;">{$fmtDelivery} €</td></tr>
    </table>
  </div>

  <div class="section">
    <div class="sec-title">Projekta tips</div>
    <div style="font-size:12px;color:#333;">{$typeLabel}</div>
  </div>

  <div class="section">
    <div class="sec-title">Kas ir iekļauts</div>
    <ul class="included">
      <li>Stratēģiskā pozicionēšana un USP</li>
      <li>UX struktūra un konversijas funnel</li>
      <li>Konversijas teksti latviešu valodā</li>
      <li>UI dizains un vizuālā identitāte</li>
      <li>Responsīvs dizains — mobils, planšete, dators</li>
      <li>Meklētājprogrammu optimizācija (tehniskie meta-tagi, sitemap)</li>
      <li>30 dienu atbalsts pēc nodošanas</li>
      {$ecLine}
    </ul>
  </div>

  <div class="section">
    <div class="sec-title">Laika grafiks</div>
    <div style="font-size:13px;font-weight:700;color:#1C1C1E;">3–8 nedēļas</div>
    <div style="font-size:11px;color:#888;margin-top:4px;">Precīzs termiņš tiek apstiprināts pēc projekta detaļu saskaņošanas.</div>
  </div>

  <div class="section">
    <div class="sec-title">Nākamie soļi</div>
    <div class="steps">
      <div class="step">Atsaucies uz šo e-pastu vai piezvani — apstiprini interesi</div>
      <div class="step">30 min. konsultācija — precizējam apjomu, apstiprinām galīgo cenu</div>
      <div class="step">Darba sākšana pēc avansa {$fmtAdvance} €</div>
      <div class="step">Projekts nodots — apmaksa {$fmtDelivery} €</div>
    </div>
  </div>

  <div class="cta-block">
    <a href="mailto:info@aios.lv?subject=Re%3A+{$safeProject}" class="btn">Apstiprināt pieprasījumu →</a>
    <div class="validity">Piedāvājums derīgs 30 dienas &nbsp;·&nbsp; 2 revīzijas iekļautas &nbsp;·&nbsp; Domēns un mitināšana nav iekļauta</div>
  </div>

  <div class="sig-block">{$signature}</div>

</div>
</body></html>
HTML;
}

// ─── Admin e-pasts ar JSON pielikumu ─────────────────────────────
$adminHtml  = build_admin_email_html($blueprint, $slug, $submittedAt, $projectName, $clientName);
$attachments = [
    [
        'name' => $slug . '-blueprint.json',
        'mime' => 'application/json',
        'data' => $blueprintJson,
    ]
];
// Admin e-pasts no DB iestatījumiem
$adminEmailTo  = ADMIN_EMAIL_FALLBACK;
$fromEmailAddr = FROM_EMAIL_FALLBACK;
try {
    $em_pdo = db_connect();
    $em_rows = $em_pdo->query("SELECT setting_key, setting_value FROM aios_settings WHERE setting_key IN ('admin_email','sig_email')")->fetchAll(PDO::FETCH_KEY_PAIR);
    if (!empty($em_rows['admin_email']) && filter_var($em_rows['admin_email'], FILTER_VALIDATE_EMAIL)) {
        $adminEmailTo = $em_rows['admin_email'];
    }
    if (!empty($em_rows['sig_email']) && filter_var($em_rows['sig_email'], FILTER_VALIDATE_EMAIL)) {
        $fromEmailAddr = $em_rows['sig_email'];
    }
} catch (Exception $e) {}

aios_send_mail($adminEmailTo, "📋 Jauns projekts: {$slug}", $adminHtml, 'AIOS Engine', $fromEmailAddr, $attachments);

// ─── Klienta apstiprinājuma e-pasts ar cenu kopsavilkumu ─────────
$clientEmail = $blueprint['CONTACT']['email'] ?? $blueprint['PROJECT_META']['email'] ?? $blueprint['CLIENT']['email'] ?? '';
if (filter_var($clientEmail, FILTER_VALIDATE_EMAIL)) {
    $clientName2 = $blueprint['CONTACT']['name'] ?? $blueprint['PROJECT_META']['client_name'] ?? $blueprint['CLIENT']['name'] ?? $clientName;
    // Ielādē parakstu no DB
    $sigHtml = DEFAULT_SIGNATURE_HTML;
    try {
        $sig_pdo  = db_connect();
        $sig_stmt = $sig_pdo->prepare("SELECT setting_value FROM aios_settings WHERE setting_key='signature_html'");
        $sig_stmt->execute();
        $sig_val  = $sig_stmt->fetchColumn();
        if ($sig_val) $sigHtml = $sig_val;
    } catch (Exception $e) {}

    $clientHtml = build_client_email_html($clientName2, $projectName, $submittedAt, $blueprint, $sigHtml);
    aios_send_mail($clientEmail, "Projekta kopsavilkums · {$projectName}", $clientHtml, 'DEVBERG', $fromEmailAddr);
}

/* ─── Atbilde uz klientu ───────────────────────────────────────── */
echo json_encode([
    'success'      => true,
    'slug'         => $slug,
    'folderPath'   => "Projekts saglabāts datubāzē · {$slug}",
    'pdfPath'      => '/api/pdf.php?slug=' . urlencode($slug),
    'submitted_at' => $submittedAt,
], JSON_UNESCAPED_UNICODE);
