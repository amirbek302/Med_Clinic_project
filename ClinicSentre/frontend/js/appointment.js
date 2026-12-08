const appointmentForm = document.getElementById("appointment-form");
const doctorSelect = document.getElementById("doctor");
const message = document.getElementById("message");
const appointmentsList = document.getElementById("appointments-list");


const appointmentDate = document.getElementById("appointment-time");

const now = new Date();

// YYYY-MM-DDTHH:MM
const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");
const hours = String(now.getHours()).padStart(2, "0");
const minutes = String(now.getMinutes()).padStart(2, "0");

appointmentDate.min = `${year}-${month}-${day}T${hours}:${minutes}`;


// Check authorification
if (!sessionStorage.getItem("access")) {
    window.location.href = "login.html";
}

// Loading list of doctors
async function loadDoctors() {
    try {
        const doctors = await getDoctors();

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



appointmentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const doctor = doctorSelect.value;
    const reason = document.getElementById("reason").value;
    const appointmentTime = document.getElementById("appointment-time").value;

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


// Loading users appointment
async function loadAppointments() {
    try {
        const response = await apiRequest(
            `${API_URL}/api/v2/appointment/`
        );

        if (!response.ok) {
            throw new Error("Не удалось загрузить записи");
        }

        const appointments = await response.json();

        appointmentsList.innerHTML = "";

        if (appointments.length === 0) {
            appointmentsList.textContent = "У вас пока нет записей.";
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

            appointmentsList.appendChild(appointmentElement);
        });

    } catch (error) {
        appointmentsList.textContent = error.message;
    }
}



loadDoctors();
loadAppointments();
