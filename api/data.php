<?php
header("Content-Type: application/json");

$data = json_decode(file_get_contents("../data/export.json"), true);

$gaz = $_GET['gaz'] ?? null;
$hauteur = $_GET['hauteur'] ?? null;

$result = array_filter($data, function($row) use ($gaz, $hauteur) {
    if ($gaz && strtolower($row['espece']) !== strtolower($gaz)) return false;
    if ($hauteur && (int)$row['Hauteur'] !== (int)$hauteur) return false;
    return true;
});

echo json_encode(array_values($result));
