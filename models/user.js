import { DataTypes } from "sequelize";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
        set(value) {
          this.setDataValue("email", value.toLowerCase());
        },
      },

      password: {
        type: DataTypes.STRING,
        allowNull: true, // nullable for Google users
      },

      googleId: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      avatar: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "Users",
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ["email"],
        },
        {
          unique: true,
          fields: ["googleId"],
          where: {
            googleId: {
              [sequelize.Sequelize.Op.ne]: null,
            },
          },
        },
      ],
    },
  );

  return User;
};
