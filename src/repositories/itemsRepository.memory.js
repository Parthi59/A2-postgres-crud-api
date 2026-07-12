// In-memory repository. Implements: list, getById, create, update, remove.
// Used for local dev/tests without a database.
class MemoryItemsRepository {
  constructor() {
    this.items = [{ id: 1, name: 'Sample Item' }];
    this.nextId = 2;
  }

  async list() {
    return this.items;
  }

  async getById(id) {
    return this.items.find((item) => item.id === Number(id)) || null;
  }

  async create({ name }) {
    const item = { id: this.nextId++, name };
    this.items.push(item);
    return item;
  }

  async update(id, { name }) {
    const item = await this.getById(id);
    if (!item) return null;
    item.name = name;
    return item;
  }

  async remove(id) {
    const index = this.items.findIndex((item) => item.id === Number(id));
    if (index === -1) return null;
    const [deleted] = this.items.splice(index, 1);
    return deleted;
  }
}

module.exports = MemoryItemsRepository;