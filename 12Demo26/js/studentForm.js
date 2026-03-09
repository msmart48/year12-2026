//add an event listener to the form and prevent the default action of the form refreshing the page
document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    //get the values from the form and remove any whitespace
    let first = document.getElementById("first").value.trim();
    let last = document.getElementById("last").value.trim();
    let year_level = document.getElementById("year_level").value.trim();

    //get references to the message div and submit button
    const formMessage = document.getElementById("formMessage");
    const submitBtn = document.getElementById("submitBtn");

    //validate the form data
    if (first === "" || last === "" || year_level === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "All fields are required!";
        return;
    }

    //disable the button to prevent double-submissions while waiting for the server
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    //create an object with the form data
    let formData = { first: first, last: last, year_level: year_level };
    console.log(formData);

    //send the form data to the server
    fetch("php/insertStudent.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    })
        //get the response from the server
        .then(response => response.json())
        //do something with the response data that has been converted to a JavaScript object
        .then(data => {
            console.log(data.message);
            if (data.message === "Student added successfully") {
                //clear the form
                document.getElementById("studentForm").reset();
                //show a green success message in the page instead of an alert
                formMessage.style.color = "green";
                formMessage.textContent = "Student added successfully!";
            } else {
                //show error message in red
                formMessage.style.color = "red";
                formMessage.textContent = data.message;
            }
        })
        .catch(error => {
            formMessage.style.color = "red";
            formMessage.textContent = "A network error occurred. Please try again.";
            console.error('Error:', error);
        })
        .finally(() => {
            //re-enable the button once the server has responded
            submitBtn.disabled = false;
            submitBtn.textContent = "Submit";
        });

});
