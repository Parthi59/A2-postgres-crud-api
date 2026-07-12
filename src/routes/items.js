const express = require('express');

// Routes only talk to the service. They have no idea if data is in memory or Postgres.
function createItemsRouter(itemsService) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      res.json(await itemsService.list());
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const item = await itemsService.get(req.params.id);
      if (!item) return res.status(404).json({ error: 'Item not found' });
      res.json(item);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const item = await itemsService.create(req.body || {});
      res.status(201).json(item);
    } catch (err) {
      if (err.status) return res.status(err.status).json({ error: err.message });
      next(err);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const item = await itemsService.update(req.params.id, req.body || {});
      res.json(item);
    } catch (err) {
      if (err.status) return res.status(err.status).json({ error: err.message });
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await itemsService.remove(req.params.id);
      res.json({ deleted });
    } catch (err) {
      if (err.status) return res.status(err.status).json({ error: err.message });
      next(err);
    }
  });

  return router;
}

module.exports = createItemsRouter;