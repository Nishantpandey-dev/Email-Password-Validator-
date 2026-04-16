// Email / password validator

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");
let resultMessage = document.querySelector("#resultMessage");


form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    // Clear previous errors
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    resultMessage.textContent = "";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailValid = emailRegex.test(email.value);
    let passwordValid = passwordRegex.test(password.value);

    let hasErrors = false;

    if (!emailValid) {
        document.querySelector("#emailError").textContent = "Email is incorrect";
        hasErrors = true;
    }

    if (!passwordValid) {
        document.querySelector("#passwordError").textContent = "Password is incorrect";
        hasErrors = true;
    }

    if (!hasErrors) {
        resultMessage.textContent = "Form submitted successfully!";
        resultMessage.style.background = "#e0ffe0";
        resultMessage.style.color = "#008000";
    } else {
        resultMessage.textContent = "Please correct the errors above.";
    }
});
