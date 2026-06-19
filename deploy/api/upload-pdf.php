<?php
/**
 * AIOS — PDF Upload Handler
 * POST /api/upload-pdf.php
 * multipart/form-data: slug, secret, file (PDF)
 *
 * Augšupielādē PDF datubāzē pēc lokālas ģenerēšanas.
 * Aizsargāts ar slepeno atslēgu (UPLOAD_SECRET).
 *
 * ► Nomainīt UPLOAD_SECRET uz unikālu virkni pirms deploy!
 *
 * Izmantošana:
 *   curl -X POST https://www.aios.lv/api/upload-pdf.php \
 *     -F slug=projekta-slug \
 *     -F secret=TAVA_ATSLEGA \
 *     -F file=@/cels/uz/proposal.pdf
 */

require_once 'db.php';

header('Content-Type: application/json; charset=utf-8');

define('UPLOAD_SECRET', getenv('UPLOAD_SECRET') ?: 'change-me-to-a-random-64-char-string');
define('MAX_PDF_SIZE',  20 * 1024 * 1024);                // 20 MB limits

/* ─── Tikai POST ───────────────────────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

/* ─── Autentifikācija ──────────────────────────────────────────── */
$secret = $_POST['secret'] ?? '';
if (!hash_equals(UPLOAD_SECRET, $secret)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Nepareiza atslēga']);
    exit;
}

/* ─── Validē slug ──────────────────────────────────────────────── */
$slug = preg_replace('/[^a-z0-9\-]/', '', strtolower($_POST['slug'] ?? ''));
if (!$slug) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Trūkst slug']);
    exit;
}

/* ─── Validē augšupielādēto failu ──────────────────────────────── */
if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    $uploadErr = $_FILES['file']['error'] ?? 'nav faila';
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Fails nav augšupielādēts', 'code' => $uploadErr]);
    exit;
}

if ($_FILES['file']['size'] > MAX_PDF_SIZE) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'Fails pārāk liels (max 20 MB)']);
    exit;
}

/* ─── Pārbauda MIME tipu ────────────────────────────────────────── */
$finfo    = finfo_open(FILEINFO_MIME_TYPE);
$mimeType = finfo_file($finfo, $_FILES['file']['tmp_name']);
finfo_close($finfo);

if ($mimeType !== 'application/pdf') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Tikai PDF atļauts (saņemts: ' . $mimeType . ')']);
    exit;
}

/* ─── Lasa PDF datus ───────────────────────────────────────────── */
$pdfData  = file_get_contents($_FILES['file']['tmp_name']);
$filename = $slug . '-proposal.pdf';
$token    = bin2hex(random_bytes(32)); // unikāls piekļuves tokens

/* ─── Saglabā datubāzē ─────────────────────────────────────────── */
try {
    $pdo  = db_connect();
    $stmt = $pdo->prepare(
        'UPDATE aios_projects
         SET pdf_data = :pdf, pdf_filename = :fn, pdf_token = :token, updated_at = NOW()
         WHERE slug = :slug'
    );
    $stmt->bindValue(':pdf',   $pdfData, PDO::PARAM_LOB);
    $stmt->bindValue(':fn',    $filename);
    $stmt->bindValue(':token', $token);
    $stmt->bindValue(':slug',  $slug);
    $stmt->execute();

    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'Projekts nav atrasts: ' . $slug]);
        exit;
    }

    $pdfUrl = '/api/pdf.php?slug=' . urlencode($slug) . '&token=' . $token;

    echo json_encode([
        'success'  => true,
        'slug'     => $slug,
        'filename' => $filename,
        'size'     => strlen($pdfData),
        'token'    => $token,
        'url'      => $pdfUrl,
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'DB kļūda: ' . $e->getMessage()]);
}
