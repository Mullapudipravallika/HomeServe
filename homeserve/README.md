# HomeServe – Home Service Booking Platform

HomeServe is a full-stack web application that connects
customers with local home service providers.

## Features

- Customer registration and login
- Token-based authentication
- Dynamic service categories
- Service search and provider filtering
- Provider pricing and availability
- Online service booking
- Personal booking dashboard
- Booking status tracking and cancellation
- Customer reviews and star ratings
- Django admin panel
- Backend validation and booking access controls
- Automated API security tests

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML and CSS

### Backend
- Python
- Django
- Django REST Framework
- Django Filter

### Database
- SQLite

## Getting Started

### 1. Backend Setup

Open PowerShell in the project root.

```powershell
python -m venv venv

.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

Generate a private development secret key:

```powershell
.\venv\Scripts\python.exe -c "from django.core.management.utils import get_random_secret_key; from dotenv import set_key; set_key('.env', 'DJANGO_SECRET_KEY', get_random_secret_key())"
```

Apply the database migrations:

```powershell
.\venv\Scripts\python.exe manage.py migrate
```

Create an administrator:

```powershell
.\venv\Scripts\python.exe manage.py createsuperuser
```

Start the backend:

```powershell
.\venv\Scripts\python.exe manage.py runserver
```

Django API: http://127.0.0.1:8000/api/

Admin panel: http://127.0.0.1:8000/admin/

Add service categories and providers through Django Admin
before using the booking features.

### 2. Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/categories/ | List service categories |
| GET | /api/providers/ | List service providers |
| POST | /api/register/ | Register customer |
| POST | /api/login/ | Authenticate customer |
| POST | /api/logout/ | Revoke authentication token |
| GET | /api/bookings/ | View own bookings |
| POST | /api/bookings/ | Create booking |
| POST | /api/bookings/{id}/cancel/ | Cancel own booking |
| POST | /api/bookings/{id}/review/ | Review completed booking |

## Testing

Run the automated backend tests:

```powershell
.\venv\Scripts\python.exe manage.py test booking
```

## Security

- Passwords are hashed using Django's authentication system.
- Booking records are restricted to their owners.
- Authentication is required for booking operations.
- Secret keys are stored in environment variables.
- Logout revokes authentication tokens.
- Review submissions are restricted to eligible bookings.

## Project Status

Functional local development and portfolio project.
Additional production security configuration and deployment
work are required before public use.

## License

No license has been selected yet. 