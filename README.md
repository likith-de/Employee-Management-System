
# Employee Management System

A full-stack web application designed to simplify employee record management through a clean, responsive, and user-friendly interface.

## 🚀 Project Overview

The Employee Management System allows users to manage employee information efficiently. It supports essential CRUD operations (Create, Read, Update, Delete) through a React-based frontend and a Spring Boot REST API.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST API

**Database**
- MySQL

**Tools**
- Visual Studio Code
- IntelliJ IDEA
- Maven
- Git & GitHub

## ✨ Features

- Add new employee records
- View all employees
- Update employee information
- Delete employee records
- REST API integration
- Database connectivity using MySQL
- Responsive user interface

## 📂 Project Structure

```text
Employee-Management-System/
├── react-frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── springboot-backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/likith-de/Employee-Management-System.git
```

### 2. Run the frontend

```bash
cd react-frontend
npm install
npm start
```

### 3. Run the backend

Configure your MySQL database and set these environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

Then navigate to `springboot-backend` and run:

```bash
mvnw.cmd spring-boot:run
```

## 👨‍💻 Author

**Likith I N**

GitHub: [likith-de](https://github.com/likith-de)

## 📌 Credits

The project is based on the Java Guides ReactJS and Spring Boot CRUD tutorial. Original source and attribution are retained.
