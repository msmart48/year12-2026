<?php
header("Content-Type: application/json");
include "connect.php";

// Get raw JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (isset($data["student_id"]) && isset($data["activity_id"])) {
    $student_id = (int)($data["student_id"]);
    $activity_id = (int)($data["activity_id"]);
    $year = 2025;

    // Use a prepared statement to safely insert data and prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO nominations (student_id, activity_id, year) VALUES (?, ?, ?)");
    // Bind parameters to the prepared statement as three integers (student_id, activity_id, year)
    $stmt->bind_param("iii", $student_id, $activity_id, $year);

    // Execute the prepared statement and check for success
    if ($stmt->execute()) {
        echo json_encode(["message" => "Nomination added successfully"]);
    } else {
        echo json_encode(["message" => "Error: " . $stmt->error]);
    }
    // Close the statement for good practice
    $stmt->close();
} else {
    echo json_encode(["message" => "Invalid input"]);
}
//close the database connection for good practice
$conn->close();
?>

