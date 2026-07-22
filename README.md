# Access Desk

A full-stack educational project demonstrating JWT authentication and hierarchical role-based authorization without a database.

## Stack

- Frontend: Vite, React, TypeScript, React Router, Axios, Tailwind CSS
- Backend: Node.js, Express, bcrypt, jsonwebtoken
- Persistence: `backend/data/users.json`

## Run locally

Install dependencies in the root, frontend, and backend folders, then start both services from the root:

```bash
pnpm install
pnpm --dir frontend install
pnpm --dir backend install
pnpm dev
```

The Vite app runs on `http://localhost:3000` and proxies API calls to the Express server on `http://localhost:5000`.

## Access hierarchy

| Role | Employee | Manager | Admin |
|---|---:|---:|---:|
| Employee | Yes | No | No |
| Manager | Yes | Yes | No |
| Admin | Yes | Yes | Yes |

Frontend guards improve navigation and user experience. The Express `authenticateToken` and `authorize` middleware remain the security boundary.

## API

Authentication:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

Protected resources:

- `GET /api/employee` — all authenticated roles
- `GET /api/manager` — Manager and Admin
- `GET /api/admin` — Admin only

## Project structure

```text
frontend/
  src/components/       Shared shell and route guard
  src/context/          Authentication state
  src/lib/              Axios API client
  src/pages/            Auth, dashboard, and status pages
backend/
  data/users.json       JSON user persistence
  middleware/auth.js    JWT authentication and RBAC
  routes/               Authentication and protected APIs
  utils/users.js        User validation and file operations
```

## Security note

This learning project stores the JWT in `localStorage` and permits role selection during registration so RBAC can be tested easily. A production app should assign roles server-side, use secure HttpOnly cookies, require a strong environment-provided JWT secret, restrict CORS, add rate limiting, and use a transactional database.
