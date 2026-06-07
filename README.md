# ETS Reservation System

## Overview
This workspace contains two projects:
- `reservation-backend`: Symfony API backend with MongoDB and JWT authentication.
- `reservation-frontend`: Next.js frontend for booking and admin management.

## Features
- User registration and login with JWT
- Profile page and logout
- Reservation list and details
- Admin session CRUD and admin-only monitoring
- Docker support for backend, frontend, and MongoDB
- Automated tests with PHPUnit and Jest

## Start with Docker
```bash
docker compose up --build
```
- Backend: `http://localhost:8000`
- Frontend: `http://localhost:3000`

On first startup, the backend automatically creates JWT keys if they are missing and seeds 15 test sessions into MongoDB when the sessions collection is empty. The session seed data lives in:

```text
reservation-backend/config/fixtures/sessions.json
```

## Create an Admin User
After the Docker services are running, create an admin account with:

```bash
docker compose exec backend php bin/console app:create-admin-user admin@example.com Admin Admin123!
```

If the user already exists and you want to update it as an admin, add `--force`:

```bash
docker compose exec backend php bin/console app:create-admin-user admin@example.com Admin Admin123! --force
```

## Run backend tests
```bash
cd reservation-backend
composer install
./vendor/bin/phpunit
```

## Run frontend tests
```bash
cd reservation-frontend
npm install
npm test
```

## Project docs
- `reservation-backend/README.md` — backend features and commands
- `reservation-frontend/README.md` — frontend features and commands
