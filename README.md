# RiverLog

RiverLog is a full-stack whitewater kayaking trip logging application that allows paddlers to record and review their river adventures.

Built using the PERN stack (PostgreSQL, Express, React and Node.js), the project focuses on maintainable architecture, separation of concerns and automated testing.

**Status:** In active development.
<img width="2559" height="1316" alt="RiverLog application showing trip history and the new trip form" src="https://github.com/user-attachments/assets/a349a3c1-88fd-4280-ba5e-7ddd8ec8f0f2" />

## Features

- View previously logged kayaking trips.
- Record new trips, including river name, difficulty grade, date and notes.
- Display favourited trips.
- Persist trip data using PostgreSQL.
- Validate trip data on the client and server.

## Tech Stack

| Area             | Technologies                  |
| ---------------- | ----------------------------- |
| Frontend         | React, Vite, CSS              |
| Backend          | Node.js, Express              |
| Database         | PostgreSQL                    |
| Backend testing  | Jest, Supertest               |
| Frontend testing | Vitest, React Testing Library |
| Version control  | Git, GitHub                   |

## Architecture

The application separates frontend presentation, API communication, backend request handling and database access.

```text
React Frontend
      |
   API Client
      |
  Express API
      |
  Repository
      |
  PostgreSQL
```

The repository pattern encapsulates database operations, whilst a dedicated frontend API client separates HTTP requests from React components.

Separate development and test databases allow automated integration tests to run independently of development data.

## Project Structure

```text
riverlog/
├── backend/
│   ├── repositories/
│   ├── seeds/
│   ├── tests/
│   ├── app.js
│   ├── db.js
│   └── server.js
├── frontend/
│   └── src/
│       ├── clients/
│       ├── components/
│       ├── tests/
│       ├── App.jsx
│       └── main.jsx
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ToranMarriott/riverlog.git
cd riverlog
```

### 2. Configure the database

Ensure PostgreSQL is running locally on port 5432.

```bash
createdb riverlog
createdb riverlog_TEST
```

Seed the development and test databases:

```bash
psql -h localhost riverlog < backend/seeds/riverlog_seed.sql
psql -h localhost riverlog_TEST < backend/seeds/riverlog_seed.sql
```

**Note:** The seed script recreates the trips table and replaces existing trip data.

### 3. Start the backend

```bash
cd backend
npm ci
npm start
```

The API runs at `http://localhost:3001`.

### 4. Start the frontend

In a separate terminal, from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

The application is available at `http://localhost:5173` by default.

## API Endpoints

| Method | Endpoint | Description               |
| ------ | -------- | ------------------------- |
| GET    | `/trips` | Retrieve all logged trips |
| POST   | `/trips` | Create a new trip         |

Example request body for creating a trip:

```json
{
  "river_name": "Tryweryn",
  "difficulty": 4,
  "date": "2026-11-21",
  "notes": "Great water levels"
}
```

Difficulty grades must be between 1 and 6.

## Testing

RiverLog uses automated tests across the database repository, API and frontend.

### Backend

From the `backend` directory:

```bash
npm test
```

Backend tests use a dedicated PostgreSQL test database, which is reset between tests to maintain consistent test data.

### Frontend

Start the backend in test mode from the `backend` directory:

```bash
npm run start:test
```

Ensure the development backend is stopped before starting the test server.

In a separate terminal, from the `frontend` directory:

```bash
npm test
```

Frontend tests cover API client behaviour, component rendering and trip creation.

## Roadmap

### Application functionality

- [x] View logged trips
- [x] Create new trips
- [ ] Edit existing trips
- [ ] Delete trips
- [ ] Toggle trip favourites
- [ ] Sort and filter trips
- [ ] Improve loading, empty and error states

### Engineering improvements

- [ ] Environment-based configuration
- [ ] Improved API validation and error handling
- [ ] Standardised API responses
- [ ] Test database safety checks
- [ ] Expanded automated test coverage
- [ ] Continuous integration with GitHub Actions
- [ ] Containerised development environment
- [ ] Application deployment

## Motivation

As a keen whitewater kayaker, I wanted to build an application that combines my interest in paddling with software engineering.

RiverLog provides a practical opportunity to develop and apply full-stack engineering skills whilst building a product relevant to my own interests.
