
async function showDoctors() {
    const doctorsList = document.getElementById("doctors-list");

    try {
        const doctors = await getDoctors();
        const wrapperElement = document.createElement("div");
        wrapperElement.classList.add("wrapper");

        doctors.forEach(doctor => {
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


        const newToken = await refreshAccessToken();
        console.log("Новый Access Token:", newToken);

    } catch (error) {
        doctorsList.textContent = error.message;
    }
}

showDoctors();
