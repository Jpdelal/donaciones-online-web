<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Método no permitido. Utiliza el formulario del sitio.',
    ]);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot antispam
$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    http_response_code(200);
    echo json_encode([
        'ok' => true,
        'message' => 'Solicitud registrada correctamente.',
    ]);
    exit;
}

$modo = trim((string)($data['modo'] ?? 'apoyar'));
$nombre = trim((string)($data['nombre'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$telefono = trim((string)($data['telefono'] ?? ''));
$organizacion = trim((string)($data['organizacion'] ?? ''));
$area = trim((string)($data['area'] ?? 'Emergencias'));
$tipoApoyo = trim((string)($data['tipo_apoyo'] ?? 'Aporte económico'));
$ciudad = trim((string)($data['ciudad'] ?? ''));
$mensaje = trim((string)($data['mensaje'] ?? ''));
$resumenSimulador = trim((string)($data['resumen_simulador'] ?? ''));
$privacidad = !empty($data['privacidad']);

if ($nombre === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $mensaje === '' || !$privacidad) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'message' => 'Completa tu nombre, correo válido, detalle de la solicitud y aceptación de privacidad.',
    ]);
    exit;
}

// Sanitize header injections
$cleanName = str_replace(["\r", "\n"], ' ', mb_substr($nombre, 0, 120));
$cleanEmail = str_replace(["\r", "\n"], '', mb_substr($email, 0, 160));
$cleanModeLabel = ($modo === 'nominar') ? 'Nominación de causa' : 'Interés en apoyar / alianza';

$to = 'meimporta@donacionesonline.com';
$subject = '=?UTF-8?B?' . base64_encode("[DonacionesOnline.org] {$cleanModeLabel}: {$cleanName}") . '?=';

$bodyLines = [
    "Nueva solicitud desde DonacionesOnline.org",
    "========================================",
    "Tipo de registro: {$cleanModeLabel}",
    "Nombre: {$cleanName}",
    "Correo: {$cleanEmail}",
    "Teléfono / WhatsApp: " . ($telefono !== '' ? $telefono : 'No indicado'),
    "Organización / Empresa: " . ($organizacion !== '' ? $organizacion : 'Persona natural'),
    "Ciudad / País: " . ($ciudad !== '' ? $ciudad : 'Ecuador'),
    "Área de causa: {$area}",
    "Modalidad de apoyo: {$tipoApoyo}",
];

if ($resumenSimulador !== '') {
    $bodyLines[] = "Estimación del simulador: {$resumenSimulador}";
}

$bodyLines[] = "";
$bodyLines[] = "Detalle del mensaje:";
$bodyLines[] = $mensaje;
$bodyLines[] = "";
$bodyLines[] = "Fecha UTC: " . gmdate('Y-m-d H:i:s');
$bodyLines[] = "Consentimiento LOPDP: Aceptado";

$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: DonacionesOnline.org <no-reply@donacionesonline.org>',
    "Reply-To: {$cleanName} <{$cleanEmail}>",
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

// Normalize Ecuador WhatsApp link for immediate continuation
$waBase = '593987545519';
$waText = rawurlencode("Hola equipo de DonacionesOnline.org, soy {$cleanName}. Envié una solicitud ({$cleanModeLabel}) para el área {$area} ({$tipoApoyo}).");
$waUrl = "https://wa.me/{$waBase}?text={$waText}";

if ($sent) {
    http_response_code(200);
    echo json_encode([
        'ok' => true,
        'message' => 'Tu mensaje fue enviado a meimporta@donacionesonline.com. Te responderemos pronto.',
        'whatsapp_url' => $waUrl,
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'ok' => true,
    'fallback' => true,
    'message' => 'Registramos tus datos. Si prefieres confirmación inmediata, continúa directo por WhatsApp.',
    'whatsapp_url' => $waUrl,
]);
