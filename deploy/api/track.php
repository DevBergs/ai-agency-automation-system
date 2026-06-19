<?php
/**
 * AIOS — Analytics Event Tracker v2.1
 * POST /api/track.php
 * Saglabā: event_type, page, device, referrer, ua, label, country, city, session_id, ip
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')    { echo json_encode(['ok' => false]); exit; }

function ok()  { echo json_encode(['ok' => true]);  exit; }

$raw = file_get_contents('php://input', false, null, 0, 8192);
if (!$raw) ok();

$event = json_decode($raw, true);
if (!$event || json_last_error() !== JSON_ERROR_NONE) ok();

$allowed_types = ['page_view','page_exit','section_view','step_view','cta_click','form_submit','drop_off'];
$type = $event['type'] ?? '';
if (!in_array($type, $allowed_types, true)) ok();

$session_id   = substr(preg_replace('/[^a-zA-Z0-9]/', '', $event['sid']  ?? ''), 0, 32);
$page         = substr(basename($event['page']     ?? ''), 0, 64);
$section_step = substr($event['section'] ?? $event['step'] ?? '', 0, 32);
$ip           = substr($_SERVER['REMOTE_ADDR'] ?? '', 0, 45);
$device       = substr(preg_replace('/[^a-z]/', '', strtolower($event['device'] ?? '')), 0, 16);
$referrer     = substr($event['referrer']  ?? '', 0, 400);
$user_agent   = substr($event['ua']        ?? '', 0, 400);
$label        = substr($event['label']     ?? '', 0, 255);
$utm_source   = substr(preg_replace('/[^a-zA-Z0-9_\-\.]/', '', $event['utm_source']   ?? ''), 0, 100) ?: null;
$utm_medium   = substr(preg_replace('/[^a-zA-Z0-9_\-\.]/', '', $event['utm_medium']   ?? ''), 0, 100) ?: null;
$utm_campaign = substr($event['utm_campaign'] ?? '', 0, 200) ?: null;

if (!$session_id) ok();

// ── IP Ģeolokācija (tikai page_view, kešots 24h) ──────────────────────────────
$country = null;
$city    = null;

if ($type === 'page_view' && $ip && !in_array($ip, ['127.0.0.1','::1'], true)) {
    $cache_file = sys_get_temp_dir() . '/aios_geo_' . md5($ip) . '.json';

    $geo = null;
    if (file_exists($cache_file) && (time() - filemtime($cache_file)) < 86400) {
        $geo = json_decode(file_get_contents($cache_file), true);
    }

    if (!$geo) {
        $ctx = stream_context_create(['http' => ['timeout' => 2, 'ignore_errors' => true]]);
        $raw_geo = @file_get_contents(
            'http://ip-api.com/json/' . urlencode($ip) . '?fields=status,country,countryCode,city',
            false, $ctx
        );
        if ($raw_geo) {
            $geo = json_decode($raw_geo, true);
            if (($geo['status'] ?? '') === 'success') {
                @file_put_contents($cache_file, json_encode($geo));
            } else {
                $geo = null;
            }
        }
    }

    if ($geo) {
        $country = substr($geo['countryCode'] ?? '', 0, 2) ?: null;
        $city    = substr($geo['city']        ?? '', 0, 80) ?: null;
    }
}

// ── Saglabā DB ────────────────────────────────────────────────────────────────
try {
    require_once 'db.php';
    $pdo = db_connect();

    $pdo->prepare(
        "INSERT INTO aios_analytics
           (event_type, page, section_step, session_id, ip, device, referrer, user_agent, label, country, city, utm_source, utm_medium, utm_campaign)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )->execute([
        $type,
        $page,
        $section_step ?: null,
        $session_id,
        $ip,
        $device      ?: null,
        $referrer    ?: null,
        $user_agent  ?: null,
        $label       ?: null,
        $country,
        $city,
        $utm_source,
        $utm_medium,
        $utm_campaign,
    ]);

    ok();
} catch (Exception $e) {
    ok();
}
