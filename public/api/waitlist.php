<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'method_not_allowed']);
    exit;
}

$configPath = __DIR__ . '/waitlist-config.php';

if (!is_readable($configPath)) {
    http_response_code(503);
    echo json_encode(['error' => 'misconfigured']);
    exit;
}

/** @var array{notify_to: string, from: string, log_file?: string} $config */
$config = require $configPath;

$raw = file_get_contents('php://input');
$body = json_decode($raw ?: '', true);

if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_body']);
    exit;
}

$email = isset($body['email']) ? trim((string) $body['email']) : '';
$website = isset($body['website']) ? trim((string) $body['website']) : '';

// Honeypot tripped — pretend success
if ($website !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'invalid_email']);
    exit;
}

$normalizedEmail = strtolower($email);

if (!empty($config['log_file'])) {
    $line = date('c') . "\t" . $normalizedEmail . "\n";
    file_put_contents($config['log_file'], $line, FILE_APPEND | LOCK_EX);
}

$subject = 'RemapperAI waitlist signup';
$message = "New waitlist signup: {$normalizedEmail}";
$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/plain; charset=utf-8',
    'From: ' . $config['from'],
];

$sent = mail($config['notify_to'], $subject, $message, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(502);
    echo json_encode(['error' => 'upstream']);
    exit;
}

echo json_encode(['ok' => true]);
