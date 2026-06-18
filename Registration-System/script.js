// ==========================================
// MULTI STEP REGISTRATION SYSTEM
// ==========================================

// -----------------------------
// CURRENT STEP
// -----------------------------

let currentStep = 1;
let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = null;

// -----------------------------
// DOM ELEMENTS
// -----------------------------

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const progressFill = document.getElementById("progressFill");

const stepIndicator1 = document.getElementById("stepIndicator1");
const stepIndicator2 = document.getElementById("stepIndicator2");
const stepIndicator3 = document.getElementById("stepIndicator3");

const fullName = document.getElementById("fullName");
const age = document.getElementById("age");
const phone = document.getElementById("phone");

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const ageError = document.getElementById("ageError");
const phoneError = document.getElementById("phoneError");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const summaryName = document.getElementById("summaryName");
const summaryAge = document.getElementById("summaryAge");
const summaryPhone = document.getElementById("summaryPhone");
const summaryEmail = document.getElementById("summaryEmail");

const form = document.getElementById("registrationForm");

const tableBody = document.getElementById("userTableBody");

const totalUsers = document.getElementById("totalUsers");
const todayUsers = document.getElementById("todayUsers");
const averageAge = document.getElementById("averageAge");

const toast = document.getElementById("toast");

const themeToggle = document.getElementById("themeToggle");

const searchInput = document.getElementById("searchInput");
const sortBtn = document.getElementById("sortBtn");

// -----------------------------
// STEP NAVIGATION
// -----------------------------

document.getElementById("next1").addEventListener("click", () => {

    if (validateStep1()) {
        goToStep(2);
    }

});

document.getElementById("next2").addEventListener("click", () => {

    if (validateStep2()) {

        summaryName.textContent = fullName.value;
        summaryAge.textContent = age.value;
        summaryPhone.textContent = phone.value;
        summaryEmail.textContent = email.value;

        goToStep(3);
    }

});

document.getElementById("back1").addEventListener("click", () => {
    goToStep(1);
});

document.getElementById("back2").addEventListener("click", () => {
    goToStep(2);
});

// -----------------------------
// GO TO STEP
// -----------------------------

function goToStep(step) {

    currentStep = step;

    step1.classList.remove("active-step");
    step2.classList.remove("active-step");
    step3.classList.remove("active-step");

    stepIndicator1.classList.remove("active");
    stepIndicator2.classList.remove("active");
    stepIndicator3.classList.remove("active");

    if (step === 1) {

        step1.classList.add("active-step");
        stepIndicator1.classList.add("active");
        progressFill.style.width = "33%";

    }

    if (step === 2) {

        step2.classList.add("active-step");
        stepIndicator2.classList.add("active");
        progressFill.style.width = "66%";

    }

    if (step === 3) {

        step3.classList.add("active-step");

        stepIndicator1.classList.add("active");
        stepIndicator2.classList.add("active");
        stepIndicator3.classList.add("active");

        progressFill.style.width = "100%";

    }

}

// -----------------------------
// VALIDATION STEP 1
// -----------------------------

function validateStep1() {

    let valid = true;

    nameError.textContent = "";
    ageError.textContent = "";
    phoneError.textContent = "";

    if (fullName.value.trim() === "") {
        nameError.textContent = "Name is required";
        valid = false;
    }

    const ageValue = Number(age.value);

    if (ageValue < 18 || ageValue > 60) {
        ageError.textContent = "Age must be between 18 and 60";
        valid = false;
    }

    const phoneRegex = /^[0-9]{11}$/;

    if (!phoneRegex.test(phone.value)) {
        phoneError.textContent =
            "Phone must contain 11 digits";
        valid = false;
    }

    return valid;

}

// -----------------------------
// VALIDATION STEP 2
// -----------------------------

function validateStep2() {

    let valid = true;

    emailError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.value)) {

        emailError.textContent =
            "Invalid email address";

        valid = false;
    }

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password.value)) {

        passwordError.textContent =
            "Password requirements not met";

        valid = false;
    }

    if (password.value !== confirmPassword.value) {

        confirmError.textContent =
            "Passwords do not match";

        valid = false;
    }

    return valid;

}

// -----------------------------
// PASSWORD STRENGTH
// -----------------------------

password.addEventListener("input", () => {

    const value = password.value;

    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[@$!%*?&]/.test(value)) score++;

    if (score <= 2) {

        strengthBar.style.width = "33%";
        strengthBar.style.background = "#dc2626";
        strengthText.textContent = "Weak";

    }

    else if (score <= 4) {

        strengthBar.style.width = "66%";
        strengthBar.style.background = "#f59e0b";
        strengthText.textContent = "Medium";

    }

    else {

        strengthBar.style.width = "100%";
        strengthBar.style.background = "#16a34a";
        strengthText.textContent = "Strong";

    }

});

// -----------------------------
// SUBMIT FORM
// -----------------------------

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const user = {

        name: fullName.value,
        age: age.value,
        phone: phone.value,
        email: email.value,
        date: new Date().toLocaleDateString()

    };

    if (editIndex !== null) {

        users[editIndex] = user;
        editIndex = null;

        showToast("User Updated Successfully");

    } else {

        users.push(user);

        showToast("Registration Successful");

    }

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    renderUsers();
    updateStats();

    form.reset();

    strengthBar.style.width = "0%";
    strengthText.textContent = "";

    goToStep(1);

});

// -----------------------------
// RENDER USERS
// -----------------------------

function renderUsers(data = users) {

    tableBody.innerHTML = "";

    data.forEach((user, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
            <td>${user.date}</td>
            <td>
                <button class="edit-btn"
                    onclick="editUser(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteUser(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

}

// -----------------------------
// EDIT USER
// -----------------------------

function editUser(index) {

    const user = users[index];

    fullName.value = user.name;
    age.value = user.age;
    phone.value = user.phone;
    email.value = user.email;

    editIndex = index;

    goToStep(1);

}

// -----------------------------
// DELETE USER
// -----------------------------

function deleteUser(index) {

    if (confirm("Delete this user?")) {

        users.splice(index, 1);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        renderUsers();
        updateStats();

        showToast("User Deleted");

    }

}

// -----------------------------
// SEARCH
// -----------------------------

searchInput.addEventListener("input", () => {

    const keyword =
        searchInput.value.toLowerCase();

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(keyword)
    );

    renderUsers(filtered);

});

// -----------------------------
// SORT BY DATE
// -----------------------------

sortBtn.addEventListener("click", () => {

    users.reverse();

    renderUsers();

});

// -----------------------------
// STATS
// -----------------------------

function updateStats() {

    totalUsers.textContent = users.length;

    const today =
        new Date().toLocaleDateString();

    const todayCount =
        users.filter(user =>
            user.date === today
        ).length;

    todayUsers.textContent = todayCount;

    if (users.length > 0) {

        const totalAge =
            users.reduce((sum, user) =>
                sum + Number(user.age), 0);

        averageAge.textContent =
            Math.round(totalAge / users.length);

    } else {

        averageAge.textContent = 0;
    }

}

// -----------------------------
// TOAST
// -----------------------------

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

// -----------------------------
// DARK MODE
// -----------------------------

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (
        document.body.classList.contains("dark-mode")
    ) {

        themeToggle.textContent = "Light Mode";

    } else {

        themeToggle.textContent = "Dark Mode";
    }

});

// -----------------------------
// INITIAL LOAD
// -----------------------------

renderUsers();
updateStats();