<?php
/**
 * AIOS DEVELOP — Server Admin Panel v2
 * aios.lv/admin/
 * Kreisā sidebar navigācija · Projekti · Statistika · E-pasts
 */

define('ADMIN_PASSWORD', getenv('ADMIN_PASSWORD') ?: 'change-me');
define('SESSION_NAME',   'aios_admin');
define('SITE_URL',       'https://www.aios.lv');
define('ADMIN_FROM',     'info@aios.lv');
define('UPLOAD_SECRET',  getenv('UPLOAD_SECRET') ?: 'change-me-to-a-random-64-char-string');
// Signature tiek ielādēta no DB (skatīt load_signature() zemāk)

// ── IMAP konfigurācija (iesūtne) ─────────────────────────────
define('IMAP_HOST', getenv('IMAP_HOST') ?: '{mail.example.com:993/imap/ssl/novalidate-cert}INBOX');
define('IMAP_USER', getenv('IMAP_USER') ?: 'you@example.com');
define('IMAP_PASS', getenv('IMAP_PASS') ?: 'change-me');

require_once '../api/db.php';

session_name(SESSION_NAME);
session_start();

$logged_in = isset($_SESSION['aios_admin_ok']) && $_SESSION['aios_admin_ok'] === true;

if (isset($_GET['logout'])) { session_destroy(); header('Location: index.php'); exit; }

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['pin'])) {
    if (hash_equals(ADMIN_PASSWORD, trim($_POST['pin']))) {
        $_SESSION['aios_admin_ok'] = true;
        header('Location: index.php');
        exit;
    }
    $login_error = 'Nepareiza parole.';
}

// ── Paraksta noklusētās vērtības ─────────────────────────────────
define('DEFAULT_SIG_NAME',    'Aivars Karlsbergs');
define('DEFAULT_SIG_TITLE',   'DEVBERG · Tīmekļa izstrāde');
define('DEFAULT_SIG_WEB_URL', 'https://www.aios.lv');
define('DEFAULT_SIG_WEB_LBL', 'aios.lv');
define('DEFAULT_SIG_EMAIL',   'info@aios.lv');
define('DEFAULT_SIG_PHONE',   '');

// Maks: 20 KB, tikai SVG, strip bīstamās daļas
function sanitize_svg(string $svg): string {
    $svg = preg_replace('/<script[\s\S]*?<\/script>/i', '', $svg);
    $svg = preg_replace('/\bon\w+\s*=\s*["\'][^"\']*["\']/i', '', $svg);
    $svg = preg_replace('/javascript\s*:/i', '#', $svg);
    return $svg;
}

function build_sig_html(string $name, string $title, string $web_url, string $web_lbl, string $email, string $phone, string $logo_b64 = ''): string {
    // Teksta kolonna
    $rows = '';
    if ($name)  $rows .= '<tr><td style="padding-bottom:2px;"><strong style="color:#1C1C1E;">' . htmlspecialchars($name) . '</strong></td></tr>';
    if ($title) $rows .= '<tr><td style="color:#888;">' . htmlspecialchars($title) . '</td></tr>';
    $links = [];
    if ($web_url && $web_lbl) $links[] = '<a href="' . htmlspecialchars($web_url) . '" style="color:#3D5C3A;text-decoration:none;">' . htmlspecialchars($web_lbl) . '</a>';
    if ($email)  $links[] = '<a href="mailto:' . htmlspecialchars($email) . '" style="color:#3D5C3A;text-decoration:none;">' . htmlspecialchars($email) . '</a>';
    if ($phone)  $links[] = htmlspecialchars($phone);
    if ($links)  $rows .= '<tr><td style="padding-top:4px;">' . implode(' &nbsp;·&nbsp; ', $links) . '</td></tr>';
    $text_col = '<table cellpadding="0" cellspacing="0" border="0">' . $rows . '</table>';

    if ($logo_b64) {
        $src = 'data:image/svg+xml;base64,' . $logo_b64;
        $logo_col = '<img src="' . $src . '" alt="" style="display:block;height:40px;width:auto;max-width:160px;">';
        $inner = '<tr><td style="padding-right:14px;vertical-align:middle">' . $logo_col . '</td>'
               . '<td style="border-left:1px solid #E8E8E8;padding-left:14px;vertical-align:middle">' . $text_col . '</td></tr>';
    } else {
        $inner = '<tr><td>' . $text_col . '</td></tr>';
    }

    return '<br><br><table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;font-size:12px;color:#555;">' . $inner . '</table>';
}

function load_sig_fields(PDO $pdo): array {
    $defaults = [
        'sig_name'    => DEFAULT_SIG_NAME,
        'sig_title'   => DEFAULT_SIG_TITLE,
        'sig_web_url' => DEFAULT_SIG_WEB_URL,
        'sig_web_lbl' => DEFAULT_SIG_WEB_LBL,
        'sig_email'   => DEFAULT_SIG_EMAIL,
        'sig_phone'   => DEFAULT_SIG_PHONE,
        'sig_logo'    => '',
    ];
    try {
        $st = $pdo->query("SELECT setting_key, setting_value FROM aios_settings WHERE setting_key IN ('sig_name','sig_title','sig_web_url','sig_web_lbl','sig_email','sig_phone','sig_logo')");
        $rows = $st->fetchAll(PDO::FETCH_KEY_PAIR);
        return array_merge($defaults, $rows);
    } catch (PDOException $e) {
        return $defaults;
    }
}

function load_signature(PDO $pdo): string {
    $f = load_sig_fields($pdo);
    return build_sig_html($f['sig_name'], $f['sig_title'], $f['sig_web_url'], $f['sig_web_lbl'], $f['sig_email'], $f['sig_phone'], $f['sig_logo']);
}

function save_setting(PDO $pdo, string $key, string $value): void {
    $pdo->prepare(
        "INSERT INTO aios_settings (setting_key, setting_value) VALUES (?,?)
         ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)"
    )->execute([$key, $value]);
}

// ── Rekvizītu noklusētās vērtības ────────────────────────────────
define('DEFAULT_REKV_COMPANY', 'DEVBERG');
define('DEFAULT_REKV_REG_NR',  '');
define('DEFAULT_REKV_PVN_NR',  '');
define('DEFAULT_REKV_ADDRESS', '');
define('DEFAULT_REKV_BANK',    '');
define('DEFAULT_REKV_IBAN',    '');
define('DEFAULT_REKV_SWIFT',   '');
define('DEFAULT_ADMIN_EMAIL',  'info@aios.lv');

function load_rekv_fields(PDO $pdo): array {
    $defaults = [
        'rekv_company'  => DEFAULT_REKV_COMPANY,
        'rekv_reg_nr'   => DEFAULT_REKV_REG_NR,
        'rekv_pvn_nr'   => DEFAULT_REKV_PVN_NR,
        'rekv_address'  => DEFAULT_REKV_ADDRESS,
        'rekv_bank'     => DEFAULT_REKV_BANK,
        'rekv_iban'     => DEFAULT_REKV_IBAN,
        'rekv_swift'    => DEFAULT_REKV_SWIFT,
        'admin_email'   => DEFAULT_ADMIN_EMAIL,
    ];
    try {
        $keys = "'" . implode("','", array_keys($defaults)) . "'";
        $rows = $pdo->query("SELECT setting_key, setting_value FROM aios_settings WHERE setting_key IN ({$keys})")->fetchAll(PDO::FETCH_KEY_PAIR);
        return array_merge($defaults, $rows);
    } catch (PDOException $e) {
        return $defaults;
    }
}

// ── Dati ────────────────────────────────────────────────────────
$active_tab   = $_GET['tab'] ?? 'projects';
$projects     = [];
$analytics    = [];
$emails       = [];
$inbox        = [];
$imap_error   = null;
$email_notice = null;
$settings_notice = null;
$stats        = ['total' => 0, 'week' => 0, 'total_eur' => 0, 'avg_eur' => 0, 'conversion' => 0];
$sig_fields        = ['sig_name' => DEFAULT_SIG_NAME, 'sig_title' => DEFAULT_SIG_TITLE, 'sig_web_url' => DEFAULT_SIG_WEB_URL, 'sig_web_lbl' => DEFAULT_SIG_WEB_LBL, 'sig_email' => DEFAULT_SIG_EMAIL, 'sig_phone' => DEFAULT_SIG_PHONE, 'sig_logo' => ''];
$current_signature = build_sig_html(DEFAULT_SIG_NAME, DEFAULT_SIG_TITLE, DEFAULT_SIG_WEB_URL, DEFAULT_SIG_WEB_LBL, DEFAULT_SIG_EMAIL, DEFAULT_SIG_PHONE, '');
$rekv_fields       = ['rekv_company' => DEFAULT_REKV_COMPANY, 'rekv_reg_nr' => DEFAULT_REKV_REG_NR, 'rekv_pvn_nr' => DEFAULT_REKV_PVN_NR, 'rekv_address' => DEFAULT_REKV_ADDRESS, 'rekv_bank' => DEFAULT_REKV_BANK, 'rekv_iban' => DEFAULT_REKV_IBAN, 'rekv_swift' => DEFAULT_REKV_SWIFT, 'admin_email' => DEFAULT_ADMIN_EMAIL];

