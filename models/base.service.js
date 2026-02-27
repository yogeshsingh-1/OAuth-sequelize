class BaseService {
  constructor() {}

  // CREATE
  async create(model, data) {
    return await model.create(data);
  }

  // GET ALL
  async findAll(model, options = {}) {
    return await model.findAll(options);
  }

  // GET BY ID
  async findById(model, id) {
    return await model.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const record = await this.Model.findByPk(id);
    if (!record) throw new Error("Record not found");

    return await record.update(data);
  }

  // DELETE
  async delete(id) {
    const record = await this.Model.findByPk(id);
    if (!record) throw new Error("Record not found");

    await record.destroy();
    return true;
  }
}

export default BaseService;
