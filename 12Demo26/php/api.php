<?php
include "connect.php";  // Include your database connection file

// Set the content type to JSON
header("Content-Type: application/json");
// Get the raw POST data and decode it as JSON
$data = json_decode(file_get_contents("php://input"), true);
// Retrieve data from post stored in data - always required
if(isset($data["request"])) {
    $request = $data["request"];
}else{
    echo json_encode(["message" => "Request type not specified"]);
    exit;
}

//api checks based on the request type and selects the relevent query
if($request == "all"){
    $sql = "SELECT * FROM students";
//if year is requested
}else if($request == "year"){
    $sql = "SELECT * FROM students WHERE year_level = '12'";
//if search player is requested
}else if($request == "searchPlayer"){
    //check to see if value sent is set
    if(isset($data["search"])){
        // Escape the search value to prevent SQL injection using db connection's real_escape_string method
        $search = $conn->real_escape_string($data["search"]);
        //query the database for the search value
        $sql = "SELECT * FROM students WHERE first LIKE '%$search%' OR last LIKE '%$search%'";
    }else{
        //if no value is set then return an error message
        echo json_encode(["message" => "Invalid request"]);
        exit;
    }
//if all players drop is requested return all players ordered by last name for the dropdown menu
}else if($request == "allPlayersDrop"){
    //prepare the sql statement to select all players ordered by last name
    $sql = "SELECT * FROM students order by last asc";

}else if($request == "allNominations"){
    //sql join example to get the first name, last name, year level, activity name and nomination year for all nominations    
    $sql = "select students.first,students.last,students.year_level,activities.name,nominations.year
     from nominations
     inner join students on nominations.student_id = students.student_id 
     inner join activities on nominations.activity_id = activities.activity_id";
}else{
    echo json_encode(["message" => "Invalid request"]);
    exit;
}

//query the result from the database using the selected sql statement
$result = $conn->query($sql);

//check if there are results
if ($result->num_rows > 0) {
    // Loop through the results storing them in an array to be returned as JSON
    $students = [];
    while ($row = $result->fetch_assoc()) {
        $students[] = $row; // Add each row to the students array
    }
    // Return the results as JSON back to fetch in the frontend
    echo json_encode($students);
} else {
    echo json_encode(["message" => "No data found"]);
}
//close the database connection
$conn->close();
?>