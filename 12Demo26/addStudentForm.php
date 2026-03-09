<?php include "templates/header.php"; ?>
<div class="container">   
<h2 class="title">Add Student Form</h2>

    <!-- This div will show success or error messages without using alert() -->
    <div id="formMessage" style="margin-bottom: 1rem;"></div>

    <form id="studentForm">
        <label for="first">First Name:</label>
        <input type="text" id="first" name="first" required><br><br>

        <label for="last">Last Name:</label>
        <input type="text" id="last" name="last" required><br><br>

        <label for="year_level">Year Level:</label>
        <select id="year_level" name="year_level" required>
            <option value="">-- Select Year Level --</option>
            <option value="10">Year 10</option>
            <option value="11">Year 11</option>
            <option value="12">Year 12</option>
        </select><br><br>

        <button class="button is-primary" id="submitBtn" type="submit">Submit</button>
    </form>
</div> 

<script src="js/studentForm.js"></script>

</body>
</html>