# Task Management Backend

Secure Express and MongoDB REST API for task management with JWT authentication, role-based access control, validation, centralized errors, API versioning, and Swagger docs.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Update `.env` with your MongoDB connection string and JWT secret.

## Environment Variables

- `PORT`: API port, default `5000`
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: secret used to sign JWTs
- `JWT_EXPIRES_IN`: token lifetime, default `7d`
- `CLIENT_URL`: frontend origin for CORS

## Folder Structure

```text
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
```

## API Endpoints

All endpoints are versioned under `/api/v1`.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/register` | No | Register a user |
| POST | `/api/v1/auth/login` | No | Login and receive JWT |
| POST | `/api/v1/tasks` | Yes | Create task |
| GET | `/api/v1/tasks` | Yes | List logged-in user's tasks |
| GET | `/api/v1/tasks/:id` | Yes | Get one task |
| PUT | `/api/v1/tasks/:id` | Yes | Update task |
| DELETE | `/api/v1/tasks/:id` | Yes | Delete task as owner or admin |

Swagger documentation is available at `http://localhost:5000/api-docs`.

## Usage

1. Register or login to receive a token.
2. Send the token as `Authorization: Bearer <token>`.
3. Manage tasks through the protected task routes.
