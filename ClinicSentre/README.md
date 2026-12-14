# MedCenter — Clinic Management System

A web-based clinic management system built with Django REST Framework and JavaScript. The application allows patients to book appointments, view doctors, manage their visit history, and explore clinic news and albums.

## Features

### Patient Features
- User registration and authentication.
- JWT-based authentication.
- View the list of doctors.
- Book appointments with doctors.
- Select appointment date and time.
- Provide a reason for the visit.
- View personal appointment history.
- Rate completed appointments.
- Delete appointments when necessary.
- View clinic news and photo albums.

### Administrator Features
- Manage patients and appointments.
- View patient appointment history.
- Manage doctors.
- Create, update, and delete clinic news.
- Manage clinic albums.
- View appointment statuses and patient ratings.
- Different administrator permission levels.

### Technical Features
- REST API built with Django REST Framework.
- JWT authentication using SimpleJWT.
- Custom permissions and access control.
- API pagination.
- CRUD operations (GET, POST, PUT, PATCH, DELETE).
- CORS configuration.
- Customized Django Admin using Jazzmin.

## Screenshots

### Admin Panel
![MedCenter Admin](screen/admin.png)

### Doctors Page
![Doctors](screen/doctors.png)

### Appointment Page
![Appointments](screen/appointment.png)

## Technologies Used

**Backend:**
- Python
- Django
- Django REST Framework
- SimpleJWT
- PostgreSQL

**Frontend:**
- HTML5
- CSS3
- JavaScript

**Additional Tools:**
- Django Jazzmin
- Postman
- Git and GitHub

## Project Structure

```text
MedCenter/
│
├── medsentre/
│   ├── migrations/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── permissions.py
│   ├── paginators.py
│   └── admin.py
│
├── media/
│
├── manage.py
├── requirements.txt
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/amirbek302/Med_Clinic_project
cd MedCenter
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure the database

Configure your PostgreSQL database connection in Django settings.

Make sure the database exists before running migrations.

### 5. Apply migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create an administrator

```bash
python manage.py createsuperuser
```

### 7. Run the development server

```bash
python manage.py runserver
```

Open the application:

- Website: http://127.0.0.1:8000/
- Django Admin: http://127.0.0.1:8000/admin/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/doctors/` | Get doctors |
| GET | `/api/v1/news/` | Get clinic news |
| GET | `/api/v1/albums/` | Get clinic albums |
| GET | `/api/v2/appointment/` | Get appointments |
| POST | `/api/v2/appointment/create/` | Create appointment |
| GET | `/api/v2/user/` | Get current user |
| POST | `/api/v1/register/` | Register a user |
| POST | `/api/v4/token/` | Obtain JWT tokens |
| POST | `/api/v4/token/refresh/` | Refresh access token |

Additional administrator endpoints are available for creating, updating, and deleting doctors, appointments, news, and albums.

## Authentication

The project uses JSON Web Tokens (JWT) through SimpleJWT.

After successful login, the API returns access and refresh tokens. The access token is used to access protected endpoints.

## Admin Panel

The administration panel is customized using Django Jazzmin.

Administrators can manage clinic data through a user-friendly interface with different permission levels.

## License

This project was developed as an educational coursework project.
