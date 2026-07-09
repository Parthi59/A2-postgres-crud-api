const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint 1: simple health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// Endpoint 2: greet a name passed as a query param
app.get('/greet', (req, res) => {
  const name = req.query.name || 'world';
  res.json({ greeting: `Hello, ${name}!` });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
