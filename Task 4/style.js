const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function showError(input, message) {
    const parent = input.parentElement;
    const error = parent.querySelector(".error");
    error.innerText = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

function showSuccess(input) {
    const parent = input.parentElement;
    const error = parent.querySelector(".error");
    error.innerText = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

function validate() {
    let isValid = true;

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    } else {
        showSuccess(nameInput);
    }

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
        isValid = false;
    } else if (!emailInput.value.includes("@")) {
        showError(emailInput, "Email must contain '@'");
        isValid = false;
    } else {
        showSuccess(emailInput);
    }

    if (passwordInput.value.trim() === "") {
        showError(passwordInput, "Password is required");
        isValid = false;
    } else if (passwordInput.value.length < 8) {
        showError(passwordInput, "Password must be at least 8 characters");
        isValid = false;
    } else {
        showSuccess(passwordInput);
    }

    return isValid;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    validate();
});

[nameInput, emailInput, passwordInput].forEach(input => {
    input.addEventListener("input", validate);
});
