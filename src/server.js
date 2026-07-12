require('dotenv').config();
const createApp = require('./app');

const PORT = process.env.PORT || 3000;
const DATA_STORE = process.env.DATA_STORE || 'postgres';

function buildRepository() {
  if (DATA_STORE === 'memory') {
    const MemoryItemsRepository = require('./repositories/itemsRepository.memory');
    return new MemoryItemsRepository();
  }
  const pool = require('./db');
  const PostgresItemsRepository = require('./repositories/itemsRepository.postgres');
  return new PostgresItemsRepository(pool);
}

const repository = buildRepository();
const app = createApp(repository);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT} (data store: ${DATA_STORE})`);
});