# TaskFlow API

A secure, production-ready RESTful backend for the [TaskFlow Lite](https://priyanka821.github.io/Taskflow-Lite/) task manager, built with Node.js and Express. It replaces the frontend's `localStorage` persistence with a real HTTP API and standardized CRUD endpoints.

## Features

- RESTful, resource-oriented endpoints under `/api/tasks`
- Centralized error handling with consistent JSON error responses
- Request validation with [Zod](https://zod.dev/) (bad input never reaches business logic)
- Security headers via `helmet` + custom hardening middleware
- Configurable CORS allow-list
- Request logging via `morgan`
- Rate limiting on all `/api` routes
- Health check endpoint for uptime monitoring
- Postman collection with automated tests for every endpoint and error path

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev      # auto-restarts on file changes
# or
npm start
```

The API starts on `http://localhost:5000` by default.

## Project Structure

```
taskflow-api/
├── server.js                    # App entry point & middleware pipeline
├── package.json
├── .env.example
├── src/
│   ├── routes/
│   │   ├── taskRoutes.js        # /api/tasks endpoints
│   │   └── healthRoutes.js      # /health endpoint
│   ├── controllers/
│   │   └── taskController.js    # CRUD business logic
│   ├── middleware/
│   │   ├── validate.js          # Zod request validation
│   │   ├── security.js          # Extra security headers
│   │   ├── rateLimiter.js       # express-rate-limit config
│   │   └── errorHandler.js      # 404 + central error handler
│   ├── validators/
│   │   └── taskSchemas.js       # Zod schemas for task payloads
│   ├── data/
│   │   └── taskStore.js         # In-memory data store (swap for a DB later)
│   └── utils/
│       ├── ApiError.js          # Structured HTTP error class
│       └── asyncHandler.js      # Async route wrapper
└── tests/
    └── TaskFlow-API.postman_collection.json
```

## API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint         | Description       | Success | Errors            |
|--------|------------------|--------------------|---------|--------------------|
| GET    | `/api/tasks`     | List all tasks     | 200     | 500                |
| GET    | `/api/tasks/:id` | Get a single task  | 200     | 404, 400 (bad id)  |
| POST   | `/api/tasks`     | Create a task      | 201     | 400                |
| PUT    | `/api/tasks/:id` | Update a task      | 200     | 404, 400           |
| DELETE | `/api/tasks/:id` | Delete a task      | 204     | 404, 400 (bad id)  |
| GET    | `/health`        | Health check       | 200     | —                  |

### Task object

```json
{
  "id": 1,
  "text": "Write project documentation",
  "completed": false,
  "createdAt": "2026-07-01T09:30:00.000Z",
  "updatedAt": "2026-07-01T09:30:00.000Z"
}
```

### Example requests

**Create a task**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"text": "Write project documentation"}'
```

**Update a task**
```bash
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a task**
```bash
curl -X DELETE http://localhost:5000/api/tasks/1
```

### Error response shape

```json
{
  "error": "Task with id 42 not found"
}
```

Validation errors include a `details` array describing each invalid field:

```json
{
  "error": "Validation failed",
  "details": [
    { "field": "text", "message": "Task text cannot be empty" }
  ]
}
```

## Connecting the TaskFlow Lite frontend

1. Deploy this API (e.g. Render, Railway, Fly.io) or run it locally.
2. Add the frontend's origin to `CORS_ORIGIN` in `.env` — it already includes `https://priyanka821.github.io` by default.
3. In the frontend, replace the `localStorage` read/write calls with `fetch` calls to these endpoints (e.g. `fetch('https://your-api-url/api/tasks')`).

## Testing

Import `tests/TaskFlow-API.postman_collection.json` into Postman or Thunder Client, set the `baseUrl` collection variable, and run the collection. It covers all five endpoints plus 400/404 error paths.

## Environment Variables

| Variable                | Default        | Description                                  |
|--------------------------|----------------|-----------------------------------------------|
| `PORT`                   | `5000`         | Port the server listens on                    |
| `NODE_ENV`               | `development`  | `development` or `production`                 |
| `CORS_ORIGIN`            | —              | Comma-separated list of allowed origins        |
| `RATE_LIMIT_WINDOW_MS`   | `900000`       | Rate limit window (ms)                         |
| `RATE_LIMIT_MAX`         | `100`          | Max requests per IP per window                 |

## Roadmap

- [ ] Swap in-memory store for MongoDB/Postgres
- [ ] Add Swagger/OpenAPI docs
- [ ] Add JWT-based auth for multi-user support
- [ ] Docker + CI/CD pipeline
