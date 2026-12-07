<?php
/*
 * Contact form handler (FR-07, NFR-05, AC-06).
 * Checks the fields again on the server, drops obvious bots, appends the message as one JSON line
 * to data/messages.log (the data/ folder is closed to the web by data/.htaccess), and sends the
 * visitor back to contact.html with ?status=sent|invalid|error in their language.
 * Nothing the visitor typed is ever printed back into a page.
 */
declare(strict_types=1);

const LANGS = ['kk', 'ru', 'en'];
const MAX = ['name' => 100, 'email' => 254, 'message' => 2000];
const MIN_SECONDS = 3;          // a person needs at least this long to fill the form
const LOG_FILE = __DIR__ . '/data/messages.log';
const RATE_FILE = __DIR__ . '/data/rate.json';
const MAX_LOG_BYTES = 1048576;  // 1 MB: refuse to grow past it (review R2)
const MAX_PER_HOUR = 5;         // messages per visitor per hour (review R2)

function back(string $status, string $lang): void
{
    header('Location: contact.html?lang=' . $lang . '&status=' . $status, true, 303);
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

$lang = in_array(field('lang'), LANGS, true) ? field('lang') : 'en';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    back('invalid', $lang);
}

// Bots: the hidden "website" field is filled, or the form came back faster than a person types.
// started is 0 when JavaScript is off: then only the honeypot applies (review R1).
$started = (int) field('started');
if (field('website') !== '' || ($started > 0 && time() - $started < MIN_SECONDS)) {
    back('sent', $lang);   // say "sent" so the bot learns nothing; nothing is stored
}

$name = field('name');
$email = field('email');
$message = field('message');

$valid = $name !== '' && mb_strlen($name) <= MAX['name']
    && filter_var($email, FILTER_VALIDATE_EMAIL) !== false && mb_strlen($email) <= MAX['email']
    && mb_strlen($message) >= 10 && mb_strlen($message) <= MAX['message'];

if (!$valid) {
    back('invalid', $lang);
}

$line = json_encode([
    'date' => gmdate('c'),
    'lang' => $lang,
    'name' => $name,
    'email' => $email,
    'message' => $message,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";

// Rate limit per visitor. The IP is stored only as a salted hash, never in the clear.
$visitor = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . __FILE__);
$now = time();
$rate = @json_decode((string) @file_get_contents(RATE_FILE), true);
$rate = is_array($rate) ? $rate : [];
foreach ($rate as $key => $times) {
    $rate[$key] = array_values(array_filter((array) $times, fn($t) => $now - (int) $t < 3600));
    if (!$rate[$key]) {
        unset($rate[$key]);
    }
}
if (count($rate[$visitor] ?? []) >= MAX_PER_HOUR) {
    back('error', $lang);
}
if (is_file(LOG_FILE) && filesize(LOG_FILE) > MAX_LOG_BYTES) {
    back('error', $lang);
}
$rate[$visitor][] = $now;
@file_put_contents(RATE_FILE, json_encode($rate), LOCK_EX);

$ok = @file_put_contents(LOG_FILE, $line, FILE_APPEND | LOCK_EX);
back($ok === false ? 'error' : 'sent', $lang);
