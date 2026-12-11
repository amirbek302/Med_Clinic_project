const albumsList = document.getElementById("album-list");

async function loadAlbums(page = 1) {
    try {
        const response = await fetch(
            `${API_URL}/api/v1/albums/?page=${page}`
        );

        if (!response.ok) {
            throw new Error("Не удалось загрузить альбом");
        }

        const data = await response.json();
        const albums = Array.isArray(data) ? data : data.results;

        albumsList.innerHTML = "";

        if (!albums || albums.length === 0) {
            albumsList.textContent = "Пока фотографий нет.";
            return;
        }

        albums.forEach(item => {
            const albumElement = document.createElement("article");
            albumElement.classList.add("album-card");

            const title = document.createElement("h2");
            title.textContent = item.title;

            const description = document.createElement("p");
            description.textContent = item.description;

            const date = document.createElement("small");
            date.textContent = new Date(
                item.created_at
            ).toLocaleDateString("ru-RU");

            albumElement.append(title, description, date);

            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.title;

                albumElement.prepend(image);
            }

            albumsList.appendChild(albumElement);
        });

    } catch (error) {
        albumsList.textContent = error.message;
    }
}

loadAlbums();
