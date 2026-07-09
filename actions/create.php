<?php

header('Content-Type: application/json');
session_start();
$validation_rules = [
    'name' => FILTER_SANITIZE_SPECIAL_CHARS,
    'email'    => FILTER_VALIDATE_EMAIL,
    'password'      => FILTER_SANITIZE_SPECIAL_CHARS
];

$validated_data = filter_input_array(INPUT_POST, $validation_rules);

$name = $_POST["name"];
$email = $_POST["email"];
$password = $_POST["password"];

if (empty($name) || empty($email) || empty($password)) echo json_encode("Preencha todos os campos!");

$mysqli = new mysqli("localhost", "root", "", "login");

$sql = "INSERT INTO user (name, email, password) VALUES (?, ?, ?)";


$stmt = $mysqli->prepare($sql);

$stmt->bind_param("sss", $name, $email, $password);

if ($stmt->execute()) {
    echo json_encode("Record inserted successfully!");
} else {
    echo json_encode("Error executing query");
}

$stmt->close();


$mysqli->close();
