// Service layer: validation + orchestration. Talks only to the repository interface,
// never to Postgres or memory directly. This is what "swap storage, don't touch service" proves.
class ItemsService {
  constructor(repository) {
    this.repository = repository;
  }

  async list() {
    return this.repository.list();
  }

  async get(id) {
    return this.repository.getById(id);
  }

  async create(data) {
    this.validateName(data.name);
    return this.repository.create({ name: data.name.trim() });
  }

  async update(id, data) {
    this.validateName(data.name);
    const updated = await this.repository.update(id, { name: data.name.trim() });
    if (!updated) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    return updated;
  }

  async remove(id) {
    const deleted = await this.repository.remove(id);
    if (!deleted) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    return deleted;
  }

  validateName(name) {
    if (!name || typeof name !== 'string' || !name.trim()) {
      const err = new Error('Field "name" is required and must be a non-empty string');
      err.status = 400;
      throw err;
    }
  }
}

module.exports = ItemsService;