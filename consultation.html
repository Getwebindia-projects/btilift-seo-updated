<?php
declare(strict_types=1);
session_start();
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $payload): void { http_response_code($status); echo json_encode($payload); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['success' => false, 'message' => 'Method not allowed.']);
if (!empty($_POST['website'])) reply(400, ['success' => false, 'message' => 'Invalid submission.']);
if (!empty($_SESSION['consultation_last']) && time() - (int) $_SESSION['consultation_last'] < 60) reply(429, ['success' => false, 'message' => 'Please wait before submitting again.']);

$allowed = ['full_name','mobile','email','location','elevator_type','requirement_type','building_type','floors','stops','capacity','project_stage','timeline','budget','message','consent'];
$data = [];
foreach ($allowed as $field) $data[$field] = trim((string) ($_POST[$field] ?? ''));
foreach (['full_name','mobile','location','elevator_type','requirement_type','building_type','floors'] as $field) if ($data[$field] === '') reply(422, ['success' => false, 'message' => 'Please complete all required fields.']);
$mobile = preg_replace('/[\s-]+/', '', $data['mobile']);
if (!preg_match('/^[6-9][0-9]{9}$/', $mobile)) reply(422, ['success' => false, 'message' => 'Enter a valid mobile number.']);
if ($data['email'] !== '' && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) reply(422, ['success' => false, 'message' => 'Enter a valid email address.']);
if (!ctype_digit($data['floors']) || (int)$data['floors'] < 1) reply(422, ['success' => false, 'message' => 'Enter a valid number of floors.']);

$labels = ['full_name'=>'Full Name','mobile'=>'Mobile Number','email'=>'Email Address','location'=>'City or Project Location','elevator_type'=>'Elevator Type','requirement_type'=>'Requirement Type','building_type'=>'Building Type','floors'=>'Number of Floors','stops'=>'Number of Stops','capacity'=>'Expected Capacity','project_stage'=>'Project Stage','timeline'=>'Expected Timeline','budget'=>'Budget Range','message'=>'Additional Requirements'];
$rows = '';
foreach ($labels as $field => $label) if ($data[$field] !== '') $rows .= '<tr><th align="left">'.htmlspecialchars($label, ENT_QUOTES, 'UTF-8').'</th><td>'.nl2br(htmlspecialchars($data[$field], ENT_QUOTES, 'UTF-8')).'</td></tr>';
$message = '<h2>BTI Elevator Consultation Requirement</h2><table cellpadding="8" cellspacing="0" border="1">'.$rows.'</table>';
$headers = "From: noreply@btilift.in\r\nMIME-Version: 1.0\r\n";
$body = $message;
if (isset($_FILES['site_photo']) && $_FILES['site_photo']['error'] !== UPLOAD_ERR_NO_FILE) {
    $photo = $_FILES['site_photo'];
    if ($photo['error'] !== UPLOAD_ERR_OK || $photo['size'] > 5 * 1024 * 1024 || !is_uploaded_file($photo['tmp_name'])) reply(422, ['success' => false, 'message' => 'Please upload an image smaller than 5 MB.']);
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($photo['tmp_name']);
    $extensions = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    if (!isset($extensions[$mime])) reply(422, ['success' => false, 'message' => 'Please upload a JPG, PNG or WebP image.']);
    $boundary = 'BTI-'.bin2hex(random_bytes(12));
    $filename = 'elevator-site-photo.'.$extensions[$mime];
    $encoded = chunk_split(base64_encode((string) file_get_contents($photo['tmp_name'])));
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";
    $body = "--{$boundary}\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n{$message}\r\n--{$boundary}\r\nContent-Type: {$mime}; name=\"{$filename}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$filename}\"\r\n\r\n{$encoded}\r\n--{$boundary}--";
} else $headers .= "Content-type: text/html; charset=UTF-8\r\n";
if (!mail('btielevators@gmail.com', 'New BTI Elevator Consultation Requirement', $body, $headers)) reply(503, ['success' => false, 'message' => 'Submission service is unavailable.']);
$_SESSION['consultation_last'] = time();
reply(200, ['success' => true]);

