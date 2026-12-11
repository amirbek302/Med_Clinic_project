
async function loadNavbar() {
    const navbarContainer = document.getElementById("navbar-container");

    try {
        const response = await fetch("navbar.html");

        if (!response.ok) {
            throw new Error("Не удалось загрузить навигацию");
        }

        const navbarHTML = await response.text();

        navbarContainer.innerHTML = navbarHTML;

        // Проверяем авторизацию
        const access = sessionStorage.getItem("access");

        const profileLink = document.getElementById("profile-link");
        const loginLink = document.getElementById("login-link");
        const registerLink = document.getElementById("register-link");

        if (access) {
            loginLink.style.display = "none";
            registerLink.style.display = "none";
        } else {
            profileLink.style.display = "none";
        }

    } catch (error) {
        console.error(error);
    }
}

loadNavbar();
