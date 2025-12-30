"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    static associate(models) {
      Course.hasMany(models.Question, {
        foreignKey: "course_id",
        as: "questions",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      const values = Object.assign({}, this.get());

      // Convert timestamps to milliseconds
      if (values.created_at) {
        values.createdAt = new Date(values.created_at).getTime();
        delete values.created_at;
      }
      if (values.updated_at) {
        delete values.updated_at;
      }

      return values;
    }
  }

  Course.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Title tidak boleh kosong",
          },
          len: {
            args: [1, 255],
            msg: "Title harus antara 1-255 karakter",
          },
        },
      },
    },
    {
      sequelize,
      modelName: "Course",
      tableName: "courses",
      underscored: true,
      timestamps: true,
    }
  );

  return Course;
};