if ($logged_in) {
    try {
        $pdo = db_connect();

        // ── Ielādē parakstu + rekvizītus ─────────────────────────
        $sig_fields        = load_sig_fields($pdo);
        $rekv_fields       = load_rekv_fields($pdo);
        $current_signature = build_sig_html($sig_fields['sig_name'], $sig_fields['sig_title'], $sig_fields['sig_web_url'], $sig_fields['sig_web_lbl'], $sig_fields['sig_email'], $sig_fields['sig_phone'], $sig_fields['sig_logo']);

        // ── Settings saglabāšana ─────────────────────────────────
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save_settings'])) {
            // Paraksta lauki
            foreach (['sig_name','sig_title','sig_web_url','sig_web_lbl','sig_email','sig_phone'] as $f) {
                save_setting($pdo, $f, trim($_POST[$f] ?? ''));
            }
            // Rekvizītu lauki
            foreach (['rekv_company','rekv_reg_nr','rekv_pvn_nr','rekv_address','rekv_bank','rekv_iban','rekv_swift','admin_email'] as $f) {
                save_setting($pdo, $f, trim($_POST[$f] ?? ''));
            }
            // Logo dzēšana
            if (!empty($_POST['remove_logo'])) {
                save_setting($pdo, 'sig_logo', '');
            }
            // Logo augšupielāde
            elseif (!empty($_FILES['sig_logo_file']['tmp_name'])) {
                $file  = $_FILES['sig_logo_file'];
                $error = '';
                if ($file['size'] > 20480) {
                    $error = 'Logo pārāk liels — maks. 20 KB.';
                } elseif (!in_array($file['type'], ['image/svg+xml', 'image/svg'])) {
                    // Papildu MIME pārbaude pēc satura
                    $raw = file_get_contents($file['tmp_name'], false, null, 0, 64);
                    if (stripos($raw, '<svg') === false) {
                        $error = 'Atļauts tikai SVG fails.';
                    }
                }
                if (!$error) {
                    $svgRaw  = file_get_contents($file['tmp_name']);
                    $svgClean = sanitize_svg($svgRaw);
                    save_setting($pdo, 'sig_logo', base64_encode($svgClean));
                } else {
                    // Saglabā kļūdas ziņu, neiziet
                    $settings_notice = ['type' => 'error', 'msg' => $error];
                }
            }
            if (!isset($settings_notice['type']) || $settings_notice['type'] !== 'error') {
                header('Location: index.php?tab=settings&saved=1');
                exit;
            }
            // Pārlādē lauku vērtības pēc kļūdas
            $sig_fields        = load_sig_fields($pdo);
            $current_signature = build_sig_html($sig_fields['sig_name'], $sig_fields['sig_title'], $sig_fields['sig_web_url'], $sig_fields['sig_web_lbl'], $sig_fields['sig_email'], $sig_fields['sig_phone'], $sig_fields['sig_logo']);
        }

        // Projekti
        try {
            $rows = $pdo->query(
                "SELECT id, slug, blueprint, created_at, ip, pdf_token, COALESCE(status,'jauns') as status FROM aios_projects ORDER BY created_at DESC LIMIT 200"
            )->fetchAll();
        } catch (PDOException $e) {
            // pdf_token kolonna varbūt vēl nav pievienota — fallback bez tās
            $rows = $pdo->query(
                "SELECT id, slug, blueprint, created_at, ip, 'jauns' as status FROM aios_projects ORDER BY created_at DESC LIMIT 200"
            )->fetchAll();
        }
        foreach ($rows as $row) {
            $bp      = json_decode($row['blueprint'], true) ?? [];
            $meta    = $bp['PROJECT_META'] ?? $bp['PROJECT_INFO'] ?? [];
            $pricing = $bp['PRICING_RESULT'] ?? [];
            $projects[] = [
                'id'           => $row['id'],
                'slug'         => $row['slug'],
                'client'       => $meta['client_name'] ?? $meta['client'] ?? '',
                'client_email' => $meta['email'] ?? $meta['client_email'] ?? '',
                'type'         => (array)($meta['type'] ?? $meta['project_type'] ?? []),
                'total'        => $pricing['total'] ?? null,
                'tier'         => $pricing['tier']  ?? null,
                'contact_pref' => $bp['CONTACT']['contact_pref'] ?? '',
                'created_at'   => $row['created_at'],
                'has_pdf'      => !empty($row['pdf_token'] ?? null),
                'status'       => $row['status'] ?? 'jauns',
                'pdf_url'      => SITE_URL . '/api/pdf.php?slug=' . urlencode($row['slug']),
            ];
        }

        // Stats
        $stats['total'] = count($projects);
        $stats['week']  = count(array_filter($projects, fn($p) => strtotime($p['created_at']) > strtotime('-7 days')));
        $totals = array_filter(array_column($projects, 'total'));
        $stats['total_eur'] = array_sum($totals);
        $stats['avg_eur']   = count($totals) > 0 ? round(array_sum($totals) / count($totals)) : 0;

        // Analytics
        $analytics = $page_visits = $dev_stats = $btn_stats = $sess_list = $src_stats = $daily_stats = $country_stats = [];
        try {
            // Funnel (guide + anketa sekcijas)
            $analytics = $pdo->query(
                "SELECT event_type, page, section_step, COUNT(DISTINCT session_id) as sessions
                 FROM aios_analytics
                 WHERE created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                 GROUP BY event_type, page, section_step
                 ORDER BY sessions DESC LIMIT 200"
            )->fetchAll();

            // Dienas trafiks (30 dienas grafikam)
            try {
                $daily_rows = $pdo->query(
                    "SELECT DATE(created_at) as day, COUNT(DISTINCT session_id) as visitors
                     FROM aios_analytics
                     WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY day ORDER BY day ASC"
                )->fetchAll();
                // Aizpilda trūkstošās dienas ar 0
                $daily_map = [];
                foreach ($daily_rows as $r) $daily_map[$r['day']] = (int)$r['visitors'];
                for ($i = 29; $i >= 0; $i--) {
                    $d = date('Y-m-d', strtotime("-$i days"));
                    $daily_stats[$d] = $daily_map[$d] ?? 0;
                }
            } catch (PDOException $e) {}

            // Valstis
            try {
                $country_rows = $pdo->query(
                    "SELECT COALESCE(country,'??') as country, COUNT(DISTINCT session_id) as visitors
                     FROM aios_analytics
                     WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY country ORDER BY visitors DESC LIMIT 12"
                )->fetchAll();
                foreach ($country_rows as $r) $country_stats[$r['country']] = (int)$r['visitors'];
            } catch (PDOException $e) {}

            // Lapas apmeklējumi
            $pv_rows = $pdo->query(
                "SELECT page, COUNT(DISTINCT session_id) as visitors
                 FROM aios_analytics
                 WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                 GROUP BY page ORDER BY visitors DESC"
            )->fetchAll();
            foreach ($pv_rows as $r) $page_visits[$r['page']] = (int)$r['visitors'];

            // Šodienas apmeklētāji
            $stats['today'] = (int)$pdo->query(
                "SELECT COUNT(DISTINCT session_id) FROM aios_analytics
                 WHERE event_type='page_view' AND DATE(created_at)=CURDATE()"
            )->fetchColumn();

            // Unikālie (30d — pēc session_id)
            $stats['uniq30'] = (int)$pdo->query(
                "SELECT COUNT(DISTINCT session_id) FROM aios_analytics
                 WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)"
            )->fetchColumn();

            // Ierīces
            try {
                $dev_rows = $pdo->query(
                    "SELECT COALESCE(device,'desktop') as device, COUNT(DISTINCT session_id) as n
                     FROM aios_analytics
                     WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY device ORDER BY n DESC"
                )->fetchAll();
                foreach ($dev_rows as $r) $dev_stats[$r['device']] = (int)$r['n'];
            } catch (PDOException $e) {}

            // Trafika avoti (UTM > referrer > tiešs)
            try {
                $src_rows = $pdo->query(
                    "SELECT
                       CASE
                         WHEN utm_source IS NOT NULL AND utm_source != '' THEN CONCAT('utm:', utm_source)
                         WHEN referrer LIKE '%instagram%' OR referrer LIKE '%ig.me%'   THEN 'instagram'
                         WHEN referrer LIKE '%facebook%'  OR referrer LIKE '%fb.com%'  THEN 'facebook'
                         WHEN referrer LIKE '%linkedin%'                               THEN 'linkedin'
                         WHEN referrer LIKE '%twitter%'   OR referrer LIKE '%t.co%'    THEN 'twitter'
                         WHEN referrer LIKE '%tiktok%'                                 THEN 'tiktok'
                         WHEN referrer LIKE '%google%'                                 THEN 'google'
                         WHEN referrer LIKE '%bing%'                                   THEN 'bing'
                         WHEN referrer LIKE '%yandex%'                                 THEN 'yandex'
                         WHEN referrer IS NULL OR referrer = ''                        THEN 'direct'
                         ELSE referrer
                       END as src,
                       COUNT(DISTINCT session_id) as visitors
                     FROM aios_analytics
                     WHERE event_type='page_view' AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY src ORDER BY visitors DESC LIMIT 20"
                )->fetchAll();
                foreach ($src_rows as $r) $src_stats[$r['src']] = (int)$r['visitors'];
            } catch (PDOException $e) {}

            // Pogu klikšķi
            try {
                $btn_stats = $pdo->query(
                    "SELECT label, COUNT(*) as clicks, COUNT(DISTINCT session_id) as sessions
                     FROM aios_analytics
                     WHERE event_type='cta_click' AND label IS NOT NULL
                       AND created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY label ORDER BY clicks DESC LIMIT 20"
                )->fetchAll();
            } catch (PDOException $e) {}

            // Sesiju saraksts
            try {
                $sess_list = $pdo->query(
                    "SELECT session_id,
                            MIN(created_at) as first_seen,
                            MAX(created_at) as last_seen,
                            COALESCE(MAX(device),'?') as device,
                            COALESCE(MAX(referrer),'') as referrer,
                            COALESCE(MAX(utm_source),'') as utm_source,
                            MAX(country) as country,
                            MAX(city) as city,
                            COUNT(*) as events,
                            GROUP_CONCAT(DISTINCT page ORDER BY created_at SEPARATOR ' › ') as journey
                     FROM aios_analytics
                     WHERE created_at > DATE_SUB(NOW(), INTERVAL 30 DAY)
                     GROUP BY session_id
                     ORDER BY first_seen DESC LIMIT 100"
                )->fetchAll();
            } catch (PDOException $e) {}

            // Konversija
            $ix = $page_visits['index.html'] ?? 0;
            $fs = 0;
            foreach ($analytics as $r) {
                if ($r['event_type'] === 'form_submit') $fs = max($fs, (int)$r['sessions']);
            }
            $stats['conversion'] = $ix > 0 ? round($fs / $ix * 100) : 0;
        } catch (PDOException $e) { $analytics = []; }

        // E-pasti — izsūtītie
        try {
            $emails = $pdo->query(
                "SELECT id, to_email, subject, status, sent_at FROM aios_emails ORDER BY sent_at DESC LIMIT 100"
            )->fetchAll();
        } catch (PDOException $e) { $emails = []; }

        // E-pasti — iesūtne (IMAP), tikai ja e-pasta cilne aktīva
        $open_email = null;
        if ($active_tab === 'email' && function_exists('imap_open') && IMAP_PASS !== 'NOMAINIT_UZ_PASTA_PAROLI') {
            $read_uid = isset($_GET['read']) ? (int)$_GET['read'] : 0;
            $mbox = @imap_open(IMAP_HOST, IMAP_USER, IMAP_PASS, 0, 1);
            if ($mbox) {
                $total = imap_num_msg($mbox);
                $from  = max(1, $total - 49); // pēdējie 50
                $uids  = imap_fetch_overview($mbox, "{$from}:{$total}", 0);
                foreach (array_reverse($uids) as $msg) {
                    $inbox[] = [
                        'uid'     => $msg->msgno,
                        'from'    => isset($msg->from)    ? imap_utf8($msg->from)    : '—',
                        'subject' => isset($msg->subject) ? imap_utf8($msg->subject) : '(bez tēmas)',
                        'date'    => isset($msg->date)    ? date('d.m.Y H:i', strtotime($msg->date)) : '—',
                        'seen'    => isset($msg->seen)    ? (bool)$msg->seen : false,
                    ];
                }
                // Atver konkrētu e-pastu
                if ($read_uid > 0) {
                    try {
                        $structure = imap_fetchstructure($mbox, $read_uid);
                        $enc       = $structure->encoding ?? 0;

                        // Iegūst ķermeni — vienkārtīgs vai multipart
                        if (isset($structure->parts)) {
                            $body_raw = imap_fetchbody($mbox, $read_uid, '1');
                            $enc      = $structure->parts[0]->encoding ?? 0;
                        } else {
                            $body_raw = imap_body($mbox, $read_uid);
                        }

                        if ($enc == 3) $body_raw = base64_decode($body_raw);
                        if ($enc == 4) $body_raw = quoted_printable_decode($body_raw);

                        $header = imap_headerinfo($mbox, $read_uid);
                        $from_addr = '';
                        if (isset($header->from[0])) {
                            $f = $header->from[0];
                            $from_addr = ($f->personal ? imap_utf8($f->personal) . ' ' : '') . '<' . $f->mailbox . '@' . $f->host . '>';
                        }

                        $open_email = [
                            'from'    => $from_addr ?: '—',
                            'subject' => isset($header->subject) ? imap_utf8($header->subject) : '(bez tēmas)',
                            'date'    => isset($header->date)    ? date('d.m.Y H:i', strtotime($header->date)) : '—',
                            'body'    => nl2br(h(mb_convert_encoding(trim($body_raw), 'UTF-8', 'UTF-8,ISO-8859-1,Windows-1252'))),
                            'reply_to'=> isset($header->from[0]) ? $header->from[0]->mailbox . '@' . $header->from[0]->host : '',
                        ];
                        imap_setflag_full($mbox, (string)$read_uid, '\\Seen');
                    } catch (Throwable $e) {
                        $imap_error = 'E-pasta lasīšana neizdevās: ' . $e->getMessage();
                    }
                }
                imap_close($mbox);
            } else {
                $imap_error = imap_last_error() ?: 'IMAP savienojums neizdevās';
            }
        }

        // Sūtīt e-pastu
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send_email'])) {
            $to      = filter_var(trim($_POST['email_to'] ?? ''), FILTER_VALIDATE_EMAIL);
            $subject = substr(trim($_POST['email_subject'] ?? ''), 0, 500);
            $body    = trim($_POST['email_body'] ?? '');

            if (!$to || !$subject || !$body) {
                $email_notice = ['type' => 'error', 'msg' => 'Aizpildi visus laukus.'];
            } else {
                // HTML body ar parakstu (no DB)
                $sig       = $current_signature;
                $bodyHtml  = nl2br(htmlspecialchars($body, ENT_QUOTES)) . $sig;
                $htmlWrap  = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;font-size:13px;color:#1C1C1E;line-height:1.65;padding:20px;}a{color:#3D5C3A;}</style></head><body>' . $bodyHtml . '</body></html>';

                // Pielikumi
                $attachments = [];
                if (!empty($_FILES['email_attach']['name'][0])) {
                    foreach ($_FILES['email_attach']['name'] as $i => $fname) {
                        if ($_FILES['email_attach']['error'][$i] === UPLOAD_ERR_OK && $_FILES['email_attach']['size'][$i] < 10 * 1024 * 1024) {
                            $attachments[] = [
                                'name' => basename($fname),
                                'mime' => mime_content_type($_FILES['email_attach']['tmp_name'][$i]) ?: 'application/octet-stream',
                                'data' => file_get_contents($_FILES['email_attach']['tmp_name'][$i]),
                            ];
                        }
                    }
                }

                $boundary = '----=_AIOS_' . md5(uniqid(rand(), true));
                $fromAddr  = $rekv_fields['admin_email'] ?: ADMIN_FROM;
                $mHeaders  = "From: DEVBERG <" . $fromAddr . ">\r\n";
                $mHeaders .= "Reply-To: " . $fromAddr . "\r\n";
                $mHeaders .= "MIME-Version: 1.0\r\n";
                $mHeaders .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";
                $mHeaders .= "X-Mailer: AIOS-Admin\r\n";

                $mBody  = "--{$boundary}\r\n";
                $mBody .= "Content-Type: text/html; charset=utf-8\r\n";
                $mBody .= "Content-Transfer-Encoding: base64\r\n\r\n";
                $mBody .= chunk_split(base64_encode($htmlWrap)) . "\r\n";
                foreach ($attachments as $att) {
                    $mBody .= "--{$boundary}\r\n";
                    $mBody .= "Content-Type: {$att['mime']}; name=\"{$att['name']}\"\r\n";
                    $mBody .= "Content-Disposition: attachment; filename=\"{$att['name']}\"\r\n";
                    $mBody .= "Content-Transfer-Encoding: base64\r\n\r\n";
                    $mBody .= chunk_split(base64_encode($att['data'])) . "\r\n";
                }
                $mBody .= "--{$boundary}--\r\n";

                $sent   = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $mBody, $mHeaders);
                $status = $sent ? 'sent' : 'failed';
                try {
                    $pdo->prepare("INSERT INTO aios_emails (to_email, subject, body, status) VALUES (?,?,?,?)")
                        ->execute([$to, $subject, $body, $status]);
                } catch (PDOException $e) {}
                header('Location: index.php?tab=email&notice=' . ($sent ? 'sent' : 'fail') . '&to=' . urlencode($to));
                exit;
            }
        }

        // Statusa atjaunināšana (AJAX)
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_status'])) {
            header('Content-Type: application/json');
            $upSlug   = preg_replace('/[^a-z0-9\-]/', '', $_POST['slug'] ?? '');
            $upStatus = in_array($_POST['status'], ['jauns','apstrade','pdf','nosutits','pabeigts'])
                        ? $_POST['status'] : 'jauns';
            try {
                $pdo->prepare("UPDATE aios_projects SET status=? WHERE slug=?")->execute([$upStatus, $upSlug]);
                echo json_encode(['ok' => true]);
            } catch (PDOException $e) {
                echo json_encode(['ok' => false]);
            }
            exit;
        }

        // Dzēst projektu
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_slug'])) {
            $del = preg_replace('/[^a-z0-9\-]/', '', $_POST['delete_slug']);
            if ($del) {
                try { $pdo->prepare("DELETE FROM aios_projects WHERE slug=?")->execute([$del]); } catch (PDOException $e) {}
                header('Location: index.php?deleted=' . urlencode($del));
                exit;
            }
        }

    } catch (PDOException $e) { $db_error = $e->getMessage(); }
}

