let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    let fullName = document.getElementById("fullName");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let birthday = document.getElementById("birthday");
    let message = document.getElementById("message");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");
    let errorMessage = document.getElementById("errorMessage");

    let errors = [];

    // Validate full name
    if (fullName.value.trim().length < 5 ||
        fullName.value.trim().length > 50) {
        errors.push("Full name must be between 5 and 50 characters.");
    }

    // Validate email address and domain
    let allowedDomains = ["students.ccsnh.edu", "ccsnh.edu", "gmail.com"];
    let emailDomain = email.value.split("@").pop().toLowerCase();

    if (!email.checkValidity()) {
        errors.push("Please enter a valid email address.");
    }
    else if (!allowedDomains.includes(emailDomain)) {
        errors.push("Email must use students.ccsnh.edu, ccsnh.edu, or gmail.com.");
    }

    // Validate telephone number
    if (!phone.checkValidity()) {
        errors.push("Telephone number must use the format (###) ###-####.");
    }

    // Validate birthday
    if (!birthday.checkValidity()) {
        errors.push("Please enter your birthday.");
    }

    // Validate comment or question
    if (message.value.trim() === "") {
        errors.push("Please enter a comment or question.");
    }

    // Validate password fields
    if (password.value === "" || confirmPassword.value === "") {
        errors.push("Both password fields are required.");
    }
    else if (password.value !== confirmPassword.value) {
        errors.push("Passwords do not match.");
    }

    // Prevent submission and display errors
    if (errors.length > 0) {
        event.preventDefault();
        errorMessage.innerHTML = errors.join("<br>");
    }
    else {
        errorMessage.textContent = "";
    }

});
