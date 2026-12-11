const API_URL = "http://127.0.0.1:8000";

const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/api/v4/token/`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Неправильный логин или пароль");
        }

        sessionStorage.setItem("access", data.access);
        sessionStorage.setItem("refresh", data.refresh);

        message.textContent = "Авторизация успешна!";

        window.location.href = "profile.html";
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

// const token = sessionStorage.getItem("access");
//
// const response = await fetch(`${API_URL}/api/v2/appointment/`, {
//     headers: {
//         "Authorization": `Bearer ${token}`
//     }
// });