// ── Helpers ─────────────────────────────────────────────────────
function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function fmt_date(string $d): string { return date('d.m.Y H:i', strtotime($d)); }
function fmt_eur(?int $v): string { return $v ? number_format($v, 0, ',', ' ') . ' €' : '—'; }
function bar_color(int $pct): string {
    if ($pct >= 70) return '#2D8A50';
    if ($pct >= 40) return '#B07000';
    if ($pct > 0)   return '#C0392B';
    return '#DDDDDD';
}

// ── Funnel ──────────────────────────────────────────────────────
$guide_funnel = $anketa_funnel = [];
if ($analytics) {
    $pv = []; $sd = [];
    foreach ($analytics as $r) {
        if ($r['event_type'] === 'page_view') $pv[$r['page']] = (int)$r['sessions'];
        if (in_array($r['event_type'], ['section_view','step_view']))
            $sd[$r['page']][$r['section_step']] = (int)$r['sessions'];
    }
    $gb = $sd['guide.html']['s0']   ?? $pv['guide.html']   ?? 0;
    $ab = $sd['anketa.html']['0']   ?? $pv['anketa.html']  ?? 0;
    foreach (['s0'=>'Identitāte','sA'=>'Tips','sB'=>'Vibe','sC'=>'Animācijas','sD'=>'Saturs','sE'=>'Extras','sEC'=>'E-veikals','sLG'=>'Loģistika'] as $id => $label) {
        $n = $sd['guide.html'][$id] ?? 0;
        $pct = $gb > 0 ? round($n/$gb*100) : 0;
        $guide_funnel[] = compact('id','label','n','pct');
    }
    foreach (['0'=>'Identitāte','A'=>'Tips','B'=>'Vibe','C'=>'Animācijas','D'=>'Saturs','E'=>'Extras','EC'=>'E-veikals','LG'=>'Loģistika','review'=>'Pārskats'] as $id => $label) {
        $n = $sd['anketa.html'][$id] ?? 0;
        $pct = $ab > 0 ? round($n/$ab*100) : 0;
        $anketa_funnel[] = compact('id','label','n','pct');
    }
}

?>
<!DOCTYPE html>
<html lang="lv">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin — AIOS DEVELOP</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #FFFFFF; --text: #0A0A0A; --text-2: #555; --text-3: #999;
  --border: #E5E5E5; --border-2: #F0F0F0; --surface: #F8F8F8;
  --sidebar: 200px;
  --font: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --mono: 'JetBrains Mono', 'Courier New', monospace;
}
body { font-family: var(--font); font-size: 13px; color: var(--text); background: var(--bg); min-height: 100vh; }

/* ── Login ── */
.login-wrap { display:flex; align-items:center; justify-content:center; min-height:100vh; }
.login-box { width:320px; border:1px solid var(--border); padding:40px 32px; }
.login-eyebrow { font-family:var(--mono); font-size:10px; font-weight:600; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); margin-bottom:20px; }
.login-title { font-size:22px; font-weight:700; letter-spacing:-.04em; margin-bottom:20px; }
.login-input { width:100%; border:1px solid var(--border); background:var(--bg); color:var(--text); font-family:var(--mono); font-size:18px; letter-spacing:.2em; padding:12px 14px; outline:none; margin-bottom:10px; }
.login-input:focus { border-color:var(--text-2); }
.login-error { font-family:var(--mono); font-size:11px; color:#C0392B; min-height:18px; margin-bottom:10px; }
.login-btn { width:100%; background:var(--text); color:white; border:none; font-family:var(--font); font-size:13px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; padding:13px; cursor:pointer; }
.login-btn:hover { opacity:.85; }

/* ── Layout ── */
.admin-wrap { display:flex; min-height:100vh; }

/* ── Sidebar ── */
.admin-sidebar { width:var(--sidebar); border-right:1px solid var(--border); display:flex; flex-direction:column; position:sticky; top:0; height:100vh; overflow:hidden; background:var(--bg); flex-shrink:0; }
.sidebar-logo { padding:20px 20px 16px; border-bottom:1px solid var(--border); }
.sidebar-logo-text { font-family:var(--mono); font-size:11px; font-weight:600; letter-spacing:.08em; color:var(--text); display:block; }
.sidebar-logo-sub { font-family:var(--mono); font-size:9px; color:var(--text-3); letter-spacing:.06em; margin-top:2px; display:block; }
.sidebar-nav { flex:1; padding:8px 0; }
.snav-item { display:flex; align-items:center; gap:10px; padding:9px 20px; font-family:var(--mono); font-size:10px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:var(--text-3); text-decoration:none; border-left:2px solid transparent; transition:color .15s; }
.snav-item:hover { color:var(--text-2); background:var(--surface); }
.snav-item.active { color:var(--text); border-left-color:var(--text); background:var(--surface); }
.snav-icon { font-size:13px; opacity:.7; }
.snav-count { margin-left:auto; font-family:var(--mono); font-size:9px; color:var(--text-3); background:var(--border-2); padding:1px 5px; }
.sidebar-footer { padding:16px 20px; border-top:1px solid var(--border); }
.sidebar-logout { font-family:var(--mono); font-size:9px; color:var(--text-3); text-decoration:none; letter-spacing:.08em; text-transform:uppercase; }
.sidebar-logout:hover { color:var(--text-2); }

/* ── Main ── */
.admin-main { flex:1; overflow:auto; }
.admin-panel { display:none; padding:32px; max-width:960px; }
.admin-panel.active { display:block; }
.panel-title { font-size:16px; font-weight:700; letter-spacing:-.03em; margin-bottom:20px; }

/* ── Stats bar ── */
.stats-bar { display:grid; grid-template-columns:repeat(5,1fr); border:1px solid var(--border); margin-bottom:28px; }
.stat-cell { padding:16px 14px; border-right:1px solid var(--border); }
.stat-cell:last-child { border-right:none; }
.stat-val { font-size:22px; font-weight:700; letter-spacing:-.04em; margin-bottom:2px; }
.stat-label { font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); }

