const express = require("express");
const router = express.Router();
const questionController = require("../controllers/questionController");

router.post("/:id/questions", questionController.addQuestion);
router.put(
  "/:courseId/questions/:questionId",
  questionController.updateQuestion
);
router.delete(
  "/:courseId/questions/:questionId",
  questionController.deleteQuestion
);

module.exports = router;
