<?php

header('Content-Type: application/json; charset=utf-8');

require_once 'db.php';
require_once 'translate_lib.php';

// Translating a post into 3 languages can take a few seconds
@set_time_limit(90);


/* =========================================
   1. JSON RESPONSE FUNCTION
   ========================================= */

function sendResponse($status, $message, $extra = [])
{
    echo json_encode(
        array_merge([
            'status' => $status,
            'message' => $message
        ], $extra),
        JSON_UNESCAPED_UNICODE
    );

    exit;
}


/* =========================================
   2. CHECK REQUEST METHOD
   ========================================= */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse('error', 'Invalid request method.');
}


/* =========================================
   3. GET FORM DATA
   ========================================= */

$section     = $_POST['section'] ?? '';
$title       = trim($_POST['title'] ?? '');
$wilaya      = trim($_POST['wilaya'] ?? '');
$field       = trim($_POST['field'] ?? '');
$description = trim($_POST['description'] ?? '');
$contact     = trim($_POST['contact'] ?? '');
$event_date  = $_POST['event_date'] ?? null;


/* =========================================
   4. VALIDATE SECTION
   ========================================= */

$allowedTables = [
    'opportunity' => 'opportunities',
    'volunteer'   => 'volunteers',
    'event'       => 'events',
    'internship'  => 'internships'
];

if (!isset($allowedTables[$section])) {
    sendResponse('error', 'Unknown publishing section.');
}

$table = $allowedTables[$section];


/* =========================================
   5. VALIDATE REQUIRED FIELDS
   ========================================= */

if ($title === '' || $wilaya === '' || $field === '' || $description === '') {
    sendResponse('error', 'Please fill in all required fields.');
}

if ($section === 'event' && empty($event_date)) {
    sendResponse('error', 'Please select the event date.');
}


/* Contact: a valid email OR a phone number */
$isEmail = filter_var($contact, FILTER_VALIDATE_EMAIL) !== false;

$isPhone = preg_match('/^\+?[0-9\s\-().]{8,20}$/', $contact) === 1
    && strlen(preg_replace('/\D/', '', $contact)) >= 8;

if ($contact === '' || strlen($contact) > 150 || (!$isEmail && !$isPhone)) {
    sendResponse('error', 'Please enter a valid phone number or email address.');
}


/* =========================================
   6. IMAGE UPLOAD SETTINGS
   ========================================= */

$uploadDirectory  = __DIR__ . '/uploads/';
$imagePath        = null;
$uploadedFilePath = null;
$maxFileSize      = 5 * 1024 * 1024; // 5 MB


/* =========================================
   7. HANDLE OPTIONAL IMAGE
   ========================================= */

if (isset($_FILES['image']) && $_FILES['image']['error'] !== UPLOAD_ERR_NO_FILE) {

    $file = $_FILES['image'];

    if ($file['error'] !== UPLOAD_ERR_OK) {
        sendResponse('error', 'Image upload failed. Please try again.');
    }

    if ($file['size'] > $maxFileSize) {
        sendResponse('error', 'Image size must not exceed 5 MB.');
    }

    if (!is_uploaded_file($file['tmp_name'])) {
        sendResponse('error', 'Invalid uploaded image.');
    }

    // Detect the real image type
    $finfo    = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);

    $allowedTypes = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
        'image/gif'  => 'gif'
    ];

    if (!isset($allowedTypes[$mimeType])) {
        sendResponse('error', 'Only JPG, PNG, WEBP and GIF images are allowed.');
    }

    if (!is_dir($uploadDirectory) && !mkdir($uploadDirectory, 0755, true)) {
        sendResponse('error', 'Could not create the uploads directory.');
    }

    $filename    = bin2hex(random_bytes(16)) . '.' . $allowedTypes[$mimeType];
    $destination = $uploadDirectory . $filename;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        sendResponse('error', 'Could not save the uploaded image.');
    }

    $imagePath        = 'uploads/' . $filename;
    $uploadedFilePath = $destination;
}


/* =========================================
   7B. TRANSLATE THE POST (EN / FR / AR)
   ========================================= */

$translationsJson = null;

try {

    $translations = exp_build_translations([
        'title'       => $title,
        'field'       => $field,
        'description' => $description
    ]);

    if (!empty($translations)) {

        $json = json_encode($translations, JSON_UNESCAPED_UNICODE);

        // The "translations" column is created automatically the first time
        if ($json !== false && exp_ensure_translations_column($pdo, $table)) {
            $translationsJson = $json;
        }
    }

} catch (Throwable $translationError) {

    // A translation problem must never stop the publication
    error_log('Experlunte translation error: ' . $translationError->getMessage());
}


/* =========================================
   8. SAVE DATA IN MYSQL
   ========================================= */

try {

    $columns = ['title', 'wilaya', 'field'];
    $values  = [$title, $wilaya, $field];

    if ($section === 'event') {
        $columns[] = 'event_date';
        $values[]  = $event_date;
    }

    array_push($columns, 'description', 'contact', 'image');
    array_push($values, $description, $contact, $imagePath);

    if ($translationsJson !== null) {
        $columns[] = 'translations';
        $values[]  = $translationsJson;
    }

    $sql = "INSERT INTO `$table` (`" . implode('`, `', $columns) . "`) VALUES ("
        . implode(', ', array_fill(0, count($values), '?')) . ")";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($values);

    $newId = $pdo->lastInsertId();


    /* Platform counter: +1 for every published post (never decreases) */
    try {
        $pdo->exec("
            INSERT INTO site_stats (stat_key, stat_value)
            VALUES ('people_total', 1)
            ON DUPLICATE KEY UPDATE stat_value = stat_value + 1
        ");
    } catch (Throwable $statsError) {
        error_log('Experlunte stats error: ' . $statsError->getMessage());
    }


    /* =========================================
       9. SUCCESS RESPONSE
       ========================================= */

    sendResponse('success', 'Published and saved successfully!', [
        'id'           => $newId,
        'image'        => $imagePath,
        'translations' => $translationsJson !== null
    ]);

} catch (Throwable $e) {

    // Remove the uploaded image if the database insert fails
    if ($uploadedFilePath !== null && file_exists($uploadedFilePath)) {
        unlink($uploadedFilePath);
    }

    error_log('Experlunte publishing error: ' . $e->getMessage());

    sendResponse('error', 'Database error. Could not save your publication.');
}