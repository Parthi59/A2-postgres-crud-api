// Postgres repository. Same interface as MemoryItemsRepository:
// list, getById, create, update, remove — so the service/routes never know which one they're talking to.
class PostgresItemsRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async list() {
    const { rows } = await this.pool.query('SELECT id, name FROM items ORDER BY id');
    return rows;
  }

  async getById(id) {
    const { rows } = await this.pool.query('SELECT id, name FROM items WHERE id = $1', [id]);
    return rows[0] || null;
  }

  async create({ name }) {
    const { rows } = await this.pool.query(
      'INSERT INTO items (name) VALUES ($1) RETURNING id, name',
      [name]
    );
    return rows[0];
  }

  async update(id, { name }) {
    const { rows } = await this.pool.query(
      'UPDATE items SET name = $1 WHERE id = $2 RETURNING id, name',
      [name, id]
    );
    return rows[0] || null;
  }

  async remove(id) {
    const { rows } = await this.pool.query(
      'DELETE FROM items WHERE id = $1 RETURNING id, name',
      [id]
    );
    return rows[0] || null;
  }
}

module.exports = PostgresItemsRepository;