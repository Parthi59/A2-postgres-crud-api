# First API Endpoint

Two versions included:

- **`server.js`** — the minimal assignment version (two GET endpoints)
- **`server-advanced.js`** — an upgraded version with full CRUD, input validation, and error handling

## Run it

```bash
npm install

# simple version
npm start

# advanced version
npm run start:advanced
```

Server runs at `http://localhost:3000`.

---

## Simple version (`server.js`)

- `GET /` → `{ "status": "ok", "message": "API is running" }`
- `GET /greet?name=YourName` → `{ "greeting": "Hello, YourName!" }`

```bash
curl http://localhost:3000/
curl "http://localhost:3000/greet?name=Alice"
```

---

## Advanced version (`server-advanced.js`)

In-memory "items" store with full CRUD, validation, and error handling.

| Method | Route | Description |
|---|---|---|
| GET | `/` | Health check |
| GET | `/greet?name=X` | Greeting |
| GET | `/items` | List all items |
| GET | `/items/:id` | Get one item (404 if missing) |
| POST | `/items` | Create item — body: `{ "name": "..." }` (400 if invalid) |
| PUT | `/items/:id` | Update item — body: `{ "name": "..." }` (404/400 handled) |
| DELETE | `/items/:id` | Delete item |

### Example requests

```bash
# Create
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"New Item"}'
# → {"id":2,"name":"New Item"}

# List all
curl http://localhost:3000/items
# → [{"id":1,"name":"Sample Item"},{"id":2,"name":"New Item"}]

# Update
curl -X PUT http://localhost:3000/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Item"}'
# → {"id":1,"name":"Updated Item"}

# Delete
curl -X DELETE http://localhost:3000/items/2
# → {"deleted":{"id":2,"name":"New Item"}}

# Missing item
curl http://localhost:3000/items/999
# → 404 {"error":"Item not found"}

# Invalid input
curl -X POST http://localhost:3000/items -H "Content-Type: application/json" -d '{}'
# → 400 {"error":"Field \"name\" is required and must be a non-empty string"}
```

All of the above were run and verified against a live instance of the server.