/* ── Table ── */
.admin-table { width:100%; border-collapse:collapse; border:1px solid var(--border); }
.admin-table th { text-align:left; font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--text-3); padding:10px 12px; border-bottom:1px solid var(--border); background:var(--surface); }
.admin-table td { padding:10px 12px; border-bottom:1px solid var(--border-2); vertical-align:middle; }
.admin-table tr:last-child td { border-bottom:none; }
.admin-table tr:hover td { background:var(--surface); }
.td-mono { font-family:var(--mono); font-size:12px; font-weight:500; }
.td-dim { color:var(--text-3); font-size:11px; }
.type-tag { display:inline-block; font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; padding:2px 5px; border:1px solid var(--border); color:var(--text-2); margin-right:2px; }
.price-val { font-family:var(--mono); font-size:13px; font-weight:600; }
.price-tier { font-family:var(--mono); font-size:9px; text-transform:uppercase; letter-spacing:.08em; color:var(--text-3); }

/* ── Actions ── */
.act-row { display:flex; gap:4px; flex-wrap:wrap; }
.act-btn { font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; padding:5px 8px; border:1px solid var(--border); background:var(--bg); color:var(--text-2); cursor:pointer; text-decoration:none; display:inline-block; }
.act-btn:hover { border-color:var(--text-2); color:var(--text); }
.act-btn.primary { background:var(--text); color:white; border-color:var(--text); }
.act-btn.primary:hover { opacity:.85; }
.act-btn.danger { border-color:#FFBDBD; color:#C0392B; }
.act-btn.danger:hover { background:#FFF5F5; }
.act-pdf-ok { border-color:rgba(52,199,89,.4); color:#34C759; }
.act-pdf-ok:hover { background:rgba(52,199,89,.08); }
.act-pdf-up { border-style:dashed; color:var(--text-3); cursor:pointer; }
.act-pdf-up:hover { border-color:var(--text-2); color:var(--text-2); }
.status-badge { font-family:var(--mono); font-size:8px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; padding:3px 7px; border:1px solid; display:inline-block; }
.status-jauns    { color:#ff9500; border-color:rgba(255,149,0,.3); background:rgba(255,149,0,.06); }
.status-apstrade { color:#007aff; border-color:rgba(0,122,255,.3); background:rgba(0,122,255,.06); }
.status-pdf      { color:#5856d6; border-color:rgba(88,86,214,.3); background:rgba(88,86,214,.06); }
.status-nosutits { color:#34c759; border-color:rgba(52,199,89,.3); background:rgba(52,199,89,.06); }
.status-pabeigts { color:var(--text-3); border-color:var(--border); }
.workflow-row { margin-top:6px; display:flex; gap:4px; align-items:center; flex-wrap:wrap; }
.wf-step { font-size:9px; padding:2px 6px; border:1px solid var(--border); color:var(--text-3); font-family:var(--mono); cursor:pointer; }
.wf-step.done { border-color:rgba(52,199,89,.4); color:#34c759; background:rgba(52,199,89,.06); }

/* ── Notice ── */
.notice { padding:10px 14px; border:1px solid var(--border); margin-bottom:20px; font-family:var(--mono); font-size:11px; color:var(--text-2); background:var(--surface); }
.notice.success { border-color:#2D8A50; color:#2D8A50; background:rgba(45,138,80,.05); }
.notice.error { border-color:#C0392B; color:#C0392B; background:rgba(192,57,43,.05); }

/* ── Funnel ── */
.funnel-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:28px; }
.funnel-card { border:1px solid var(--border); }
.funnel-head { padding:10px 14px; border-bottom:1px solid var(--border); background:var(--surface); font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); }
.f-row { display:flex; align-items:center; gap:8px; padding:7px 14px; border-bottom:1px solid var(--border-2); }
.f-row:last-child { border-bottom:none; }
.f-id { font-family:var(--mono); font-size:9px; font-weight:700; color:var(--text-3); width:28px; flex-shrink:0; }
.f-label { font-size:11px; color:var(--text-2); width:80px; flex-shrink:0; }
.f-bar-wrap { flex:1; height:4px; background:var(--border-2); }
.f-bar { height:100%; }
.f-n { font-family:var(--mono); font-size:10px; color:var(--text-3); width:24px; text-align:right; flex-shrink:0; }
.f-pct { font-family:var(--mono); font-size:10px; font-weight:700; width:32px; text-align:right; flex-shrink:0; }
.funnel-empty { padding:20px; text-align:center; font-family:var(--mono); font-size:10px; color:var(--text-3); letter-spacing:.08em; }

/* ── Email compose ── */
.email-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-bottom:28px; }
.email-compose { border:1px solid var(--border); }
.email-compose-head { padding:10px 14px; border-bottom:1px solid var(--border); background:var(--surface); font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); }
.email-compose-body { padding:16px; }
.form-row { margin-bottom:12px; }
.form-label { font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--text-3); display:block; margin-bottom:5px; }
.form-input { width:100%; border:1px solid var(--border); background:var(--bg); color:var(--text); font-family:var(--mono); font-size:12px; padding:8px 10px; outline:none; }
.form-input:focus { border-color:var(--text-2); }
.form-textarea { width:100%; border:1px solid var(--border); background:var(--bg); color:var(--text); font-family:var(--font); font-size:12px; padding:8px 10px; outline:none; resize:vertical; min-height:120px; }
.form-textarea:focus { border-color:var(--text-2); }
.form-submit { width:100%; background:var(--text); color:white; border:none; font-family:var(--mono); font-size:10px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; padding:11px; cursor:pointer; margin-top:4px; }
.form-submit:hover { opacity:.85; }

/* ── Empty row ── */
.empty-row td { text-align:center; padding:40px; color:var(--text-3); font-family:var(--mono); font-size:10px; letter-spacing:.1em; }

/* ── Analytics dashboard ── */
.an-section { margin-bottom:24px; }
.an-section-title { font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--text-3); margin-bottom:10px; }
.an-chart-card { border:1px solid var(--border); padding:16px 18px; background:var(--bg); }
.an-chart-head { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:14px; }
.an-chart-label { font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); }
.an-chart-val { font-size:20px; font-weight:700; letter-spacing:-.04em; }
.kpi-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:0; border:1px solid var(--border); margin-bottom:24px; }
.kpi-cell { padding:18px 16px; border-right:1px solid var(--border); }
.kpi-cell:last-child { border-right:none; }
.kpi-label { font-family:var(--mono); font-size:9px; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); margin-bottom:8px; }
.kpi-val { font-size:26px; font-weight:700; letter-spacing:-.04em; line-height:1; }
.kpi-sub { font-family:var(--mono); font-size:9px; color:var(--text-3); margin-top:4px; }
.an-row { display:grid; gap:16px; margin-bottom:16px; }
.an-row-2 { grid-template-columns:2fr 1fr; }
.an-row-3 { grid-template-columns:1fr 1fr 1fr; }
.an-row-21 { grid-template-columns:2fr 1fr; }
.chart-wrap { position:relative; }
.src-row { display:flex; align-items:center; gap:8px; padding:6px 14px; border-bottom:1px solid var(--border-2); }
.src-row:last-child { border-bottom:none; }
.src-icon { font-family:var(--mono); font-size:9px; font-weight:700; color:var(--text-3); width:20px; text-align:center; flex-shrink:0; }
.src-label { font-size:11px; color:var(--text-2); flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.src-bar-wrap { width:60px; height:3px; background:var(--border-2); flex-shrink:0; }
.src-bar { height:100%; background:var(--text); }
.src-n { font-family:var(--mono); font-size:10px; font-weight:600; color:var(--text); width:28px; text-align:right; flex-shrink:0; }
.sess-table { width:100%; border-collapse:collapse; }
.sess-table th { padding:8px 10px; text-align:left; font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); border-bottom:1px solid var(--border); background:var(--surface); }
.sess-table td { padding:7px 10px; border-bottom:1px solid var(--border-2); font-size:11px; }
.sess-table tr:last-child td { border-bottom:none; }
.sess-table tr:hover td { background:var(--surface); }
.tag-src { display:inline-block; font-family:var(--mono); font-size:9px; font-weight:700; letter-spacing:.04em; padding:2px 6px; border:1px solid var(--border); color:var(--text-2); text-transform:uppercase; }
.tag-src.social { border-color:#C8D8FF; color:#3B5BDB; background:#F0F4FF; }
.tag-src.search { border-color:#C8EFD4; color:#2D6A4F; background:#F0FFF4; }
.tag-src.utm    { border-color:#FFE0B2; color:#B07000; background:#FFF8ED; }

@media (max-width:800px) {
  .admin-sidebar { width:160px; }
  .stats-bar { grid-template-columns:repeat(3,1fr); }
  .funnel-grid { grid-template-columns:1fr; }
  .email-grid { grid-template-columns:1fr; }
  .admin-panel { padding:20px 16px; }
}
</style>
</head>
<body>

<?php if (!$logged_in): ?>
<!-- ── LOGIN ─────────────────────────────────────────────────── -->
<div class="login-wrap">
  <div class="login-box">
    <div class="login-eyebrow">AIOS DEVELOP</div>
    <div class="login-title">Admin panelis</div>
    <form method="POST">
      <input type="password" name="pin" class="login-input" placeholder="Parole" autocomplete="off" autofocus>
      <div class="login-error"><?= isset($login_error) ? h($login_error) : '' ?></div>
      <button type="submit" class="login-btn">Ienākt</button>
    </form>
  </div>
</div>

<?php else: ?>
<!-- ── ADMIN ──────────────────────────────────────────────────── -->
<div class="admin-wrap">

  <!-- ── SIDEBAR ──────────────────────────────────────────────── -->
  <aside class="admin-sidebar">
    <div class="sidebar-logo">
      <span class="sidebar-logo-text">AIOS</span>
      <span class="sidebar-logo-sub">Admin panelis</span>
    </div>
    <nav class="sidebar-nav">
      <a href="?tab=projects"   class="snav-item <?= $active_tab==='projects'   ? 'active' : '' ?>">
        <span class="snav-icon">▤</span> Projekti
        <span class="snav-count"><?= $stats['total'] ?></span>
      </a>
      <a href="?tab=analytics"  class="snav-item <?= $active_tab==='analytics'  ? 'active' : '' ?>">
        <span class="snav-icon">◎</span> Statistika
      </a>
      <a href="?tab=email"      class="snav-item <?= $active_tab==='email'      ? 'active' : '' ?>">
        <span class="snav-icon">◻</span> E-pasts
        <?php if (count($emails)): ?>
          <span class="snav-count"><?= count($emails) ?></span>
        <?php endif; ?>
      </a>
      <a href="?tab=settings"  class="snav-item <?= $active_tab==='settings'  ? 'active' : '' ?>">
        <span class="snav-icon">⚙</span> Iestatījumi
      </a>
    </nav>
    <div class="sidebar-footer">
      <a href="?logout=1" class="sidebar-logout">Iziet →</a>
    </div>
  </aside>

  <!-- ── MAIN ─────────────────────────────────────────────────── -->
  <main class="admin-main">

  <!-- ── TAB: PROJEKTI ──────────────────────────────────────── -->
  <div class="admin-panel <?= $active_tab==='projects' ? 'active' : '' ?>">

    <?php if (isset($_GET['deleted'])): ?>
      <div class="notice success">Projekts <strong><?= h($_GET['deleted']) ?></strong> dzēsts.</div>
    <?php endif; ?>
    <?php if (isset($db_error)): ?>
      <div class="notice error">DB kļūda: <?= h($db_error) ?></div>
    <?php endif; ?>

    <!-- Stats bar -->
    <div class="stats-bar">
      <div class="stat-cell">
        <div class="stat-val"><?= $stats['total'] ?></div>
        <div class="stat-label">Projekti</div>
      </div>
      <div class="stat-cell">
        <div class="stat-val"><?= $stats['week'] ?></div>
        <div class="stat-label">Šonedēļ</div>
      </div>
      <div class="stat-cell">
        <div class="stat-val"><?= fmt_eur((int)$stats['total_eur']) ?></div>
        <div class="stat-label">Kopā €</div>
      </div>
      <div class="stat-cell">
        <div class="stat-val"><?= fmt_eur((int)$stats['avg_eur']) ?></div>
        <div class="stat-label">Vidējā €</div>
      </div>
      <div class="stat-cell">
        <div class="stat-val"><?= $stats['conversion'] ?>%</div>
        <div class="stat-label">Konversija</div>
      </div>
    </div>

    <!-- Projektu tabula -->
    <table class="admin-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Projekts</th>
          <th>Tips</th>
          <th>Datums</th>
          <th>Cena</th>
          <th>Status</th>
          <th>Darbības</th>
        </tr>
      </thead>
      <tbody>
        <?php if (empty($projects)): ?>
          <tr class="empty-row"><td colspan="7">NAV PROJEKTU — PIRMĀ ANKETA VĒL NAV IESNIEGTA</td></tr>
        <?php else: foreach ($projects as $p): ?>
          <tr>
            <td class="td-dim" style="font-family:var(--mono)"><?= $p['id'] ?></td>
            <td>
              <div class="td-mono"><?= h($p['slug']) ?></div>
              <?php if ($p['client']): ?>
                <div class="td-dim"><?= h($p['client']) ?></div>
              <?php endif; ?>
              <?php if ($p['contact_pref'] === 'price_consult'): ?>
                <div style="margin-top:3px"><span class="type-tag" style="background:rgba(255,149,0,0.12);color:#ff9500;border-color:rgba(255,149,0,0.3)">💬 Noskaidrot cenu</span></div>
              <?php elseif ($p['contact_pref'] === 'no_contact'): ?>
                <div style="margin-top:3px"><span class="type-tag" style="background:rgba(100,100,100,0.1);color:var(--text-3)">— Tikai iesniegšana</span></div>
              <?php endif; ?>
            </td>
            <td><?php foreach ($p['type'] as $t): ?><span class="type-tag"><?= h($t) ?></span><?php endforeach; ?></td>
            <td><span class="td-dim"><?= fmt_date($p['created_at']) ?></span></td>
            <td>
              <?php if ($p['total']): ?>
                <div class="price-val"><?= fmt_eur($p['total']) ?></div>
                <?php if ($p['tier']): ?><div class="price-tier"><?= h($p['tier']) ?></div><?php endif; ?>
              <?php else: ?><span class="td-dim">—</span><?php endif; ?>
            </td>
            <td>
              <div>
                <?php
                $statusLabels = ['jauns'=>'Jauns','apstrade'=>'Apstrādē','pdf'=>'PDF gatavs','nosutits'=>'Nosūtīts','pabeigts'=>'Pabeigts'];
                $st = $p['status'] ?? 'jauns';
                ?>
                <span class="status-badge status-<?= h($st) ?>"><?= h($statusLabels[$st] ?? $st) ?></span>
              </div>
              <div class="workflow-row" style="margin-top:6px;">
                <select class="wf-select" style="font-family:var(--mono);font-size:9px;padding:3px 5px;border:1px solid var(--border);background:var(--bg);color:var(--text-2);cursor:pointer;" onchange="updateStatus(this,'<?= h($p['slug']) ?>')">
                  <option value="jauns"    <?= $st==='jauns'    ?'selected':'' ?>>Jauns</option>
                  <option value="apstrade" <?= $st==='apstrade' ?'selected':'' ?>>Apstrādē</option>
                  <option value="pdf"      <?= $st==='pdf'      ?'selected':'' ?>>PDF gatavs</option>
                  <option value="nosutits" <?= $st==='nosutits' ?'selected':'' ?>>Nosūtīts</option>
                  <option value="pabeigts" <?= $st==='pabeigts' ?'selected':'' ?>>Pabeigts</option>
                </select>
              </div>
            </td>
            <td>
              <div class="act-row">
                <a class="act-btn primary" href="download.php?slug=<?= urlencode($p['slug']) ?>&type=blueprint" target="_blank">JSON</a>
                <?php if ($p['has_pdf']): ?>
                  <a class="act-btn act-pdf-ok" href="download.php?slug=<?= urlencode($p['slug']) ?>&type=pdf" target="_blank">PDF ↓</a>
                <?php else: ?>
                  <label class="act-btn act-pdf-up" title="Augšupielādēt PDF">
                    PDF ↑
                    <input type="file" accept=".pdf" style="display:none" onchange="uploadPdf(this,'<?= h($p['slug']) ?>')">
                  </label>
                <?php endif; ?>
                <a class="act-btn" href="invoice.php?slug=<?= urlencode($p['slug']) ?>" target="_blank" title="Izrakstīt rēķinu">Rēķins</a>
                <?php if ($p['client_email']): ?>
                  <a class="act-btn" href="?tab=email&to=<?= urlencode($p['client_email']) ?>">E-pasts</a>
                <?php endif; ?>
                <form method="POST" onsubmit="return confirm('Dzēst \'<?= h($p['slug']) ?>\'?')" style="display:inline">
                  <input type="hidden" name="delete_slug" value="<?= h($p['slug']) ?>">
                  <button type="submit" class="act-btn danger">Dzēst</button>
                </form>
              </div>
            </td>
          </tr>
        <?php endforeach; endif; ?>
      </tbody>
    </table>
  </div><!-- /projekti -->

  <!-- ── TAB: STATISTIKA ───────────────────────────────────── -->
  <div class="admin-panel <?= $active_tab==='analytics' ? 'active' : '' ?>">

    <?php if (empty($analytics) && empty($sess_list)): ?>
      <div class="notice">Nav datu pēdējās 30 dienās. Dati parādīsies pēc pirmajiem lapas apmeklējumiem.</div>
    <?php else: ?>

    <?php
      $dev_total = array_sum($dev_stats) ?: 1;
      $src_total = array_sum($src_stats) ?: 1;

      $src_meta = [
        'direct'    => ['Tiešs',     '→', 'default'],
        'google'    => ['Google',    'G',  'search'],
        'bing'      => ['Bing',      'B',  'search'],
        'yandex'    => ['Yandex',    'Y',  'search'],
        'instagram' => ['Instagram', 'IG', 'social'],
        'facebook'  => ['Facebook',  'FB', 'social'],
        'linkedin'  => ['LinkedIn',  'in', 'social'],
        'twitter'   => ['Twitter/X', 'X',  'social'],
        'tiktok'    => ['TikTok',    'TT', 'social'],
      ];
      function src_lbl(string $src, array $map): string {
        if (str_starts_with($src, 'utm:')) return 'UTM · ' . substr($src, 4);
        return $map[$src][0] ?? $src;
      }
      function src_ico(string $src, array $map): string {
        if (str_starts_with($src, 'utm:')) return '◆';
        return $map[$src][1] ?? '·';
      }
      function src_type(string $src, array $map): string {
        if (str_starts_with($src, 'utm:')) return 'utm';
        return $map[$src][2] ?? 'default';
      }

      // Chart.js dati
      $chart_labels = array_map(fn($d) => date('d.m', strtotime($d)), array_keys($daily_stats));
      $chart_data   = array_values($daily_stats);
      $dev_labels   = array_map('ucfirst', array_keys($dev_stats));
      $dev_values   = array_values($dev_stats);
      $src_keys     = array_keys($src_stats);
      $src_values   = array_values($src_stats);
      $src_names    = array_map(fn($s) => src_lbl($s, $src_meta), $src_keys);
    ?>

    <!-- ── KPI kartes ──────────────────────────────────────────── -->
    <div class="kpi-grid">
      <div class="kpi-cell">
        <div class="kpi-label">Šodien</div>
        <div class="kpi-val"><?= $stats['today'] ?? 0 ?></div>
        <div class="kpi-sub">unikālie apmeklētāji</div>
      </div>
      <div class="kpi-cell">
        <div class="kpi-label">Unikālie (30d)</div>
        <div class="kpi-val"><?= $stats['uniq30'] ?? 0 ?></div>
        <div class="kpi-sub">pa sesijām</div>
      </div>
      <div class="kpi-cell">
        <div class="kpi-label">Lapas skatījumi</div>
        <div class="kpi-val"><?= array_sum($page_visits) ?></div>
        <div class="kpi-sub">30 dienas</div>
      </div>
      <div class="kpi-cell">
        <div class="kpi-label">Iesniegumi</div>
        <div class="kpi-val"><?= $stats['total'] ?></div>
        <div class="kpi-sub">anketas kopā</div>
      </div>
      <div class="kpi-cell" style="border-right:none">
        <div class="kpi-label">Konversija</div>
        <div class="kpi-val"><?= $stats['conversion'] ?? 0 ?>%</div>
        <div class="kpi-sub">frontpage → anketa</div>
      </div>
    </div>

    <!-- ── Trafika grafiks (30d) ────────────────────────────────── -->
    <div class="an-section">
      <div class="an-chart-card">
        <div class="an-chart-head">
          <span class="an-chart-label">Unikālie apmeklētāji — pēdējās 30 dienas</span>
          <span class="an-chart-val"><?= array_sum($chart_data) ?> kopā</span>
        </div>
        <div class="chart-wrap" style="height:160px;">
          <canvas id="chartTraffic"></canvas>
        </div>
      </div>
    </div>

    <!-- ── Avoti + Ierīces + Lapas ─────────────────────────────── -->
    <div class="an-row an-row-2 an-section">

      <!-- Trafika avoti -->
      <div class="an-chart-card">
        <div class="an-chart-head">
          <span class="an-chart-label">Trafika avoti (30d)</span>
          <span style="font-family:var(--mono);font-size:10px;color:var(--text-3);"><?= array_sum($src_values) ?> sesijas</span>
        </div>
        <?php if (empty($src_stats)): ?>
          <div style="padding:24px;text-align:center;font-family:var(--mono);font-size:10px;color:var(--text-3);">NAV DATU</div>
        <?php else:
          $src_base = max(array_values($src_stats));
          foreach ($src_stats as $src => $n):
            $lbl  = src_lbl($src, $src_meta);
            $ico  = src_ico($src, $src_meta);
            $type = src_type($src, $src_meta);
            $pct_bar = $src_base > 0 ? round($n / $src_base * 100) : 0;
            $pct_tot = round($n / $src_total * 100);
            $tag_cls = in_array($type, ['social','search','utm']) ? ' '.$type : '';
        ?>
          <div class="src-row">
            <span class="src-icon"><?= h($ico) ?></span>
            <span class="src-label"><?= h($lbl) ?></span>
            <div class="src-bar-wrap"><div class="src-bar" style="width:<?= $pct_bar ?>%"></div></div>
            <span style="font-family:var(--mono);font-size:9px;color:var(--text-3);width:28px;text-align:right;"><?= $pct_tot ?>%</span>
            <span class="src-n"><?= $n ?></span>
          </div>
        <?php endforeach; endif; ?>
      </div>

      <!-- Ierīces + lapas -->
      <div style="display:flex;flex-direction:column;gap:16px;">

        <!-- Ierīces donut -->
        <div class="an-chart-card" style="flex:1;">
          <div class="an-chart-head">
            <span class="an-chart-label">Ierīces (30d)</span>
          </div>
          <?php if (!empty($dev_stats)): ?>
          <div style="display:grid;grid-template-columns:100px 1fr;gap:12px;align-items:center;">
            <div class="chart-wrap" style="height:100px;">
              <canvas id="chartDevices"></canvas>
            </div>
            <div>
              <?php foreach ($dev_stats as $dev => $n):
                $pct = round($n / $dev_total * 100);
                $icon = $dev === 'mobile' ? '📱' : ($dev === 'tablet' ? '📟' : '🖥');
              ?>
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                <span style="font-size:11px;"><?= $icon ?></span>
                <span style="font-size:11px;color:var(--text-2);flex:1;"><?= ucfirst($dev) ?></span>
                <span style="font-family:var(--mono);font-size:10px;font-weight:700;"><?= $pct ?>%</span>
              </div>
              <?php endforeach; ?>
            </div>
          </div>
          <?php else: ?>
          <div style="padding:12px;text-align:center;font-family:var(--mono);font-size:10px;color:var(--text-3);">NAV DATU</div>
          <?php endif; ?>
        </div>

        <!-- Lapas funnel -->
        <div class="an-chart-card" style="flex:1;">
          <div class="an-chart-head">
            <span class="an-chart-label">Konversijas ceļš</span>
          </div>
          <?php
            $fp = ['index.html'=>'Frontpage','guide.html'=>'Guide','anketa.html'=>'Anketa'];
            $fb = max(array_values($page_visits) ?: [1]);
            foreach ($fp as $pg => $lbl):
              $n = $page_visits[$pg] ?? 0;
              $pct = $fb > 0 ? round($n/$fb*100) : 0;
          ?>
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
              <span style="font-size:11px;color:var(--text-2);"><?= $lbl ?></span>
              <span style="font-family:var(--mono);font-size:10px;font-weight:700;color:<?= bar_color($pct) ?>"><?= $n ?> · <?= $pct ?>%</span>
            </div>
            <div style="height:3px;background:var(--border-2);"><div style="height:100%;width:<?= $pct ?>%;background:<?= bar_color($pct) ?>"></div></div>
          </div>
          <?php endforeach; ?>
        </div>

      </div>
    </div>

    <!-- ── Valstis + CTA klikšķi ───────────────────────────────── -->
    <div class="an-row an-row-2 an-section">

      <!-- Valstis -->
      <div class="an-chart-card">
        <div class="an-chart-head">
          <span class="an-chart-label">Valstis (30d)</span>
          <span style="font-family:var(--mono);font-size:10px;color:var(--text-3);"><?= count($country_stats) ?> valstis</span>
        </div>
        <?php if (empty($country_stats)): ?>
          <div style="padding:24px;text-align:center;font-family:var(--mono);font-size:10px;color:var(--text-3);">NAV DATU — nepieciešama SQL migrācija (country kolonna)</div>
        <?php else:
          $c_base = max(array_values($country_stats));
          foreach ($country_stats as $cc => $n):
            $cc = strtoupper($cc);
            $flag = ($cc !== '??' && strlen($cc) === 2)
              ? implode('', array_map(fn($c) => mb_chr(0x1F1E6 + ord($c) - ord('A')), str_split($cc)))
              : '🌐';
            $pct = $c_base > 0 ? round($n / $c_base * 100) : 0;
        ?>
          <div class="src-row">
            <span style="font-size:13px;width:20px;text-align:center;"><?= $flag ?></span>
            <span class="src-label" style="font-family:var(--mono);font-size:10px;"><?= h($cc) ?></span>
            <div class="src-bar-wrap" style="width:80px;"><div class="src-bar" style="width:<?= $pct ?>%"></div></div>
            <span class="src-n"><?= $n ?></span>
          </div>
        <?php endforeach; endif; ?>
      </div>

      <!-- CTA klikšķi + Anketa funnel -->
      <div style="display:flex;flex-direction:column;gap:16px;">

        <?php if (!empty($btn_stats)): ?>
        <div class="an-chart-card">
          <div class="an-chart-head">
            <span class="an-chart-label">Pogu klikšķi (30d)</span>
          </div>
          <?php foreach ($btn_stats as $r): ?>
          <div class="src-row">
            <span class="src-label" style="font-family:var(--mono);font-size:10px;"><?= h($r['label']) ?></span>
            <span style="font-family:var(--mono);font-size:10px;color:var(--text-3);margin-right:4px;"><?= $r['sessions'] ?> ses</span>
            <span class="src-n"><?= $r['clicks'] ?>×</span>
          </div>
          <?php endforeach; ?>
        </div>
        <?php endif; ?>

        <?php if (!empty($anketa_funnel)): ?>
        <div class="an-chart-card">
          <div class="an-chart-head">
            <span class="an-chart-label">Anketa — soļu izkrišana</span>
          </div>
          <?php foreach ($anketa_funnel as $row):
            $pct = $row['pct'];
          ?>
          <div style="margin-bottom:6px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
              <span style="font-size:11px;color:var(--text-2);"><?= h($row['label']) ?></span>
              <span style="font-family:var(--mono);font-size:10px;font-weight:700;color:<?= bar_color($pct) ?>"><?= $row['n'] ?></span>
            </div>
            <div style="height:2px;background:var(--border-2);"><div style="height:100%;width:<?= $pct ?>%;background:<?= bar_color($pct) ?>"></div></div>
          </div>
          <?php endforeach; ?>
        </div>
        <?php endif; ?>

      </div>
    </div>

    <!-- ── Sesiju saraksts ──────────────────────────────────────── -->
    <?php if (!empty($sess_list)): ?>
    <div class="an-section">
      <div class="an-chart-card" style="padding:0;">
        <div style="padding:12px 16px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
          <span class="an-chart-label">Apmeklētāji — pēdējās 30 dienas</span>
          <span style="font-family:var(--mono);font-size:10px;color:var(--text-3);"><?= count($sess_list) ?> sesijas</span>
        </div>
        <table class="sess-table">
          <thead>
            <tr>
              <th>Laiks</th>
              <th>Ierīce</th>
              <th>Valsts</th>
              <th>Avots</th>
              <th>Lapas</th>
              <th style="text-align:right;">Ev.</th>
            </tr>
          </thead>
          <tbody>
          <?php foreach ($sess_list as $s):
            $dev_icon = $s['device'] === 'mobile' ? '📱' : ($s['device'] === 'tablet' ? '📟' : '🖥');
            // Avots
            if (!empty($s['utm_source'])) {
              $src_show = '<span class="tag-src utm">UTM·'.h($s['utm_source']).'</span>';
            } elseif (!empty($s['referrer'])) {
              $r = $s['referrer'];
              if (str_contains($r,'instagram'))             $src_show = '<span class="tag-src social">IG</span>';
              elseif (str_contains($r,'facebook'))          $src_show = '<span class="tag-src social">FB</span>';
              elseif (str_contains($r,'linkedin'))          $src_show = '<span class="tag-src social">LI</span>';
              elseif (str_contains($r,'twitter')||str_contains($r,'t.co')) $src_show = '<span class="tag-src social">X</span>';
              elseif (str_contains($r,'tiktok'))            $src_show = '<span class="tag-src social">TT</span>';
              elseif (str_contains($r,'google'))            $src_show = '<span class="tag-src search">G</span>';
              elseif (str_contains($r,'bing'))              $src_show = '<span class="tag-src search">B</span>';
              else $src_show = '<span class="tag-src">'.h(substr($r,0,14)).'</span>';
            } else {
              $src_show = '<span style="color:var(--text-3);font-family:var(--mono);font-size:9px;">tiešs</span>';
            }
            // Karogs
            $cc   = strtoupper($s['country'] ?? '');
            $flag = ($cc && strlen($cc)===2)
              ? implode('', array_map(fn($c) => mb_chr(0x1F1E6+ord($c)-ord('A')), str_split($cc)))
              : '🌐';
            $loc = trim(($s['city'] ? $s['city'].', ' : '') . ($cc ?: ''));
          ?>
            <tr>
              <td style="font-family:var(--mono);font-size:10px;color:var(--text-2);white-space:nowrap;"><?= date('d.m H:i', strtotime($s['first_seen'])) ?></td>
              <td style="font-size:13px;"><?= $dev_icon ?></td>
              <td style="white-space:nowrap;"><?= $flag ?> <span style="font-family:var(--mono);font-size:10px;color:var(--text-2);"><?= h($loc ?: '—') ?></span></td>
              <td><?= $src_show ?></td>
              <td style="font-family:var(--mono);font-size:10px;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><?= h($s['journey'] ?? '') ?></td>
              <td style="text-align:right;font-family:var(--mono);font-size:10px;color:var(--text-3);"><?= (int)$s['events'] ?></td>
            </tr>
          <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>
    <?php endif; ?>

    <?php endif; ?>

  </div><!-- /analytics -->

  <script>
  (function(){
    if (!window.Chart) return;
    Chart.defaults.font.family = "'JetBrains Mono', monospace";
    Chart.defaults.font.size   = 10;
    Chart.defaults.color       = '#999';

    // ── Trafika līnijgrafiks ─────────────────────────────────────
    var tCtx = document.getElementById('chartTraffic');
    if (tCtx) {
      var labels = <?= json_encode(array_values($chart_labels)) ?>;
      var data   = <?= json_encode($chart_data) ?>;
      new Chart(tCtx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            data: data,
            borderColor: '#0A0A0A',
            borderWidth: 1.5,
            backgroundColor: 'rgba(10,10,10,0.04)',
            pointRadius: 2,
            pointBackgroundColor: '#0A0A0A',
            fill: true,
            tension: 0.3,
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: {
            callbacks: { title: (i) => i[0].label, label: (i) => i.raw + ' apmeklētāji' }
          }},
          scales: {
            x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } },
            y: { beginAtZero: true, grid: { color: '#F0F0F0' }, ticks: { precision: 0 } }
          }
        }
      });
    }

    // ── Ierīču donut ─────────────────────────────────────────────
    var dCtx = document.getElementById('chartDevices');
    if (dCtx) {
      var dLabels = <?= json_encode($dev_labels) ?>;
      var dData   = <?= json_encode($dev_values) ?>;
      new Chart(dCtx, {
        type: 'doughnut',
        data: {
          labels: dLabels,
          datasets: [{ data: dData,
            backgroundColor: ['#0A0A0A','#888','#CCC'],
            borderWidth: 0, hoverOffset: 2
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          cutout: '68%',
          plugins: { legend: { display: false }, tooltip: {
            callbacks: { label: (i) => i.label + ': ' + i.raw }
          }}
        }
      });
    }
  })();

  // Paraksta priekšskatījums — veidots no lauciņiem
  const SIG_DEFAULTS = {
    sig_name:    <?= json_encode(DEFAULT_SIG_NAME) ?>,
    sig_title:   <?= json_encode(DEFAULT_SIG_TITLE) ?>,
    sig_web_url: <?= json_encode(DEFAULT_SIG_WEB_URL) ?>,
    sig_web_lbl: <?= json_encode(DEFAULT_SIG_WEB_LBL) ?>,
    sig_email:   <?= json_encode(DEFAULT_SIG_EMAIL) ?>,
    sig_phone:   <?= json_encode(DEFAULT_SIG_PHONE) ?>,
  };
  let _sigLogoB64 = <?= json_encode($sig_fields['sig_logo']) ?>;

  function getSigVal(name) {
    const el = document.querySelector(`input[name="${name}"]`);
    return el ? el.value.trim() : '';
  }
  function esc(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function buildSigHtml() {
    const name   = getSigVal('sig_name');
    const title  = getSigVal('sig_title');
    const webUrl = getSigVal('sig_web_url');
    const webLbl = getSigVal('sig_web_lbl');
    const email  = getSigVal('sig_email');
    const phone  = getSigVal('sig_phone');

    let rows = '';
    if (name)  rows += `<tr><td style="padding-bottom:2px;"><strong style="color:#1C1C1E;">${esc(name)}</strong></td></tr>`;
    if (title) rows += `<tr><td style="color:#888;">${esc(title)}</td></tr>`;
    const links = [];
    if (webUrl && webLbl) links.push(`<a href="${esc(webUrl)}" style="color:#3D5C3A;text-decoration:none;">${esc(webLbl)}</a>`);
    if (email)  links.push(`<a href="mailto:${esc(email)}" style="color:#3D5C3A;text-decoration:none;">${esc(email)}</a>`);
    if (phone)  links.push(esc(phone));
    if (links.length) rows += `<tr><td style="padding-top:4px;">${links.join(' &nbsp;·&nbsp; ')}</td></tr>`;
    const textCol = `<table cellpadding="0" cellspacing="0" border="0">${rows}</table>`;

    let inner;
    if (_sigLogoB64) {
      const src = 'data:image/svg+xml;base64,' + _sigLogoB64;
      inner = `<tr><td style="padding-right:14px;vertical-align:middle"><img src="${src}" style="display:block;height:40px;width:auto;max-width:160px;"></td>`
            + `<td style="border-left:1px solid #E8E8E8;padding-left:14px;vertical-align:middle">${textCol}</td></tr>`;
    } else {
      inner = `<tr><td>${textCol}</td></tr>`;
    }
    return `<br><br><table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;font-size:12px;color:#555;">${inner}</table>`;
  }
  function updateSigPreview() {
    const prev = document.getElementById('sig-preview');
    if (prev) prev.innerHTML = buildSigHtml();
  }
  function previewLogo(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    if (file.size > 20480) { alert('Logo pārāk liels — maks. 20 KB.'); input.value = ''; return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      // base64 daļa aiz komata
      _sigLogoB64 = e.target.result.split(',')[1] || '';
      updateSigPreview();
    };
    reader.readAsDataURL(file);
  }
  function resetSig() {
    Object.entries(SIG_DEFAULTS).forEach(([k, v]) => {
      const el = document.querySelector(`input[name="${k}"]`);
      if (el) el.value = v;
    });
    updateSigPreview();
  }

  async function updateStatus(sel, slug) {
    const fd = new FormData();
    fd.append('update_status', '1');
    fd.append('slug', slug);
    fd.append('status', sel.value);
    try {
      await fetch('index.php', { method: 'POST', body: fd });
      // Update badge visually
      const badge = sel.closest('td').querySelector('.status-badge');
      const labels = {jauns:'Jauns',apstrade:'Apstrādē',pdf:'PDF gatavs',nosutits:'Nosūtīts',pabeigts:'Pabeigts'};
      if (badge) {
        badge.className = 'status-badge status-' + sel.value;
        badge.textContent = labels[sel.value] || sel.value;
      }
    } catch(e) {}
  }

  async function uploadPdf(input, slug) {
    if (!input.files.length) return;
    const file = input.files[0];
    const label = input.closest('label');
    label.textContent = '⏳ Augšupielādē...';
    const fd = new FormData();
    fd.append('slug',   slug);
    fd.append('secret', '<?= UPLOAD_SECRET ?>');
    fd.append('file',   file);
    try {
      const res  = await fetch('/api/upload-pdf.php', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success) {
        label.outerHTML = '<a class="act-btn act-pdf-ok" href="download.php?slug=' + slug + '&type=pdf" target="_blank">PDF ↓</a>';
      } else {
        label.textContent = '⚠ Kļūda';
        label.title = data.error || 'Nezināma kļūda';
      }
    } catch {
      label.textContent = '⚠ Kļūda';
    }
  }
  </script>

  <!-- ── TAB: E-PASTS ──────────────────────────────────────── -->
  <div class="admin-panel <?= $active_tab==='email' ? 'active' : '' ?>">

    <?php if (isset($_GET['notice'])): $sent_ok = $_GET['notice']==='sent'; ?>
      <div class="notice <?= $sent_ok ? 'success' : 'error' ?>">
        <?= $sent_ok ? 'E-pasts nosūtīts uz ' . h($_GET['to'] ?? '') : 'Sūtīšana neizdevās. Pārbaudi servera mail() konfigurāciju.' ?>
      </div>
    <?php endif; ?>
    <?php if (isset($email_notice)): ?>
      <div class="notice <?= $email_notice['type'] ?>"><?= h($email_notice['msg']) ?></div>
    <?php endif; ?>

    <!-- E-pasta apakšcilnes -->
    <?php $etab = $_GET['etab'] ?? 'inbox'; ?>
    <div style="display:flex;gap:0;border-bottom:1px solid var(--border);margin-bottom:20px;">
      <a href="?tab=email&etab=inbox"   style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;text-decoration:none;border-bottom:2px solid <?= $etab==='inbox'   ? 'var(--text)' : 'transparent' ?>;color:<?= $etab==='inbox'   ? 'var(--text)' : 'var(--text-3)' ?>">Iesūtne <?= count($inbox) ? '('.count($inbox).')' : '' ?></a>
      <a href="?tab=email&etab=sent"    style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;text-decoration:none;border-bottom:2px solid <?= $etab==='sent'    ? 'var(--text)' : 'transparent' ?>;color:<?= $etab==='sent'    ? 'var(--text)' : 'var(--text-3)' ?>">Izsūtītie <?= count($emails) ? '('.count($emails).')' : '' ?></a>
      <a href="?tab=email&etab=compose" style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;text-decoration:none;border-bottom:2px solid <?= $etab==='compose' ? 'var(--text)' : 'transparent' ?>;color:<?= $etab==='compose' ? 'var(--text)' : 'var(--text-3)' ?>">Rakstīt</a>
    </div>

    <!-- Iesūtne -->
    <?php if ($etab === 'inbox'): ?>
      <?php if ($imap_error): ?>
        <div class="notice error">IMAP kļūda: <?= h($imap_error) ?>. Pārbaudi IMAP_PASS konstantu.</div>
      <?php elseif (IMAP_PASS === 'NOMAINIT_UZ_PASTA_PAROLI'): ?>
        <div class="notice">Lai aktivizētu iesūtni — aizpildi <strong>IMAP_PASS</strong> konstanti failā <code>admin/index.php</code>.</div>
      <?php elseif (!function_exists('imap_open')): ?>
        <div class="notice error">PHP IMAP paplašinājums nav iespējots. Aktivizē cPanel → PHP Extensions → imap.</div>
      <?php endif; ?>

      <?php if ($open_email): ?>
        <!-- E-pasta lasīšanas skats -->
        <div style="border:1px solid var(--border);margin-bottom:20px;">
          <div style="padding:12px 16px;border-bottom:1px solid var(--border);background:var(--surface);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-weight:700;font-size:14px;margin-bottom:3px"><?= h($open_email['subject']) ?></div>
              <div style="font-family:var(--mono);font-size:10px;color:var(--text-3)"><?= h($open_email['from']) ?> · <?= h($open_email['date']) ?></div>
            </div>
            <a href="?tab=email&etab=inbox" class="act-btn">← Atpakaļ</a>
          </div>
          <div style="padding:20px 16px;font-size:13px;line-height:1.7;white-space:pre-wrap;max-height:500px;overflow-y:auto"><?= $open_email['body'] ?></div>
          <div style="padding:10px 16px;border-top:1px solid var(--border);background:var(--surface);">
            <a href="?tab=email&etab=compose&to=<?= urlencode($open_email['reply_to']) ?>" class="act-btn primary">Atbildēt</a>
          </div>
        </div>
      <?php else: ?>
        <table class="admin-table">
          <thead><tr><th>No</th><th>Tēma</th><th>Datums</th><th></th></tr></thead>
          <tbody>
            <?php if (empty($inbox)): ?>
              <tr class="empty-row"><td colspan="4">IESŪTNE TUKŠA</td></tr>
            <?php else: foreach ($inbox as $msg): ?>
              <tr style="<?= !$msg['seen'] ? 'font-weight:600' : '' ?>">
                <td style="font-size:11px;max-width:160px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis"><?= h($msg['from']) ?></td>
                <td style="font-size:12px;max-width:260px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis"><?= h($msg['subject']) ?></td>
                <td class="td-dim"><?= h($msg['date']) ?></td>
                <td>
                  <?php if (!$msg['seen']): ?>
                    <span style="font-family:var(--mono);font-size:9px;font-weight:700;color:#2D8A50;letter-spacing:.06em;margin-right:6px">JAUNS</span>
                  <?php endif; ?>
                  <a href="?tab=email&etab=inbox&read=<?= (int)$msg['uid'] ?>" class="act-btn primary">Lasīt</a>
                </td>
              </tr>
            <?php endforeach; endif; ?>
          </tbody>
        </table>
      <?php endif; ?>
    <?php endif; ?>

    <!-- Izsūtītie -->
    <?php if ($etab === 'sent'): ?>
      <table class="admin-table">
        <thead><tr><th>Adresāts</th><th>Tēma</th><th>Datums</th><th>Statuss</th></tr></thead>
        <tbody>
          <?php if (empty($emails)): ?>
            <tr class="empty-row"><td colspan="4">NAV IZSŪTĪTO E-PASTU</td></tr>
          <?php else: foreach ($emails as $em): ?>
            <tr>
              <td class="td-mono" style="font-size:11px"><?= h($em['to_email']) ?></td>
              <td style="font-size:12px;max-width:300px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis"><?= h($em['subject']) ?></td>
              <td class="td-dim"><?= fmt_date($em['sent_at']) ?></td>
              <td><span style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:<?= $em['status']==='sent' ? '#2D8A50' : '#C0392B' ?>"><?= h($em['status']) ?></span></td>
            </tr>
          <?php endforeach; endif; ?>
        </tbody>
      </table>
    <?php endif; ?>

    <!-- Rakstīt -->
    <?php if ($etab === 'compose'): ?>
      <div style="max-width:480px;">
        <form method="POST" enctype="multipart/form-data">
          <input type="hidden" name="send_email" value="1">
          <div class="form-row">
            <label class="form-label">Kam</label>
            <input type="email" name="email_to" class="form-input" placeholder="klients@example.com" value="<?= h($_GET['to'] ?? '') ?>" required>
          </div>
          <div class="form-row">
            <label class="form-label">Tēma</label>
            <input type="text" name="email_subject" class="form-input" placeholder="Jūsu projekta piedāvājums" required>
          </div>
          <div class="form-row">
            <label class="form-label">Ziņojums</label>
            <textarea name="email_body" class="form-textarea" style="min-height:160px" placeholder="Teksts..." required></textarea>
          </div>
          <div class="form-row">
            <label class="form-label">Pielikumi</label>
            <input type="file" name="email_attach[]" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.json,.txt" class="form-input" style="padding:6px;">
            <div style="font-size:10px;color:var(--text-3);margin-top:4px;">PDF, attēli, dokumenti · max 10 MB katrs</div>
          </div>
          <div style="margin:12px 0;padding:10px 14px;background:var(--surface);border:1px solid var(--border);font-size:11px;">
            <div style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--text-3);margin-bottom:6px;">Paraksts (rediģē → Iestatījumi)</div>
            <?= $current_signature ?>
          </div>
          <button type="submit" class="form-submit">Sūtīt e-pastu →</button>
        </form>
      </div>
    <?php endif; ?>

  </div><!-- /email -->

  <!-- ── TAB: IESTATĪJUMI ──────────────────────────────────── -->
  <div class="admin-panel <?= $active_tab==='settings' ? 'active' : '' ?>">

    <?php if (isset($_GET['saved'])): ?>
      <div class="notice success" style="margin-bottom:16px;">Iestatījumi saglabāti.</div>
    <?php endif; ?>

    <?php if (!empty($settings_notice)): ?>
      <div class="notice <?= $settings_notice['type'] ?>" style="margin-bottom:16px;"><?= htmlspecialchars($settings_notice['msg']) ?></div>
    <?php endif; ?>

    <div style="max-width:480px;">
      <form method="POST" enctype="multipart/form-data">
        <input type="hidden" name="save_settings" value="1">

        <div style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text-3);margin-bottom:16px;">E-pasta paraksts</div>

        <div style="display:grid;gap:12px;margin-bottom:24px;">
          <div>
            <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Vārds, uzvārds</label>
            <input type="text" name="sig_name" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_name'], ENT_QUOTES) ?>" placeholder="Aivars Karlsbergs" oninput="updateSigPreview()">
          </div>
          <div>
            <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Amats / Uzņēmums</label>
            <input type="text" name="sig_title" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_title'], ENT_QUOTES) ?>" placeholder="DEVBERG · Tīmekļa izstrāde" oninput="updateSigPreview()">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Mājaslapa (URL)</label>
              <input type="text" name="sig_web_url" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_web_url'], ENT_QUOTES) ?>" placeholder="https://www.aios.lv" oninput="updateSigPreview()">
            </div>
            <div>
              <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Mājaslapa (teksts)</label>
              <input type="text" name="sig_web_lbl" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_web_lbl'], ENT_QUOTES) ?>" placeholder="aios.lv" oninput="updateSigPreview()">
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">E-pasts</label>
              <input type="text" name="sig_email" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_email'], ENT_QUOTES) ?>" placeholder="info@aios.lv" oninput="updateSigPreview()">
            </div>
            <div>
              <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Tālrunis (neobligāts)</label>
              <input type="text" name="sig_phone" class="form-input" value="<?= htmlspecialchars($sig_fields['sig_phone'], ENT_QUOTES) ?>" placeholder="+371 2000 0000" oninput="updateSigPreview()">
            </div>
          </div>

          <!-- Logo -->
          <div style="border-top:1px solid var(--border);padding-top:14px;margin-top:4px;">
            <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:8px;">Logo (SVG · maks. 20 KB · augstums 40 px)</label>
            <?php if (!empty($sig_fields['sig_logo'])): ?>
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
                <img src="data:image/svg+xml;base64,<?= $sig_fields['sig_logo'] ?>" alt="Logo" style="height:40px;width:auto;max-width:160px;border:1px solid var(--border);padding:6px;background:#fff;">
                <button type="submit" name="remove_logo" value="1" class="act-btn" style="color:#c00;" onclick="return confirm('Dzēst logo?')">Dzēst ×</button>
              </div>
            <?php endif; ?>
            <input type="file" name="sig_logo_file" accept=".svg,image/svg+xml" style="font-size:12px;color:var(--text-2);" onchange="previewLogo(this)">
            <div style="font-size:10px;color:var(--text-3);margin-top:5px;">Logo parādīsies kreisajā pusē blakus vārdam.</div>
          </div>
        </div>

        <div style="margin-bottom:24px;">
          <div style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text-3);margin-bottom:10px;">Priekšskatījums</div>
          <div style="border:1px solid var(--border);padding:16px 20px;background:var(--surface);font-size:12px;color:var(--text);" id="sig-preview">
            <?= $current_signature ?>
          </div>
        </div>

        <!-- ── Rekvizīti ───────────────────────────────────────── -->
        <div style="border-top:1px solid var(--border);margin:28px 0 24px;padding-top:24px;">
          <div style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text-3);margin-bottom:16px;">Uzņēmuma rekvizīti (rēķiniem)</div>

          <div style="display:grid;gap:12px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Uzņēmuma nosaukums</label>
                <input type="text" name="rekv_company" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_company'], ENT_QUOTES) ?>" placeholder="DEVBERG SIA">
              </div>
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Reģistrācijas nr.</label>
                <input type="text" name="rekv_reg_nr" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_reg_nr'], ENT_QUOTES) ?>" placeholder="40000000000">
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">PVN reģ. nr. (neobligāts)</label>
                <input type="text" name="rekv_pvn_nr" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_pvn_nr'], ENT_QUOTES) ?>" placeholder="LV40000000000">
              </div>
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Juridiskā adrese</label>
                <input type="text" name="rekv_address" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_address'], ENT_QUOTES) ?>" placeholder="Rīga, Latvija">
              </div>
            </div>
            <div>
              <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Banka</label>
              <input type="text" name="rekv_bank" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_bank'], ENT_QUOTES) ?>" placeholder="Swedbank AS">
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">IBAN</label>
                <input type="text" name="rekv_iban" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_iban'], ENT_QUOTES) ?>" placeholder="LV00HABALV0000000000">
              </div>
              <div>
                <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">BIC/SWIFT</label>
                <input type="text" name="rekv_swift" class="form-input" value="<?= htmlspecialchars($rekv_fields['rekv_swift'], ENT_QUOTES) ?>" placeholder="HABALV22">
              </div>
            </div>
          </div>
        </div>

        <!-- ── Admin e-pasts ────────────────────────────────────── -->
        <div style="border-top:1px solid var(--border);margin:0 0 24px;padding-top:20px;">
          <div style="font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text-3);margin-bottom:10px;">Paziņojumi</div>
          <div>
            <label style="font-size:11px;color:var(--text-3);display:block;margin-bottom:4px;">Admin e-pasts (jaunu projektu paziņojumi)</label>
            <input type="email" name="admin_email" class="form-input" value="<?= htmlspecialchars($rekv_fields['admin_email'], ENT_QUOTES) ?>" placeholder="info@aios.lv">
            <div style="font-size:10px;color:var(--text-3);margin-top:4px;">Šeit tiks nosūtīti paziņojumi par jauniem projektiem. Agrāk bija kodēts — tagad maināms.</div>
          </div>
        </div>

        <button type="submit" class="form-submit">Saglabāt →</button>
        <button type="button" class="act-btn" style="margin-left:8px;" onclick="resetSig()">Atjaunot noklusēto</button>
      </form>
    </div>

  </div><!-- /settings -->

  </main>
</div><!-- /admin-wrap -->

<?php endif; ?>
</body>
</html>
