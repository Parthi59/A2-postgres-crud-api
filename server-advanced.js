const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory "database"
let items = [
  { id: 1, name: 'Sample Item' }
];
let nextId = 2;

// Helper: find item by id
function findItem(id) {
  return items.find((item) => item.id === Number(id));
}

// --- Health check ---
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// --- Greet ---
app.get('/greet', (req, res) => {
  const name = req.query.name || 'world';
  res.json({ greeting: `Hello, ${name}!` });
});

// --- CRUD: Items ---

// GET all items
app.get('/items', (req, res) => {
  res.json(items);
});

// GET single item
app.get('/items/:id', (req, res) => {
  const item = findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

// POST create item
app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Field "name" is required and must be a non-empty string' });
  }
  const newItem = { id: nextId++, name: name.trim() };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT update item
app.put('/items/:id', (req, res) => {
  const item = findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const { name } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Field "name" is required and must be a non-empty string' });
  }
  item.name = name.trim();
  res.json(item);
});

// DELETE item
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const [deleted] = items.splice(index, 1);
  res.json({ deleted });
});

// --- 404 handler for unknown routes ---
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// --- Global error handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
