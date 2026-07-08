<?php

$name = $_POST["name"];
$email = $_POST["email"];
$password = $_POST["password"];

echo json_encode([
    "message" => "OK!",
    "data" => [$name, $email, $password]
]);
