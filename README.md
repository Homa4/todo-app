# TODO App — Junior Full-Stack Test Task

Task manager with search, status filter, priorities (1–10) and priority sorting.

**Stack:** Express.js + SQLite (better-sqlite3) · Next.js (App Router) + Tailwind CSS v4

## Features
- List / add / delete tasks
- Mark as done
- Search by title (debounced)
- Filter: all / active / done
- Priority 1–10 with inline editing
- Sort by priority (asc / desc)
- Persistent storage in SQLite

## Run locally

### Backend
```bash
cd backend
npm install
npm run dev        # http://localhost:4000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Run with Docker

Backend and frontend have separate `Dockerfile`s, orchestrated by `docker-compose.yml` in the project root:

```bash
docker compose up --build
```

- Frontend → http://localhost:3000
- Backend  → http://localhost:4000
- SQLite data persists in the `todo-data` named volume.

Stop with `Ctrl+C`, or run detached with `docker compose up --build -d` and stop via `docker compose down`.

> The API URL is baked into the frontend at build time via the `NEXT_PUBLIC_API_URL` build arg in `docker-compose.yml`. Change it there (and rebuild) when deploying behind a real domain.

## API
| Method | Path | Description |
|---|---|---|
| GET | `/api/tasks?search=&status=all\|done\|undone&sort=asc\|desc` | List tasks |
| POST | `/api/tasks` | Create `{ title, priority }` |
| PATCH | `/api/tasks/:id` | Update `{ title?, done?, priority? }` |
| DELETE | `/api/tasks/:id` | Delete |

## Deploy
- **Backend → Render/Railway:** root `backend`, build `npm install`, start `npm start`. Add a persistent disk and set `DB_PATH=/data/todo.db`, `FRONTEND_URL=<vercel-url>`.
- **Frontend → Vercel:** root `frontend`, env `NEXT_PUBLIC_API_URL=<render-url>`.
