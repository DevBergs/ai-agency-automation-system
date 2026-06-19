<?php
/**
 * AIOS — PDF Serve Handler
 * GET /api/pdf.php?slug=project-slug&type=proposal
 *
 * Izsūta ģenerēto PDF failu klientam no MySQL datubāzes.
 */

require_once 'db.php';

/* ─── Validē slug un token ─────────────────────────────────────── */
$slug  = preg_replace('/[^a-z0-9\-]/', '', strtolower($_GET['slug'] ?? ''));
$token = preg_replace('/[^a-f0-9]/', '', strtolower($_GET['token'] ?? ''));

if (!$slug) {
    http_response_code(400);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Trūkst slug parametrs']);
    exit;
}

if (!$token || strlen($token) !== 64) {
    http_response_code(403);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Nav piekļuves']);
    exit;
}

/* ─── Ielasa PDF no MySQL ──────────────────────────────────────── */
try {
    $pdo  = db_connect();
    $stmt = $pdo->prepare(
        'SELECT pdf_data, pdf_filename FROM aios_projects WHERE slug = :slug AND pdf_token = :token LIMIT 1'
    );
    $stmt->execute([':slug' => $slug, ':token' => $token]);
    $row = $stmt->fetch();
} catch (PDOException $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'DB kļūda', 'message' => $e->getMessage()]);
    exit;
}

/* ─── Pārbauda vai PDF eksistē ─────────────────────────────────── */
if (!$row || empty($row['pdf_data'])) {
    http_response_code(404);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error'   => 'PDF nav pieejams',
        'message' => 'PDF tiek sagatavots. Mēģiniet vēlreiz pēc dažām minūtēm.',
        'slug'    => $slug,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/* ─── Izsūta PDF ───────────────────────────────────────────────── */
$filename = $row['pdf_filename'] ?: ($slug . '-proposal.pdf');
$pdfData  = $row['pdf_data'];

header('Content-Type: application/pdf');
header('Content-Disposition: inline; filename="' . $filename . '"');
header('Content-Length: ' . strlen($pdfData));
header('Cache-Control: private, max-age=3600');
header('X-Content-Type-Options: nosniff');

echo $pdfData;
