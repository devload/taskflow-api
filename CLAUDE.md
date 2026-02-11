# taskflow-api

REST API backend for the TaskFlow application.

## Architecture
- Express.js with ESM modules
- JWT authentication (Bearer token)
- Role-based access control (RBAC) via taskflow-shared
- In-memory data store (no database)

## API Endpoints
| Method | Path | Auth | Permission | Description |
|--------|------|------|------------|-------------|
| POST | /auth/login | No | - | Login, returns JWT |
| POST | /auth/register | No | - | Register new user |
| GET | /health | No | - | Health check |
| GET | /tasks | Yes | read | List tasks |
| GET | /tasks/:id | Yes | read | Get task |
| POST | /tasks | Yes | create | Create task |
| PUT | /tasks/:id | Yes | update | Update task |
| DELETE | /tasks/:id | Yes | delete | Delete task |

## Default Admin Account
- Email: admin@taskflow.dev
- Password: admin123

## Running
```bash
npm install
npm run dev     # development with --watch
npm start       # production
```

## Environment Variables
- `PORT` — server port (default: 3001)
- `JWT_SECRET` — JWT signing secret
- `CORS_ORIGIN` — allowed CORS origin (default: http://localhost:5173)

## Dependencies
- `taskflow-shared` — shared constants, roles, validation
- `express` — HTTP framework
- `jsonwebtoken` — JWT tokens
- `cors` — CORS middleware

## Key Patterns
- All task mutations validate through `taskflow-shared/validation`
- Status transitions enforced via `canTransition()` from shared
- RBAC uses shared PERMISSIONS map
- Store is in-memory; restarts reset data to seed state
