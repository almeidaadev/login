<?php

header('Content-Type: application/json');


$email = $_POST["email"];
$password = $_POST["password"];

if (empty($email) || empty($password)) {

    echo json_encode("Preencha todos os campos!");
    exit;
}

$mysqli = new mysqli("localhost", "root", "", "login");
$sql = "SELECT * FROM user WHERE email = ?";

$stmt = $mysqli->prepare($sql);

$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if ($row && $row["password"] == $password && $row["email"] == $email) {
    echo json_encode(["message" => "Logado", "success" => true]);
    exit;
} else {
    echo json_encode(["message" => "Email ou senha inválidos", "success" => false]);
    exit;
}
