# A2 — Postgres + Docker CRUD API

An Express CRUD API for managing items, backed by Postgres running in Docker, with a swappable in-memory repository for local dev/tests. Part of the backend survival-kit assignment.

## What this is

A REST API with full CRUD on `/items`, built with a layered architecture:
`routes` → `service` → `repository` (interface implemented by either
`MemoryItemsRepository` or `PostgresItemsRepository`). Swapping storage is a
one-line env var change — the service and routes never change.

## How to install & run

**Requires Docker Desktop running.**

```bash
docker compose up
```

This starts Postgres (with a persistent volume) and the app together. The
app auto-creates its table and seeds one row on first run via `db/init.sql`.

Server runs at `http://localhost:3001`.

To run the app without Docker (e.g. for quick local dev against the
in-memory store instead of Postgres):
```bash
npm install
npm start
```
(Set `DATA_STORE=memory` in `.env` to use the in-memory repository instead of Postgres.)

## Environment variables

Copy `.env.example` to `.env` and fill in real values (already set to sane
local defaults):

POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=appdb
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/appdb
PORT=3001
DATA_STORE=postgres


`.env` is gitignored; only `.env.example` (with placeholder-safe values) is committed.

## Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/` | Health check |
| GET | `/greet?name=X` | Greeting |
| GET | `/items` | List all items |
| GET | `/items/:id` | Get one item (404 if missing) |
| POST | `/items` | Create item — body: `{ "name": "..." }` (400 if invalid) |
| PUT | `/items/:id` | Update item — body: `{ "name": "..." }` (404/400 handled) |
| DELETE | `/items/:id` | Delete item |

## Example requests

```bash
# Create
curl -X POST http://localhost:3001/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test from Postgres"}'
# → 201 {"id":2,"name":"Test from Postgres"}

# List all
curl http://localhost:3001/items
# → [{"id":1,"name":"Sample Item"},{"id":2,"name":"Test from Postgres"}]
```

## Architecture: swapping storage without touching routes/service

`itemsRepository.memory.js` and `itemsRepository.postgres.js` both implement
the same interface: `list`, `getById`, `create`, `update`, `remove`.
`itemsService.js` only ever calls the repository through that interface —
it has no idea whether data lives in a JS array or a Postgres table.
`server.js` picks which one to instantiate based on `DATA_STORE` in `.env`.
Neither `app.js`, `itemsService.js`, nor `routes/items.js` changed when
Postgres was added — that's the architecture proving itself, honestly.

## Persistence proof

1. Started the stack with `docker compose up`, confirmed 3 items in
   `/items` (1 seed row + 2 created via POST).
2. Ran `docker compose down` (full teardown — stops and removes both
   containers) then `docker compose up` again (fresh containers).
3. Checked `/items` again — all 3 items were still present, including
   the ones created via POST before the restart.

This works because Postgres's data directory is mounted to a named Docker
volume (`pgdata`) in `docker-compose.yml`, so data lives outside the
container's own filesystem and survives the container being destroyed and
recreated — unlike the in-memory store, which resets every time the
process restarts.

## Notes

- Originally built and tested on port 3000; switched to `3001` locally due
  to a stray Windows/WSL port-forwarding process holding onto 3000 — no
  code issue, purely an environment quirk on this machine.



