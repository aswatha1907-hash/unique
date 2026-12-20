<?php
/* ============================================================
   Trip Tales — Authentication Endpoints
   php/auth.php
   Endpoints: register, login, logout, me
   ============================================================ */

require_once __DIR__ . '/db.php';

setCORS();
session_name(SESSION_NAME);
session_set_cookie_params(['lifetime' => SESSION_LIFETIME, 'httponly' => true, 'samesite' => 'Lax']);
session_start();

$action = $_GET['action'] ?? '';
$pdo    = DB::conn();

switch ($action) {

    /* ---- Register ---- */
    case 'register':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') { jsonResp(false, null, 'POST required', 405); }
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        $name     = trim($body['name']     ?? '');
        $email    = strtolower(trim($body['email'] ?? ''));
        $password = $body['password']      ?? '';
        $confirm  = $body['confirm']       ?? '';

        // Validation
        $errors = [];
        if (strlen($name) < 2)                         $errors[] = 'Name must be at least 2 characters.';
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Enter a valid email address.';
        if (trim($password) === '')                    $errors[] = 'Password is required.';
        if ($password !== $confirm)                     $errors[] = 'Passwords do not match.';

        if ($errors) { jsonResp(false, ['fields' => $errors], implode(' ', $errors), 422); }

        // Duplicate check
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->execute([$email]);
        if ($stmt->fetch()) { jsonResp(false, null, 'An account with this email already exists.', 409); }

        // Create
        $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => BCRYPT_COST]);
        $ins  = $pdo->prepare('INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, NOW())');
        $ins->execute([$name, $email, $hash]);
        $uid = (int) $pdo->lastInsertId();

        $_SESSION['user_id']   = $uid;
        $_SESSION['user_name'] = $name;
        $_SESSION['user_email']= $email;

        jsonResp(true, ['id' => $uid, 'name' => $name, 'email' => $email], 'Account created successfully!');
        break;

    /* ---- Login ---- */
    case 'login':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') { jsonResp(false, null, 'POST required', 405); }
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        $email    = strtolower(trim($body['email']    ?? ''));
        $password = $body['password'] ?? '';

        if (!$email || !$password) { jsonResp(false, null, 'Email and password are required.', 400); }

        $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ?');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            jsonResp(false, null, 'Invalid email or password.', 401);
        }

        // Rehash if needed
        if (password_needs_rehash($user['password_hash'], PASSWORD_BCRYPT, ['cost' => BCRYPT_COST])) {
            $newHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => BCRYPT_COST]);
            $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([$newHash, $user['id']]);
        }

        // Update last login
        $pdo->prepare('UPDATE users SET last_login = NOW() WHERE id = ?')->execute([$user['id']]);

        $_SESSION['user_id']    = (int) $user['id'];
        $_SESSION['user_name']  = $user['name'];
        $_SESSION['user_email'] = $user['email'];

        jsonResp(true, ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']], 'Login successful!');
        break;

    /* ---- Logout ---- */
    case 'logout':
        $_SESSION = [];
        if (isset($_COOKIE[session_name()])) {
            setcookie(session_name(), '', time() - 3600, '/');
        }
        session_destroy();
        jsonResp(true, null, 'Logged out successfully.');
        break;

    /* ---- Me (session check) ---- */
    case 'me':
        if (!empty($_SESSION['user_id'])) {
            jsonResp(true, [
                'id'    => $_SESSION['user_id'],
                'name'  => $_SESSION['user_name'],
                'email' => $_SESSION['user_email'],
            ]);
        }
        jsonResp(false, null, 'Not authenticated', 401);
        break;

    /* ---- Reset password request ---- */
    case 'reset_request':
        // In production: send email with reset token
        // For demo, just return success
        $body  = json_decode(file_get_contents('php://input'), true) ?? [];
        $email = strtolower(trim($body['email'] ?? ''));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { jsonResp(false, null, 'Enter a valid email.', 400); }
        // Always return OK to prevent email enumeration
        jsonResp(true, null, 'If this email exists, a reset link has been sent (demo mode — no email sent).');
        break;

    default:
        jsonResp(false, null, 'Unknown action', 404);
}
