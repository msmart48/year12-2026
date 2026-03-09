<?php
header("Content-Type: application/json");
include "connect.php";

// Get raw JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (isset($data["first"]) && isset($data["last"]) && isset($data["year_level"])) {

    // Use a prepared statement to safely insert data and prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO students (first, last, year_level) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $data["first"], $data["last"], $data["year_level"]);

    if ($stmt->execute()) {
        echo json_encode(["message" => "Student added successfully"]);
    } else {
        echo json_encode(["message" => "Error: " . $stmt->error]);
    }

    $stmt->close();
} else {
    echo json_encode(["message" => "Invalid input"]);
}

$conn->close();
?>

