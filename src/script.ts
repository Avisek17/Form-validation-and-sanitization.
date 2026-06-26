const form = document.getElementById("registrationForm") as HTMLFormElement;

const fullName = document.getElementById("fullname") as HTMLInputElement;
const email = document.getElementById("email") as HTMLInputElement;
const studentId = document.getElementById("studentId") as HTMLInputElement;
const department = document.getElementById("department") as HTMLSelectElement;
const password = document.getElementById("password") as HTMLInputElement;
const confirmPassword = document.getElementById("confirmPassword") as HTMLInputElement;
const terms = document.getElementById("terms") as HTMLInputElement;

const success = document.getElementById("success") as HTMLParagraphElement;

function sanitize(value: string): string {
    return value
        .trim()
        .replace(/[<>"'`&]/g, "");
}

function setError(
    element: HTMLInputElement | HTMLSelectElement,
    message: string
): void {

    element.classList.add("error-border");
    element.classList.remove("success-border");

    const error =
        element.parentElement?.querySelector("small");

    if (error) {
        error.textContent = message;
    }
}

function setSuccess(
    element: HTMLInputElement | HTMLSelectElement
): void {

    element.classList.remove("error-border");
    element.classList.add("success-border");

    const error =
        element.parentElement?.querySelector("small");

    if (error) {
        error.textContent = "";
    }
}

function validateForm(event: SubmitEvent): void {

    event.preventDefault();

    success.textContent = "";
    success.className = "";

    let valid = true;

    const name = sanitize(fullName.value);
    const mail = sanitize(email.value);
    const id = sanitize(studentId.value);
    const dept = sanitize(department.value);
    const pass = password.value;
    const confirm = confirmPassword.value;

    if (name.length === 0) {
        setError(fullName, "Full Name is required");
        valid = false;

    } else if (name.length < 3) {
        setError(fullName, "Minimum 3 characters");
        valid = false;
    } else {
        setSuccess(fullName);
    }

    const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(mail)) {
        setError(email, "Invalid email address");
        valid = false;
    } else {
        setSuccess(email);
    }

    const idRegex = /^\d+$/;
    if (!idRegex.test(id)) {
        setError(studentId, "Student ID must contain numbers only");
        valid = false;
    } else {
        setSuccess(studentId);
    }

    if (dept === "") {
        setError(department, "Please select a department");
        valid = false;
    } else {
        setSuccess(department);
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/;
    if (!passwordRegex.test(pass)) {
        setError(
            password,
            "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
        );
        valid = false;
    } else {
        setSuccess(password);
    }

    if (confirm !== pass) {
        setError(confirmPassword, "Passwords do not match");
        valid = false;
    } else {
        setSuccess(confirmPassword);
    }

    const termsError =
        terms.parentElement?.querySelector("small");
    if (!terms.checked) {
        if (termsError) {
            termsError.textContent =
                "You must accept Terms & Conditions";
        }
        valid = false;
    } else {
        if (termsError) {
            termsError.textContent = "";
        }
    }

    if (valid) {
        success.className = "success";
        success.textContent = "Registration Successful!";
        form.reset();
        const fields =
            document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
                "input, select"
            );
        fields.forEach(field => {
            field.classList.remove("success-border");
        });
    }
}

form.addEventListener("submit", validateForm);