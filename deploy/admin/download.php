<?php
/**
 * AIOS — Failu lejupielāde (admin)
 * admin/download.php?slug=[slug]&type=blueprint|pdf
 */
session_name('aios_admin');
session_start();

if (empty($_SESSION['aios_admin_ok'])) {
    http_response_code(403);
    exit('Nav piekļuves');
}

require_once '../api/db.php';

$slug = preg_replace('/[^a-z0-9\-]/', '', $_GET['slug'] ?? '');
$type = $_GET['type'] ?? 'blueprint';
if (!$slug) { http_response_code(400); exit('Nav slug'); }

try {
    $pdo = db_connect();

    if ($type === 'pdf') {
        $stmt = $pdo->prepare("SELECT pdf_data, pdf_filename FROM aios_projects WHERE slug = ?");
        $stmt->execute([$slug]);
        $row = $stmt->fetch();

        if (!$row || empty($row['pdf_data'])) {
            http_response_code(404);
            header('Content-Type: text/plain; charset=utf-8');
            exit('PDF nav augšupielādēts šim projektam.');
        }

        $filename = $row['pdf_filename'] ?: ($slug . '-proposal.pdf');
        header('Content-Type: application/pdf');
        header('Content-Disposition: inline; filename="' . $filename . '"');
        header('Content-Length: ' . strlen($row['pdf_data']));
        header('Cache-Control: private, max-age=3600');
        echo $row['pdf_data'];

    } else {
        $stmt = $pdo->prepare("SELECT blueprint FROM aios_projects WHERE slug = ?");
        $stmt->execute([$slug]);
        $row = $stmt->fetch();

        if (!$row) { http_response_code(404); exit('Nav atrasts'); }

        header('Content-Type: application/json; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $slug . '-blueprint.json"');
        echo $row['blueprint'];
    }

} catch (PDOException $e) {
    http_response_code(500);
    exit('DB kļūda');
}
