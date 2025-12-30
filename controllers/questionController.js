const { Question, Course } = require("../models");

const questionController = {
  // Add question to course
  async addQuestion(req, res, next) {
    try {
      const { id } = req.params;
      const { type, question, options, correctAnswers } = req.body;

      // Check if course exists
      const course = await Course.findByPk(id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: "Course tidak ditemukan",
        });
      }

      // Validation
      if (!["pilihan-ganda", "essay"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: 'Type harus "pilihan-ganda" atau "essay"',
        });
      }

      if (!question || question.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Question wajib diisi",
        });
      }

      if (type === "pilihan-ganda") {
        if (!options || !Array.isArray(options) || options.length < 2) {
          return res.status(400).json({
            success: false,
            message: "Pilihan ganda harus memiliki minimal 2 options",
          });
        }

        if (
          !correctAnswers ||
          !Array.isArray(correctAnswers) ||
          correctAnswers.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Pilihan ganda harus memiliki minimal 1 jawaban benar",
          });
        }

        const optionIds = options.map((opt) => opt.id);
        const invalidAnswers = correctAnswers.filter(
          (ans) => !optionIds.includes(ans)
        );
        if (invalidAnswers.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Jawaban benar harus sesuai dengan option yang tersedia",
          });
        }
      }

      if (type === "essay") {
        if (
          !correctAnswers ||
          !Array.isArray(correctAnswers) ||
          correctAnswers.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Essay harus memiliki minimal 1 jawaban benar",
          });
        }
      }

      // Get max order number
      const maxOrder =
        (await Question.max("order_number", { where: { course_id: id } })) || 0;

      // Create question
      const newQuestion = await Question.create({
        course_id: id,
        type,
        question: question.trim(),
        options: type === "pilihan-ganda" ? options : null,
        correct_answers: correctAnswers,
        order_number: maxOrder + 1,
      });

      res.status(201).json({
        success: true,
        message: "Question berhasil ditambahkan",
        data: newQuestion.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete question
  async deleteQuestion(req, res, next) {
    try {
      const { courseId, questionId } = req.params;

      const question = await Question.findOne({
        where: { id: questionId, course_id: courseId },
      });

      if (!question) {
        return res.status(404).json({
          success: false,
          message: "Question tidak ditemukan",
        });
      }

      await question.destroy();

      res.status(200).json({
        success: true,
        message: "Question berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = questionController;
