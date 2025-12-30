const express = require("express");
const router = express.Router();
const questionController = require("../controllers/questionController");

router.post("/:id/questions", questionController.addQuestion);
router.delete(
  "/:courseId/questions/:questionId",
  questionController.deleteQuestion
);

module.exports = router;
