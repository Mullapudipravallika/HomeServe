# HomeServe - Home Service Booking Platform

HomeServe is a full-stack platform connecting customers with local home service providers.

## Features

- Customer registration and login
- Token-based authentication and secure logout
- Service search and provider filtering
- Provider availability and hourly pricing
- Online booking and cancellation
- Personal booking dashboard
- Booking status tracking
- Customer reviews and provider ratings
- Django administration panel
- Automated security tests

## Technology Stack

- Frontend: React.js, Vite, JavaScript, CSS
- Backend: Python, Django, Django REST Framework
- Database: SQLite
- Version Control: Git

## Backend Setup

    python -m venv venv
    .\venv\Scripts\python.exe -m pip install -r requirements.txt

Create a private .env file with DJANGO_SECRET_KEY before starting Django.

    .\venv\Scripts\python.exe manage.py migrate
    .\venv\Scripts\python.exe manage.py createsuperuser
    .\venv\Scripts\python.exe manage.py runserver

Add service categories and providers through Django Admin.

## Frontend Setup

    cd frontend
    npm install
    npm run dev

## Local URLs

- Frontend: http://localhost:5173/
- Backend: http://127.0.0.1:8000/api/
- Admin: http://127.0.0.1:8000/admin/

## Automated Testing

    .\venv\Scripts\python.exe manage.py test booking

## Project Status##
HomeServe is a fully functional full-stack portfolio application demonstrating REST API integration, secure user authentication, service discovery, booking management, and responsive frontend development. Core functionalities have been implemented and tested in a local development environment. Future enhancements include cloud deployment, production-grade security hardening, and scalability optimization. 
