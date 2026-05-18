# DevSnippet API

A backend for developers to save reusable code snippets. A Typed REST API built with Express, TypeScript, PostgreSQL (raw pg), and Docker Compose.

---

## Docker Environment

Docker configuration files are included in this project.

Due to virtualization restrictions on the current machine BIOS, the application was developed and tested using a locally installed PostgreSQL instance instead of Docker Desktop.

---

## Features
- Full CRUD for code snippets
- Tags support
- Language-based snippets
- Favorites system
- PostgreSQL raw SQL (no ORM)
- Dockerized setup

---

##  Tech Stack
- Node.js
- Express
- TypeScript
- PostgreSQL
- pg (raw queries)
- Docker + Docker Compose

---

## Installation

```bash
npm install
```

---

## Run Locally

### 1. Start DB only
```bash
docker compose up db
```

### 2. Run server
```bash
npm run dev
```

---

## Run with Docker

```bash
docker compose up --build
```

---

##  Environment Variables (.env)

```
PORT=5000

DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=devsnippets
```

> In Docker: DB_HOST = db

---

##  Database Schema

```sql
CREATE TABLE snippets (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    language VARCHAR(100) NOT NULL,
    code TEXT NOT NULL,
    tags TEXT[],
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE favorites (
    id SERIAL PRIMARY KEY,
    snippet_id INT REFERENCES snippets(id) ON DELETE CASCADE
);
```

---

## API Endpoints

### Snippets

| Method | Endpoint | Description |
|------|--------|-------------|
| POST | /api/snippets | Create snippet |
| GET | /api/snippets | Get all snippets |
| GET | /api/snippets/:id | Get snippet by id |
| PUT | /api/snippets/:id | Update snippet |
| DELETE | /api/snippets/:id | Delete snippet |

---
##  Example Request Body

```json
{
  "title": "JWT Middleware",
  "language": "TypeScript",
  "code": "console.log('auth')",
  "tags": ["auth", "jwt"],
  "is_public": true
}
```
---

## Start Order (Important)

1. Run PostgreSQL (Docker)
2. Run schema.sql
3. Start backend
4. Test via Postman

---

