getPlayers();
getNominations();

document.getElementById('addNomsForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const formMessage = document.getElementById("formMessage");
    const submitBtn = document.getElementById("submitBtn");

    let student_id = document.getElementById('student_id').value.trim();
    let activity_id = document.getElementById('activity_id').value.trim();

    let form = {
        student_id: parseInt(student_id),
        activity_id: parseInt(activity_id)
    };
    console.log(form);

    //disable the button to prevent double-submissions while waiting for the server
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    fetch("php/insertNomination.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.message === "Nomination added successfully") {
                //show a green success message in the page instead of an alert
                formMessage.style.color = "green";
                formMessage.textContent = "Nomination added successfully!";
                document.getElementById('addNomsForm').reset();
                getNominations(); // Refresh the nominations list to show the new nomination
            } else {
                //show error message in red
                formMessage.style.color = "red";
                formMessage.textContent = data.message;
            }
        })
        //catch any network errors and show a generic error message
        .catch(error => {
            formMessage.style.color = "red";
            formMessage.textContent = "A network error occurred. Please try again.";
            console.error('Error:', error);
        })
        // Re-enable the button once the server has responded, regardless of success or failure
        .finally(() => {
            //re-enable the button once the server has responded
            submitBtn.disabled = false;
            submitBtn.textContent = "Submit";
        });
});

//this function is called when the page loads - it sends a fetch request to the server api and returns the data to populate the dropdown with all students
function getPlayers() {

    fetch("php/api.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ request: "allPlayersDrop" })  // Send a request to get all data
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.message) {
                //dataOutput.innerHTML = '<tr><td colspan="3">' + data.message + '</td></tr>';
                return;
            } else {
                //create values for the dropdown list by looping through the data and creating option elements for each student, then appending them to the select element
                let select = document.getElementById('student_id');
                for (let i = 0; i < data.length; i++) {
                    let option = document.createElement('option');
                    option.value = data[i].student_id;
                    option.text = `${data[i].first} ${data[i].last} - (${data[i].year_level})`;
                    select.appendChild(option);
                }
            }
        })
        .catch(error => console.error('Error:', error));
}

//this function is called when the search button is clicked - it sends a fetch request to the server api and returns the data to the printList function
function getNominations() {
    fetch("php/api.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        //send the search input to the server with specific request
        body: JSON.stringify({ request: "allNominations" })  // Send a request to get all data
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.message) {
                //if there is a message property in the data, it means there was an error or no results, so we display that message instead of the list
                dataOutput.innerHTML = '<tr><td colspan="3">' + data.message + '</td></tr>';
                return;
            } else {
                printList(data);
            }
        })
        .catch(error => console.error('Error:', error));
}


//this function prints out a list of students by passing in an array of data
function printList(data) {
    console.log(data);
    // Clear the table rows accept header
    dataOutput.innerHTML = `<tr>
        <th> First Name</th>
                <th>Last Name</th>
                <th>Year Level</th>
                <th>Activity</th>
                <th>Year</th>
            </tr> `;
    // Loop through the data and print each row into table
    data.forEach(row => {
        dataOutput.innerHTML += `<tr><td> ${row.first}</td><td>${row.last}</td><td>${row.year_level}</td><td>${row.name}</td><td>${row.year}</td></tr>`;
    });


}