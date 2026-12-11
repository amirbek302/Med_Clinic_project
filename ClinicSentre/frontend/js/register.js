const API_URL = "http://127.0.0.1:8000";

const registerForm = document.getElementById("register-form");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/v1/register/`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            const errors = Object.values(data).flat();
            throw new Error(errors.join(" "));
        }

        message.textContent = "Registration successful!";

        registerForm.reset();

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {
        message.textContent = error.message;
    }
});



function togglePassword(id, icon) {
    const password = document.getElementById(id);

    password.type = password.type === "password" ? "text" : "password";

    icon.innerHTML = password.type === "password"
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';
}