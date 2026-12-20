<?php
/* ============================================================
   Trip Tales — Database Connection (PDO)
   php/db.php
   ============================================================ */

require_once __DIR__ . '/config.php';

class DB {
    private static ?PDO $instance = null;

    public static function conn(): PDO {
        if (self::$instance === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                DB_HOST, DB_PORT, DB_NAME, DB_CHARSET
            );
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];
            try {
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
            } catch (PDOException $e) {
                // Return a JSON error so AJAX callers get a clean response
                http_response_code(503);
                header('Content-Type: application/json');
                die(json_encode(['success' => false, 'error' => 'Database unavailable. Please set up XAMPP MySQL and run database.sql.']));
            }
        }
        return self::$instance;
    }
}

/* ---- Convenience helpers ---- */
function jsonResp(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json');
    $payload = ['success' => $ok];
    if ($msg)  $payload['message'] = $msg;
    if ($data !== null) $payload['data'] = $data;
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

function authRequired(): array {
    session_name(SESSION_NAME);
    session_start();
    if (empty($_SESSION['user_id'])) {
        jsonResp(false, null, 'Not authenticated', 401);
    }
    return $_SESSION;
}

function setCORS(): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (in_array($origin, ALLOWED_ORIGINS, true)) {
        header("Access-Control-Allow-Origin: $origin");
    }
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
}
