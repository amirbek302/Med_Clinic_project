const usernameElement = document.getElementById("username");
const emailElement = document.getElementById("email");
const logoutButton = document.getElementById("logout-button");


if (!sessionStorage.getItem("access")) {
    window.location.href = "login.html";
}


async function loadProfile() {
    try {
        const response = await apiRequest(
            `${API_URL}/api/v2/user/`
        );

        if (!response.ok) {
            throw new Error("Не удалось загрузить профиль");
        }

        const user = await response.json();

        usernameElement.textContent = user.username;
        emailElement.textContent = user.email || "Не указан";

    } catch (error) {
        usernameElement.textContent = error.message;
    }
}


logoutButton.addEventListener("click", function() {
    sessionStorage.removeItem("access");
    sessionStorage.removeItem("refresh");

    window.location.href = "login.html";
});


loadProfile();