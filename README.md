# Taskify - Full Stack Task Management Application

Taskify is a full-stack web application designed to manage projects and tasks efficiently. It allows users to create projects, add tasks, track progress, and manage their work in a simple and intuitive interface.

The application is developed using Spring Boot for the backend, Angular for the frontend, and PostgreSQL as the database. The entire system is containerized using Docker and Docker Compose.

## Tools Used

### Backend

- Java 17
- Spring Boot
- Spring Data JPA (Hibernate)
- Maven

### Frontend

- Angular
- TypeScript
- HTML/CSS
- Tailwind CSS
- Nginx (for production)

### Database

- PostgreSQL

### DevOps & Deployment

- Docker
- Docker Compose

## How to Run the Application

### Prerequisites

- Java 17 (or Java 21)
- Maven
- Node.js and npm
- PostgreSQL (or Docker)

## Running with Docker

To run the entire application stack with Docker Compose:

```bash
docker-compose up --build
```

docker exec -it postgres_db psql -U postgres -d taskdb
INSERT INTO users (email, password)
VALUES ('test@hahn.com', '123456789');

## Or Running localy

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

1. Install dependencies and build the project:

```bash
mvn clean install

Update the database configuration in
src/main/resources/application.properties  et en docker compose 


```bash
mvn spring-boot:run
```

now backend is runnig  http://localhost:8083
Insert a User via pgAdmin

Open pgAdmin

Connect to your PostgreSQL server

INSERT INTO users (email, password) VALUES ('test@hahn.com', '1234');

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

1. Install dependencies:

```bash
npm install
```

1. Start the development server:

```bash
ng serve
```

1. Open your browser and navigate to `http://localhost:4200`

### video link

https://www.youtube.com/watch?v=og6-rcvJPa0
