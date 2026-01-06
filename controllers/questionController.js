const { Question, Course } = require("../models");

const questionController = {
  // Add question to course
  async addQuestion(req, res, next) {
    try {
      const { id } = req.params;
      const { type, question, options, correctAnswers, explanation } = req.body;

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
        explanation: explanation || null,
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

  // Update question
  async updateQuestion(req, res, next) {
    try {
      const { courseId, questionId } = req.params;
      const { type, question, options, correctAnswers, explanation } = req.body;

      // Find question
      const existingQuestion = await Question.findOne({
        where: { id: questionId, course_id: courseId },
      });

      if (!existingQuestion) {
        return res.status(404).json({
          success: false,
          message: "Question tidak ditemukan",
        });
      }

      // Validation
      if (type && !["pilihan-ganda", "essay"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: 'Type harus "pilihan-ganda" atau "essay"',
        });
      }

      if (question !== undefined && question.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Question tidak boleh kosong",
        });
      }

      const updateType = type || existingQuestion.type;

      // Validation for multiple choice
      if (updateType === "pilihan-ganda") {
        if (options !== undefined) {
          if (!Array.isArray(options) || options.length < 2) {
            return res.status(400).json({
              success: false,
              message: "Pilihan ganda harus memiliki minimal 2 options",
            });
          }
        }

        if (correctAnswers !== undefined) {
          if (!Array.isArray(correctAnswers) || correctAnswers.length === 0) {
            return res.status(400).json({
              success: false,
              message: "Pilihan ganda harus memiliki minimal 1 jawaban benar",
            });
          }

          // Validate correctAnswers against options
          const optionsToValidate = options || existingQuestion.options;
          if (optionsToValidate) {
            const optionIds = optionsToValidate.map((opt) => opt.id);
            const invalidAnswers = correctAnswers.filter(
              (ans) => !optionIds.includes(ans)
            );
            if (invalidAnswers.length > 0) {
              return res.status(400).json({
                success: false,
                message:
                  "Jawaban benar harus sesuai dengan option yang tersedia",
              });
            }
          }
        }
      }

      // Validation for essay
      if (updateType === "essay") {
        if (correctAnswers !== undefined) {
          if (!Array.isArray(correctAnswers) || correctAnswers.length === 0) {
            return res.status(400).json({
              success: false,
              message: "Essay harus memiliki minimal 1 jawaban benar",
            });
          }
        }
      }

      // Prepare update data
      const updateData = {};
      if (type !== undefined) updateData.type = type;
      if (question !== undefined) updateData.question = question.trim();
      if (options !== undefined)
        updateData.options = updateType === "pilihan-ganda" ? options : null;
      if (correctAnswers !== undefined)
        updateData.correct_answers = correctAnswers;
      if (explanation !== undefined) updateData.explanation = explanation;

      // Update question
      await existingQuestion.update(updateData);

      res.status(200).json({
        success: true,
        message: "Question berhasil diupdate",
        data: existingQuestion.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = questionController;
