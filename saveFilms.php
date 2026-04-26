<?php
header("Content-Type: application/json; charset=utf-8");

$data = file_get_contents("php://input");
$json = json_decode($data, true);

// ❌ JSON غير صالح
if ($json === null) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON"
    ]);
    exit;
}

// ❌ missing films
if (!isset($json["films"]) || !is_array($json["films"])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Missing or invalid films data"
    ]);
    exit;
}

// التأكد من وجود المجلد
if (!is_dir("data")) {
    mkdir("data", 0777, true);
}

$filePath = "Data/films.json";

$result = file_put_contents(
    $filePath,
    json_encode($json, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

// ❌ فشل الحفظ
if ($result === false) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to save file"
    ]);
    exit;
}

// ✅ نجاح
echo json_encode([
    "success" => true,
    "message" => "Saved successfully"
]);