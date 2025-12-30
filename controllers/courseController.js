const { Course, Question } = require("../models");

const courseController = {
  // Get all courses
  async getAllCourses(req, res, next) {
    try {
      const courses = await Course.findAll({
        attributes: ["id", "title", "created_at"],
        include: [
          {
            model: Question,
            as: "questions",
            attributes: ["id"],
          },
        ],
        order: [["created_at", "DESC"]],
      });

      const formattedCourses = courses.map((course) => ({
        id: course.id.toString(),
        title: course.title,
        questionCount: course.questions.length,
        createdAt: new Date(course.created_at).getTime(),
      }));

      res.status(200).json({
        success: true,
        data: formattedCourses,
        total: formattedCourses.length,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get course by ID
  async getCourseById(req, res, next) {
    try {
      const { id } = req.params;

      const course = await Course.findByPk(id, {
        include: [
          {
            model: Question,
            as: "questions",
            attributes: {
              exclude: [
                "course_id",
                "created_at",
                "updated_at",
                "order_number",
              ],
            },
          },
        ],
      });

      if (!course) {
        return res.status(404).json({
          success: false,
          message: "Course tidak ditemukan",
        });
      }

      const formattedCourse = {
        id: course.id.toString(),
        title: course.title,
        questions: course.questions.map((q) => q.toJSON()),
        createdAt: new Date(course.created_at).getTime(),
      };

      res.status(200).json({
        success: true,
        data: formattedCourse,
      });
    } catch (error) {
      next(error);
    }
  },

  // Create new course
  async createCourse(req, res, next) {
    try {
      const { title } = req.body;

      if (!title || title.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Title wajib diisi",
        });
      }

      const course = await Course.create({ title: title.trim() });

      res.status(201).json({
        success: true,
        message: "Course berhasil dibuat",
        data: {
          id: course.id.toString(),
          title: course.title,
          questions: [],
          createdAt: new Date(course.created_at).getTime(),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Update course
  async updateCourse(req, res, next) {
    try {
      const { id } = req.params;
      const { title } = req.body;

      if (!title || title.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Title wajib diisi",
        });
      }

      const course = await Course.findByPk(id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: "Course tidak ditemukan",
        });
      }

      await course.update({ title: title.trim() });

      res.status(200).json({
        success: true,
        message: "Course berhasil diupdate",
        data: {
          id: course.id.toString(),
          title: course.title,
          createdAt: new Date(course.created_at).getTime(),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete course
  async deleteCourse(req, res, next) {
    try {
      const { id } = req.params;

      const course = await Course.findByPk(id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: "Course tidak ditemukan",
        });
      }

      await course.destroy();

      res.status(200).json({
        success: true,
        message: "Course berhasil dihapus",
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = courseController;
