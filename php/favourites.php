<?php
/* ============================================================
   Trip Tales — Favourites Endpoints
   php/favourites.php
   ============================================================ */

require_once __DIR__ . '/db.php';

setCORS();
$sess = authRequired();
$uid  = $sess['user_id'];
$pdo  = DB::conn();
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->prepare('SELECT destination_slug FROM favourites WHERE user_id = ?');
        $stmt->execute([$uid]);
        $favs = array_column($stmt->fetchAll(), 'destination_slug');
        jsonResp(true, $favs);
        break;

    case 'POST':
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $slug = trim($body['slug'] ?? '');
        if (!$slug) { jsonResp(false, null, 'Slug required', 400); }

        // Toggle
        $chk = $pdo->prepare('SELECT id FROM favourites WHERE user_id = ? AND destination_slug = ?');
        $chk->execute([$uid, $slug]);
        if ($chk->fetch()) {
            $pdo->prepare('DELETE FROM favourites WHERE user_id = ? AND destination_slug = ?')->execute([$uid, $slug]);
            jsonResp(true, ['action' => 'removed'], 'Removed from favourites.');
        } else {
            $pdo->prepare('INSERT INTO favourites (user_id, destination_slug, created_at) VALUES (?, ?, NOW())')->execute([$uid, $slug]);
            jsonResp(true, ['action' => 'added'], 'Added to favourites!');
        }
        break;

    default:
        jsonResp(false, null, 'Method not allowed', 405);
}
