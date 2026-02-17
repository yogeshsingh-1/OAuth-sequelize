import sequelize from "../config/connection.js";
import UserModel from "./user.js";

const db = {};

db.sequelize = sequelize;
db.models = {};

db.models.User = UserModel(sequelize);
sequelize
  .sync({ force: true })
  .then(() => console.log("models created"))
  .catch((e) => console.log(e));
export default db;
