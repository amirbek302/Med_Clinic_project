const appointmentForm = document.getElementById("appointment-form");
const doctorSelect = document.getElementById("doctor");
const message = document.getElementById("message");
const appointmentsList = document.getElementById("appointments-list");
const appointmentDate = document.getElementById("appointment-time");

const now = new Date();

const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");
const hours = String(now.getHours()).padStart(2, "0");
const minutes = String(now.getMinutes()).padStart(2, "0");

appointmentDate.min = `${year}-${month}-${day}T${hours}:${minutes}`;

//
if (!sessionStorage.getItem("access")) {
    window.location.href = "login.html";
}

//
async function loadDoctors() {
    try {
        const data = await getDoctors();
        const doctors = Array.isArray(data) ? data : data.results;

        doctorSelect.innerHTML = '<option value="">Выберите врача</option>';

        doctors.forEach(doctor => {
            const option = document.createElement("option");

            option.value = doctor.id;
            option.textContent = doctor.doctor_name;

            doctorSelect.appendChild(option);
        });

    } catch (error) {
        message.textContent = error.message;
    }
}

//
appointmentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const doctor = doctorSelect.value;
    const reason = document.getElementById("reason").value;
    const appointmentTime = appointmentDate.value;

    const appointmentData = {
        user_doctor: doctor,
        reason_for_booking: reason,
        time_for_booking: appointmentTime
    };

    try {
        const response = await apiRequest(
            `${API_URL}/api/v2/appointment/create/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(appointmentData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        message.textContent = "Вы успешно записались на приём!";
        appointmentForm.reset();

        loadAppointments();

    } catch (error) {
        message.textContent = error.message;
    }
});

let currentPage = 1;

//

async function loadAppointments(page = 1) {
    try {
        const response = await apiRequest(
            `${API_URL}/api/v2/appointment/?page=${page}`
        );

        if (!response.ok) {
            throw new Error("Не удалось загрузить записи");
        }

        const data = await response.json();

        const appointments = Array.isArray(data) ? data : data.results;

        appointmentsList.innerHTML = "";

        if (!appointments || appointments.length === 0) {
            appointmentsList.textContent = "У вас пока нет записей.";

            if (page > 1 && !Array.isArray(data)) {
                loadAppointments(page - 1);
            }

            return;
        }

        appointments.forEach(appointment => {
            const appointmentElement = document.createElement("div");

            appointmentElement.classList.add("appointment-card");

            appointmentElement.innerHTML = `
                <h3>Запись №${appointment.id}</h3>
                <p>Причина: ${appointment.reason_for_booking}</p>
                <p>Дата: ${appointment.time_for_booking}</p>
                <p>Статус: ${appointment.status_for_booking}</p>
            `;

            if (appointment.user_rating !== null) {
                const ratingText = document.createElement("p");
                ratingText.textContent =
                    `Ваша оценка: ${appointment.user_rating}/5`;

                appointmentElement.appendChild(ratingText);
            }

            else if (appointment.status_for_booking === "Completed") {
                const ratingSelect = document.createElement("select");

                ratingSelect.innerHTML = `
                    <option value="">Выберите оценку</option>
                    <option value="1">⭐ звезда</option>
                    <option value="2">⭐⭐ звезды</option>
                    <option value="3">⭐⭐⭐ звезды</option>
                    <option value="4">⭐⭐⭐⭐ звезды</option>
                    <option value="5">⭐⭐⭐⭐⭐ звёзды</option>
                `;

                const ratingButton = document.createElement("button");
                ratingButton.classList.add("rating-btn");
                ratingButton.textContent = "Оценить";

                ratingButton.addEventListener("click", async function() {
                    const rating = ratingSelect.value;

                    if (!rating) {
                        alert("Выберите оценку");
                        return;
                    }

                    try {
                        const response = await apiRequest(
                            `${API_URL}/api/v3/appointment/update/${appointment.id}/`,
                            {
                                method: "PATCH",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    user_rating: Number(rating)
                                })
                            }
                        );

                        if (!response.ok) {
                            throw new Error("Не удалось сохранить оценку");
                        }

                        alert("Спасибо за вашу оценку!");
                        loadAppointments(currentPage);

                    } catch (error) {
                        alert(error.message);
                    }
                });

                appointmentElement.appendChild(ratingSelect);
                appointmentElement.appendChild(ratingButton);
            }

            const deleteButton = document.createElement("button");
            deleteButton.classList.add("delete-btn");
            deleteButton.textContent = "Удалить запись";

            deleteButton.addEventListener("click", async function() {
                const confirmDelete = confirm(
                    "Вы действительно хотите удалить запись?"
                );

                if (!confirmDelete) {
                    return;
                }

                try {
                    const response = await apiRequest(
                        `${API_URL}/api/v3/appointment/delete/${appointment.id}/`,
                        {
                            method: "DELETE"
                        }
                    );

                    if (!response.ok) {
                        throw new Error("Не удалось удалить запись");
                    }

                    alert("Запись успешно удалена!");
                    loadAppointments(currentPage);

                } catch (error) {
                    alert(error.message);
                }
            });

            appointmentElement.appendChild(deleteButton);
            appointmentsList.appendChild(appointmentElement);
        });

        currentPage = page;

        document.getElementById("page-number").textContent =
            `Страница ${currentPage}`;

        document.getElementById("prev-page").disabled =
            Array.isArray(data) || !data.previous;

        document.getElementById("next-page").disabled =
            Array.isArray(data) || !data.next;

    } catch (error) {
        appointmentsList.textContent = error.message;
    }
}


document.getElementById("prev-page").addEventListener("click", () => {
    if (currentPage > 1) {
        loadAppointments(currentPage - 1);
    }
});

document.getElementById("next-page").addEventListener("click", () => {
    loadAppointments(currentPage + 1);
});


loadDoctors();
loadAppointments();
