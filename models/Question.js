"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    static associate(models) {
      Question.belongsTo(models.Course, {
        foreignKey: "course_id",
        as: "course",
      });
    }

    toJSON() {
      const values = Object.assign({}, this.get());

      // Remove timestamps
      delete values.created_at;
      delete values.updated_at;
      delete values.course_id;
      delete values.order_number;

      // Parse JSON fields if they're strings
      if (typeof values.options === "string") {
        values.options = JSON.parse(values.options);
      }
      if (typeof values.correct_answers === "string") {
        values.correctAnswers = JSON.parse(values.correct_answers);
      } else {
        values.correctAnswers = values.correct_answers;
      }

      delete values.correct_answers;

      return values;
    }
  }

  Question.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      course_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "courses",
          key: "id",
        },
      },
      type: {
        type: DataTypes.ENUM("pilihan-ganda", "essay"),
        allowNull: false,
        validate: {
          isIn: {
            args: [["pilihan-ganda", "essay"]],
            msg: "Type harus pilihan-ganda atau essay",
          },
        },
      },
      question: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Question tidak boleh kosong",
          },
        },
      },
      options: {
        type: DataTypes.JSON,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue("options");
          return rawValue
            ? typeof rawValue === "string"
              ? JSON.parse(rawValue)
              : rawValue
            : null;
        },
      },
      correct_answers: {
        type: DataTypes.JSON,
        allowNull: false,
        get() {
          const rawValue = this.getDataValue("correct_answers");
          return rawValue
            ? typeof rawValue === "string"
              ? JSON.parse(rawValue)
              : rawValue
            : [];
        },
      },
      order_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      explanation: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Question",
      tableName: "questions",
      underscored: true,
      timestamps: true,
    }
  );

  return Question;
};
