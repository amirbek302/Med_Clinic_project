const newsList = document.getElementById("news-list");

async function loadNews() {
    try {
        const response = await fetch(`${API_URL}/api/v1/news/`);

        if (!response.ok) {
            throw new Error("Не удалось загрузить новости");
        }

        const data = await response.json();

        //
        const news = Array.isArray(data) ? data : data.results;

        newsList.innerHTML = "";

        if (!news || news.length === 0) {
            newsList.textContent = "Пока новостей нет.";
            return;
        }

        news.forEach(item => {
            const newsElement = document.createElement("article");
            newsElement.classList.add("news-card");

            const title = document.createElement("h2");
            title.textContent = item.news_title;

            const description = document.createElement("p");
            description.textContent = item.news_description;

            const date = document.createElement("small");
            date.textContent = new Date(
                item.publication_date
            ).toLocaleDateString("ru-RU");

            newsElement.append(title, description, date);

            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.news_title;

                newsElement.prepend(image);
            }

            newsList.appendChild(newsElement);
        });

    } catch (error) {
        newsList.textContent = error.message;
    }
}

loadNews();
