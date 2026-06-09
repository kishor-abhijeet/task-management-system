# Task Management System

Full-stack task management assignment using Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-validator, Swagger, React, Vite, Axios, and React Router.

## Folder Structure

```text
TaskManagementWebApp/
  backend/
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      validators/
      docs/
      utils/
    server.js
    .env.example
    package.json
    README.md
  frontend/
    src/
      pages/
      components/
      services/
      context/
      App.jsx
    package.json
    README.md
  postman_collection.json
  SCALABILITY.md
```

## Setup Instructions

Start MongoDB locally or provide a hosted MongoDB connection string.

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Backend: `http://localhost:5000`

Frontend: `http://localhost:5173`

Swagger: `http://localhost:5000/api-docs`


## API Endpoints

All API routes use `/api/v1`.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/register` | No | Register user |
| POST | `/api/v1/auth/login` | No | Login user |
| POST | `/api/v1/tasks` | Yes | Create task |
| GET | `/api/v1/tasks` | Yes | Get logged-in user's tasks |
| GET | `/api/v1/tasks/:id` | Yes | Get one task |
| PUT | `/api/v1/tasks/:id` | Yes | Update task |
| DELETE | `/api/v1/tasks/:id` | Yes | Delete task if owner or admin |

## Usage Guide

1. Register a user from the frontend or `POST /api/v1/auth/register`.
2. Login to receive a JWT.
3. The frontend stores the JWT and automatically attaches it to API requests.
4. Create, edit, complete, and delete tasks from the dashboard.
5. Import `postman_collection.json` into Postman for API testing.

## Commands

```bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```
