# Task Management Frontend

React Vite frontend for registering, logging in, and managing tasks through the Task Management API.

## Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Environment Variables

Create `frontend/.env` if the backend is not running at the default URL:

```bash
VITE_API_URL=http://localhost:5000/api/v1
```

## Pages

- `/register`: create a new account
- `/login`: authenticate with email and password
- `/dashboard`: protected task dashboard

## Usage

1. Start the backend and MongoDB.
2. Start the frontend.
3. Register or login.
4. Create, edit, update status, and delete tasks.
