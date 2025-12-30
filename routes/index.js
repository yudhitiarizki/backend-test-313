const express = require("express");
const router = express.Router();
const courseRoutes = require("./courseRoutes");
const questionRoutes = require("./questionRoutes");

// Mount routes
router.use("/courses", courseRoutes);
router.use("/courses", questionRoutes);

module.exports = router;
