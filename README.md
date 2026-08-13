# Serious Christian Church Membership Management System

## Overview

The **Serious Christian Church Membership Management System** is a web application designed to help the church efficiently manage its membership and administrative activities. The system centralizes member information, making it easier to register new members, update member records, monitor church activities, and improve communication within the church.

The application follows a modular architecture that separates the user interface, business logic, data storage, and communication services, making it scalable, maintainable, and easy to extend.

---

## Architecture

The system consists of four main components:

### Frontend

The frontend is built using **React** and provides the user interface for church administrators and authorized users.

Responsibilities include:

- User authentication
- Registering members
- Viewing and updating member information
- Searching for members
- Viewing reports and dashboards
- Initiating communication requests

The frontend communicates with the backend through REST APIs.

---

### Backend

The backend is developed using **Java** and **Spring Boot**.

Responsibilities include:

- Exposing REST APIs
- Business logic
- Authentication and authorization
- Data validation
- Database access
- Communication with external services

The backend acts as the central component of the application.

---

### Database

The application uses an **SQL database** for persistent storage.

The database stores information such as:

- Church members
- User accounts
- Roles and permissions

The database is only accessed through the backend.

---

### Communication Manager

The Communication Manager is an external service responsible for sending notifications to church members.

Examples include:

- Email notifications
- SMS messages
- WhatsApp notifications
- Birthday reminders

The backend communicates with the Communication Manager using REST APIs.

---

## Request Flow

1. A user performs an action in the React frontend.
2. The frontend sends a REST request to the Spring Boot backend.
3. The backend validates the request.
4. The backend stores or retrieves data from the SQL database.
5. If required, the backend sends a request to the Communication Manager.
6. The backend returns a response to the frontend.
7. The frontend displays the result to the user.

---

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React |
| Backend | Java 21, Spring Boot |
| Database | SQL Database |
| API | REST |
| Containerization | Docker & Docker Compose |

---

## Running the Application

The application is fully containerized using **Docker Compose**.

### Prerequisites

- Docker
- Docker Compose

### Starting the application

Clone the repository:

```bash
git clone https://github.com/GiftPhasha/church-admin-dashboard.git
cd church-admin-dashboard
```

Start all services:

```bash
docker compose up --build
```

This command starts all required services, including:

- React frontend
- Spring Boot backend
- SQL database
- Comms Manager

To run the application in the background:

```bash
docker compose up -d
```

### Stopping the application

```bash
docker compose down
```

To also remove volumes:

```bash
docker compose down -v
```

---

## Project Structure

```
.
├── frontend/          # React application
├── backend/           # Spring Boot application
├── database/          # Database scripts and configuration
├── communication-manager/ # Communication Manager service
├── docker-compose.yml
└── README.md
```

---

## Features

Current and planned features include:

- Member registration
- Member profile management
- Search members
- Attendance management
- Branch management
- Role-based access control
- Reporting and dashboards
- Church communication integration

---

## Benefits

- Centralized member management
- Easy deployment with Docker Compose
- Secure REST APIs
- Modular architecture
- Scalable design
- Easy maintenance and future enhancements

---
# church-dashboard
