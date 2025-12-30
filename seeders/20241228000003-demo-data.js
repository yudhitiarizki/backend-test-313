"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert demo course
    await queryInterface.bulkInsert("courses", [
      {
        id: 1,
        title: "Distribution Transformation",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    // Insert demo questions
    await queryInterface.bulkInsert("questions", [
      {
        course_id: 1,
        type: "pilihan-ganda",
        question: "Apakah aku keren bro?",
        options: JSON.stringify([
          { id: "opt_1766920472156_0", text: "ya" },
          { id: "opt_1766920472156_1", text: "tidak" },
        ]),
        correct_answers: JSON.stringify(["opt_1766920472156_0"]),
        order_number: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        course_id: 1,
        type: "pilihan-ganda",
        question: "Apakah km menakjubkan?",
        options: JSON.stringify([
          { id: "opt_1766920490806_0", text: "ya" },
          { id: "opt_1766920490806_1", text: "ngga" },
          { id: "opt_1766920490806_2", text: "mungkin" },
        ]),
        correct_answers: JSON.stringify([
          "opt_1766920490806_1",
          "opt_1766920490806_2",
        ]),
        order_number: 2,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        course_id: 1,
        type: "essay",
        question: "Apakah aku ini?",
        options: null,
        correct_answers: JSON.stringify(["Kamu adalah manusia"]),
        order_number: 3,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("questions", null, {});
    await queryInterface.bulkDelete("courses", null, {});
  },
};
