import BaseConnection from "../models/base.service.js";
class PostController {
  baseConnection;
  constructor() {
    this.baseConnection = new BaseConnection();
  }
  async add(req, res, next) {
    try {
      const requestBody = req.body;
      console.log(requestBody);
      return res.status(201).json({
        message: "Post created successfully",
      });
    } catch (e) {
      next(e);
    }
  }
  async getById(req, res) {}
  async updateById(req, res) {}
  async deleteById(req, res) {}
}
export default new PostController();
