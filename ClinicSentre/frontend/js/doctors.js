
let currentPage = 1;

async function showDoctors(page = 1) {
    const doctorsList = document.getElementById("doctors-list");
    const prevButton = document.getElementById("prev-page");
    const nextButton = document.getElementById("next-page");
    const pageNumber = document.getElementById("page-number");

    try {
        const data = await getDoctorsPage(page);

        doctorsList.innerHTML = "";

        const wrapperElement = document.createElement("div");
        wrapperElement.classList.add("wrapper");

        data.results.forEach(doctor => {
            const doctorElement = document.createElement("div");
            doctorElement.classList.add("doctor_card");

            doctorElement.innerHTML = `
                <img src="${doctor.doctor_image}" alt="" width="100%">
                <h3>${doctor.doctor_name}</h3>
                <p>Возраст: ${doctor.doctor_age}</p>
                <p>Специальность: ${doctor.doctor_profession}</p>
            `;

            wrapperElement.append(doctorElement);
        });
        doctorsList.appendChild(wrapperElement);

        currentPage = page;
        pageNumber.textContent = `Страница ${currentPage}`;

        prevButton.disabled = !data.previous;
        nextButton.disabled = !data.next;

    } catch (error) {
        doctorsList.textContent = error.message;
    }
}

document.getElementById("prev-page").addEventListener("click", () => {
    if (currentPage > 1) {
        showDoctors(currentPage - 1);
    }
});

document.getElementById("next-page").addEventListener("click", () => {
    showDoctors(currentPage + 1);
});


showDoctors();
