# Employee Management System

A full-stack CRUD application for managing employee records, built with React, Spring Boot, and MySQL.

## Overview

The application provides a browser-based interface for creating, viewing, editing, and deleting employee records. The React client communicates with a Spring Boot REST API, which persists data through Spring Data JPA and MySQL.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 16, React Router, Bootstrap, Axios |
| Backend | Java 17, Spring Boot 3, Spring Data JPA, Spring Boot Actuator |
| Database | MySQL |
| Build tools | npm, Maven |
| Deployment configuration | Netlify frontend, Docker-ready backend |

## Features

- List employee records
- Create an employee
- View employee details
- Update employee information
- Delete an employee
- REST API backed by MySQL
- Configurable API URL and CORS origin for deployment
- Backend health endpoint at `/actuator/health`

## Repository Structure

```text
Employee-Management-System/
├── react-frontend/       # React application
├── springboot-backend/   # Spring Boot REST API and Dockerfile
├── .github/workflows/    # Continuous integration
├── netlify.toml          # Netlify build and SPA routing configuration
└── README.md
```

## Run Locally

### Prerequisites

- Node.js 16.x and npm
- Java 17
- MySQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/likith-de/Employee-Management-System.git
cd Employee-Management-System
```

### 2. Create the MySQL database

```sql
CREATE DATABASE employee_management_system;
```

### 3. Configure and start the backend

Set these environment variables in a terminal:

| Variable | Local example |
|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3306/employee_management_system?useSSL=false&allowPublicKeyRetrieval=true` |
| `DB_USERNAME` | Your MySQL username (often `root` locally) |
| `DB_PASSWORD` | Your MySQL password |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` |

On Windows Command Prompt, from the repository root:

```cmd
set DB_URL=jdbc:mysql://localhost:3306/employee_management_system?useSSL=false&allowPublicKeyRetrieval=true
set DB_USERNAME=root
set DB_PASSWORD=your_local_mysql_password
set CORS_ALLOWED_ORIGINS=http://localhost:3000
cd springboot-backend
mvnw.cmd spring-boot:run
```

The API runs on `http://localhost:8080` by default.

### 4. Start the frontend in a second terminal

From the repository root, create `react-frontend/.env` using `.env.example` as a guide:

```env
REACT_APP_API_BASE_URL=http://localhost:8080/api/v1
```

Then run:

```bash
cd react-frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000`.

## API Endpoints

Base path: `/api/v1/employees`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/employees` | List all employees |
| GET | `/api/v1/employees/{id}` | Get one employee |
| POST | `/api/v1/employees` | Create an employee |
| PUT | `/api/v1/employees/{id}` | Update an employee |
| DELETE | `/api/v1/employees/{id}` | Delete an employee |

Health check: `GET /actuator/health`.

## Deployment Configuration

### Frontend (Netlify)

The root `netlify.toml` configures the frontend base directory, build command, publish directory, and React Router fallback. Connect this repository to Netlify and set:

- `REACT_APP_API_BASE_URL` = `https://YOUR-BACKEND-HOST/api/v1`

Replace the example host with the actual deployed backend URL, then trigger a new frontend deploy.

### Backend

The backend includes a Dockerfile and reads configuration from environment variables. Configure these on the backend host:

- `DB_URL` — production MySQL JDBC connection URL
- `DB_USERNAME` — production database username
- `DB_PASSWORD` — production database password
- `CORS_ALLOWED_ORIGINS` — exact deployed frontend origin, such as `https://YOUR-SITE.netlify.app`
- `PORT` — supplied by some hosting providers; defaults to `8080`

Never commit production credentials or a real `.env` file.

## Credits

This project is based on the Java Guides ReactJS and Spring Boot CRUD tutorial/source. Original attribution is retained. This repository also includes project-specific configuration and deployment preparation.

## Author

**Likith I N**  
GitHub: [@likith-de](https://github.com/likith-de)
