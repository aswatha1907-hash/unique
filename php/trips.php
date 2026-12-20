<?php
/* ============================================================
   Trip Tales — Trips CRUD Endpoints
   php/trips.php
   ============================================================ */

require_once __DIR__ . '/db.php';

setCORS();
$sess = authRequired();
$uid  = $sess['user_id'];
$pdo  = DB::conn();
$method = $_SERVER['REQUEST_METHOD'];
$id     = isset($_GET['id']) ? (int)$_GET['id'] : 0;

switch ($method) {

    /* ---- GET /php/trips.php — list all trips for user ---- */
    case 'GET':
        if ($id) {
            // Single trip with itinerary
            $stmt = $pdo->prepare('SELECT * FROM trips WHERE id = ? AND user_id = ?');
            $stmt->execute([$id, $uid]);
            $trip = $stmt->fetch();
            if (!$trip) { jsonResp(false, null, 'Trip not found', 404); }

            $acts = $pdo->prepare('SELECT * FROM itinerary_activities WHERE trip_id = ? ORDER BY day_number, time_slot');
            $acts->execute([$id]);
            $trip['activities'] = $acts->fetchAll();

            $exp = $pdo->prepare('SELECT * FROM expenses WHERE trip_id = ?');
            $exp->execute([$id]);
            $trip['expenses'] = $exp->fetchAll();

            jsonResp(true, $trip);
        } else {
            $stmt = $pdo->prepare(
                'SELECT t.*, 
                    (SELECT COUNT(*) FROM itinerary_activities WHERE trip_id = t.id) AS activity_count
                 FROM trips t WHERE t.user_id = ? ORDER BY t.created_at DESC'
            );
            $stmt->execute([$uid]);
            jsonResp(true, $stmt->fetchAll());
        }
        break;

    /* ---- POST /php/trips.php — create trip ---- */
    case 'POST':
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $required = ['destination', 'start_date', 'end_date', 'travellers'];
        foreach ($required as $f) {
            if (empty($body[$f])) { jsonResp(false, null, "Field '$f' is required.", 422); }
        }

        $stmt = $pdo->prepare(
            'INSERT INTO trips (user_id, destination, departure, start_date, end_date, travellers, travel_style, 
             interests, total_budget, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, "upcoming", NOW())'
        );
        $stmt->execute([
            $uid,
            $body['destination'],
            $body['departure']    ?? '',
            $body['start_date'],
            $body['end_date'],
            (int)($body['travellers'] ?? 1),
            $body['travel_style'] ?? 'Budget',
            json_encode($body['interests'] ?? []),
            (float)($body['total_budget'] ?? 0),
        ]);
        $tripId = (int)$pdo->lastInsertId();

        // Save activities if provided
        if (!empty($body['activities']) && is_array($body['activities'])) {
            saveActivities($pdo, $tripId, $body['activities']);
        }

        // Save expenses if provided
        if (!empty($body['expenses']) && is_array($body['expenses'])) {
            saveExpenses($pdo, $tripId, $body['expenses']);
        }

        $created = $pdo->prepare('SELECT * FROM trips WHERE id = ?');
        $created->execute([$tripId]);
        jsonResp(true, $created->fetch(), 'Trip saved successfully!', 201);
        break;

    /* ---- PUT /php/trips.php?id=X — update trip ---- */
    case 'PUT':
        if (!$id) { jsonResp(false, null, 'Trip ID required', 400); }
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        // Ownership check
        $own = $pdo->prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?');
        $own->execute([$id, $uid]);
        if (!$own->fetch()) { jsonResp(false, null, 'Not found', 404); }

        $pdo->prepare(
            'UPDATE trips SET destination=?, departure=?, start_date=?, end_date=?, travellers=?,
             travel_style=?, interests=?, total_budget=?, status=?, updated_at=NOW() WHERE id=?'
        )->execute([
            $body['destination']  ?? '',
            $body['departure']    ?? '',
            $body['start_date']   ?? '',
            $body['end_date']     ?? '',
            (int)($body['travellers']  ?? 1),
            $body['travel_style'] ?? 'Budget',
            json_encode($body['interests'] ?? []),
            (float)($body['total_budget'] ?? 0),
            $body['status']       ?? 'upcoming',
            $id,
        ]);

        // Refresh activities
        if (isset($body['activities'])) {
            $pdo->prepare('DELETE FROM itinerary_activities WHERE trip_id = ?')->execute([$id]);
            saveActivities($pdo, $id, $body['activities']);
        }

        // Refresh expenses
        if (isset($body['expenses'])) {
            $pdo->prepare('DELETE FROM expenses WHERE trip_id = ?')->execute([$id]);
            saveExpenses($pdo, $id, $body['expenses']);
        }

        $updated = $pdo->prepare('SELECT * FROM trips WHERE id = ?');
        $updated->execute([$id]);
        jsonResp(true, $updated->fetch(), 'Trip updated.');
        break;

    /* ---- DELETE /php/trips.php?id=X ---- */
    case 'DELETE':
        if (!$id) { jsonResp(false, null, 'Trip ID required', 400); }
        $own = $pdo->prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?');
        $own->execute([$id, $uid]);
        if (!$own->fetch()) { jsonResp(false, null, 'Not found', 404); }

        $pdo->prepare('DELETE FROM itinerary_activities WHERE trip_id = ?')->execute([$id]);
        $pdo->prepare('DELETE FROM expenses WHERE trip_id = ?')->execute([$id]);
        $pdo->prepare('DELETE FROM trips WHERE id = ?')->execute([$id]);
        jsonResp(true, null, 'Trip deleted.');
        break;

    default:
        jsonResp(false, null, 'Method not allowed', 405);
}

/* ---- Helpers ---- */
function saveActivities(PDO $pdo, int $tripId, array $activities): void {
    $ins = $pdo->prepare(
        'INSERT INTO itinerary_activities (trip_id, day_number, time_slot, title, category, notes, created_at)
         VALUES (?, ?, ?, ?, ?, ?, NOW())'
    );
    foreach ($activities as $a) {
        $ins->execute([
            $tripId,
            (int)($a['day']      ?? 1),
            $a['time']           ?? '09:00',
            $a['title']          ?? '',
            $a['category']       ?? 'sightseeing',
            $a['notes']          ?? '',
        ]);
    }
}

function saveExpenses(PDO $pdo, int $tripId, array $expenses): void {
    $ins = $pdo->prepare(
        'INSERT INTO expenses (trip_id, category, amount, created_at) VALUES (?, ?, ?, NOW())'
    );
    foreach ($expenses as $e) {
        $ins->execute([$tripId, $e['category'] ?? 'Other', (float)($e['amount'] ?? 0)]);
    }
}
