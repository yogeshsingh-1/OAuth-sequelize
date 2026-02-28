class DbService {
  constructor() {}

  // CREATE
  async create(model, data) {
    const result = await model.create(data);
    return result.toJSON();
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

  // find one
  async findByFieldName(model, fieldName, value) {
    const record = await model.findOne({
      where: { [fieldName]: value },
      raw: true,
    });
    return record;
  }
}

export default DbService;
