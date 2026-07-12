const express = require('express');
const createItemsRouter = require('./routes/items');
const ItemsService = require('./services/itemsService');

// Takes a repository (memory OR postgres — same interface) and builds the app around it.
// This function never changes when you swap storage.
function createApp(repository) {
  const app = express();
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'API is running' });
  });

  app.get('/greet', (req, res) => {
    const name = req.query.name || 'world';
    res.json({ greeting: `Hello, ${name}!` });
  });

  const itemsService = new ItemsService(repository);
  app.use('/items', createItemsRouter(itemsService));

  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = createApp;