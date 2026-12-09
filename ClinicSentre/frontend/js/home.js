const homeDoctors = document.getElementById("home-doctors");
const homeNews = document.getElementById("home-news");

const homeAlbums = document.getElementById("home-albums");

async function loadHomeDoctors() {
    try {
        const doctors = await getDoctors();

        homeDoctors.innerHTML = "";

        if (doctors.length === 0) {
            homeDoctors.textContent = "Пока врачей нет.";
            return;
        }

        doctors.slice(0, 3).forEach(doctor => {
            const card = document.createElement("div");
            card.classList.add("home-card");

            const name = document.createElement("h3");
            name.textContent = doctor.doctor_name;

            const profession = document.createElement("p");
            profession.textContent = doctor.doctor_profession;

            card.append(name, profession);

            if (doctor.doctor_image) {
                const image = document.createElement("img");
                image.src = doctor.doctor_image;
                image.alt = doctor.doctor_name;

                card.prepend(image);
            }

            homeDoctors.appendChild(card);
        });

    } catch (error) {
        homeDoctors.textContent = error.message;
    }
}


// Load News
async function loadHomeNews() {
    try {
        const response = await fetch(`${API_URL}/api/v1/news/`);

        if (!response.ok) {
            throw new Error("Не удалось загрузить новости");
        }

        const data = await response.json();
        const news = Array.isArray(data) ? data : data.results;

        homeNews.innerHTML = "";

        if (!news || news.length === 0) {
            homeNews.textContent = "Пока новостей нет.";
            return;
        }

        news.slice(0, 3).forEach(item => {
            const card = document.createElement("div");
            card.classList.add("home-card");

            const title = document.createElement("h3");
            title.textContent = item.news_title;

            const description = document.createElement("p");
            description.textContent = item.news_description;

            card.append(title, description);

            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.news_title;

                card.prepend(image);
            }

            homeNews.appendChild(card);
        });

    } catch (error) {
        homeNews.textContent = error.message;
    }
}

// Load Albums
async function loadHomeAlbums() {
    try {
        const response = await fetch(`${API_URL}/api/v1/albums/`);

        if (!response.ok) {
            throw new Error("Не удалось загрузить фотографии");
        }

        const data = await response.json();
        const albums = Array.isArray(data) ? data : data.results;

        homeAlbums.innerHTML = "";

        if (!albums || albums.length === 0) {
            homeAlbums.textContent = "Пока фотографий нет.";
            return;
        }

        albums.slice(0, 3).forEach(item => {
            const card = document.createElement("div");
            card.classList.add("home-card");

            const title = document.createElement("h3");
            title.textContent = item.title;

            const description = document.createElement("p");
            description.textContent = item.description;

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.title;

            card.append(image, title, description);

            homeAlbums.appendChild(card);
        });

    } catch (error) {
        homeAlbums.textContent = error.message;
    }
}


loadHomeDoctors();
loadHomeNews();
loadHomeAlbums()