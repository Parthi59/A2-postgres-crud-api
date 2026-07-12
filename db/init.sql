-- Runs automatically the first time the Postgres container starts
-- (Postgres image auto-runs everything in /docker-entrypoint-initdb.d/ on an empty data volume).

CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed one row so /items isn't empty on first run
INSERT INTO items (name)
SELECT 'Sample Item'
WHERE NOT EXISTS (SELECT 1 FROM items);