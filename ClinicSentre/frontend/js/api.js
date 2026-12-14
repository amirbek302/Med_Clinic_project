const API_URL = "http://127.0.0.1:8000";

// Обновление Access Token
async function refreshAccessToken() {

    const refresh = sessionStorage.getItem("refresh");

    if (!refresh) {
        throw new Error("Необходимо авторизоваться");
    }

    const response = await fetch(`${API_URL}/api/v4/token/refresh/`, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            refresh: refresh
        })
    });

    if (!response.ok) {
        sessionStorage.removeItem("access");
        sessionStorage.removeItem("refresh");

        throw new Error("Сессия истекла. Войдите заново.");
    }

    const data = await response.json();

    sessionStorage.setItem("access", data.access);

    return data.access;
}


async function apiRequest(url, options = {}) {

    let access = sessionStorage.getItem("access");

    const requestOptions = {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": `Bearer ${access}`
        }
    };

    let response = await fetch(url, requestOptions);


    if (response.status === 401) {

        access = await refreshAccessToken();

        requestOptions.headers["Authorization"] = `Bearer ${access}`;

        response = await fetch(url, requestOptions);
    }

    return response;
}



async function getDoctors() {

    const response = await fetch(`${API_URL}/api/v1/doctors/`);

    if (!response.ok) {
        throw new Error("Ошибка получения врачей");
    }

    // return await response.json();
    const data = await response.json();

    return Array.isArray(data) ? data : data.results;
}


async function getDoctorsPage(page = 1) {
    const response = await fetch(`${API_URL}/api/v1/doctors/?page=${page}`);

    if (!response.ok) {
        throw new Error("Ошибка получения врачей");
    }

    return await response.json();
}

async function getAllDoctors() {

    let page = 1;
    let allDoctors = [];

    while (true) {

        const data = await getDoctorsPage(page);

        const doctors = Array.isArray(data) ? data : data.results;

        allDoctors = allDoctors.concat(doctors);

        if (Array.isArray(data) || !data.next) {
            break;
        }

        page++;
    }

    return allDoctors;
}
