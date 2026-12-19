<?php
// Receives the inquiry form and emails it to the studio.
declare(strict_types=1);

const TO = 'info@luxestudios.ca';
// Must be an address on this domain or most inboxes will reject the message.
const FROM = 'info@luxestudios.ca';
// HubSpot: "Luxe Studios Website Inquiry" form. These IDs are public, not secrets.
const HUBSPOT_URL = 'https://api.hsforms.com/submissions/v3/integration/submit/344017762/f1403fe2-7e1e-41fc-968d-5effe589b127';

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function respond(bool $ok, int $status, string $message): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode(['ok' => $ok, 'message' => $message]);
    } else {
        header('Location: ' . ($ok ? '/thank-you/' : '/contact-us/?error=1#inquiry'), true, 303);
    }
    exit;
}

// Creates or updates the contact in HubSpot. Relationship is deliberately not sent,
// so a returning client is never relabelled as a new lead.
function sendToHubSpot(array $fields): bool
{
    $list = [];
    foreach ($fields as $name => $value) {
        if ($value !== '') $list[] = ['name' => $name, 'value' => $value];
    }
    $curl = curl_init(HUBSPOT_URL);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode(['fields' => $list]),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
    ]);
    $response = curl_exec($curl);
    $status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    if ($status === 200) return true;
    error_log('HubSpot inquiry failed: ' . $status . ' ' . substr((string) $response, 0, 500));
    return false;
}

function field(string $name, int $max, bool $multiline = false): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) return '';
    $value = trim($multiline ? str_replace("\r", '', $value) : preg_replace('/[\r\n]+/', ' ', $value));
    return mb_substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(false, 405, 'Method not allowed.');

// Honeypot: people never see this field. Pretend it worked.
if (field('website', 200) !== '') respond(true, 200, 'Thanks.');

$name    = field('name', 120);
$email   = field('email', 200);
$message = field('message', 4000, true);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 422, 'Please add your name, a valid email and a short message.');
}

$lines = [
    'Name' => $name,
    'Email' => $email,
    'Phone' => field('phone', 60),
    'Looking for' => field('service', 60),
    'Event date' => field('date', 30),
    'Venue or city' => field('venue', 160),
    'Budget' => field('budget', 80),
    'Heard about us' => field('source', 60),
];
$body = '';
foreach ($lines as $label => $value) $body .= $label . ': ' . ($value === '' ? '-' : $value) . "\n";
$body .= "\n" . $message . "\n";

$subject = '=?UTF-8?B?' . base64_encode('New inquiry from ' . $name) . '?=';
$headers = [
    'From' => 'Luxe Studios Website <' . FROM . '>',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
];

[$first, $last] = array_pad(explode(' ', $name, 2), 2, '');
$contact = [
    'email' => $email,
    'firstname' => $first,
    'lastname' => $last,
    'phone' => $lines['Phone'],
    'city' => $lines['Venue or city'],
    'wedding_date' => $lines['Event date'],
    'business' => 'Luxe Studios',
    'message' => $body,
];
// An oddly written phone number can reject the whole submission, so retry without it.
// The number is still in the message.
$saved = sendToHubSpot($contact) || ($contact['phone'] !== '' && sendToHubSpot(['phone' => ''] + $contact));
$sent = mail(TO, $subject, $body, $headers, '-f' . FROM);

// The inquiry is safe if either route took it.
if (!$sent && !$saved) {
    respond(false, 500, 'We could not send your message.');
}
respond(true, 200, 'Thanks, your inquiry is on its way.');
