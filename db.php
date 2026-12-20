<?php
$host = 'localhost';
$dbname = 'experlunte_db';
$username = 'root'; // اسم المستخدم الخاص بقاعدة البيانات لديك
$password = ''; // كلمة المرور

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'خطأ في الاتصال بقاعدة البيانات']);
    exit;
}
?>