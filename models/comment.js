import { DataTypes } from "sequelize";
export default (sequelize) => {
  const Comment = sequelize.define("Comment", commentSchema, {
    timeStamps: true,
    tableName: "Comment",
  });
};
const commentSchema = {
  commentId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
};
