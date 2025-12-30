require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3001;

console.log("Starting Learning Course API...");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Learning Course API",
    version: "1.0.0",
    endpoints: {
      "GET /api/courses": "Get all courses",
      "GET /api/courses/:id": "Get course detail",
      "POST /api/courses": "Create new course",
      "PUT /api/courses/:id": "Update course",
      "DELETE /api/courses/:id": "Delete course",
      "POST /api/courses/:id/questions": "Add question to course",
      "DELETE /api/courses/:courseId/questions/:questionId": "Delete question",
    },
  });
});

app.use("/api", routes);

console.log("Routes loaded.");

// Error handler (must be last)
app.use(errorHandler);

// Database connection and server start
sequelize
  .authenticate()
  .then(() => {
    console.log("✓ Database connection established successfully");
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);
    });
  })
  .catch((err) => {
    console.error("✗ Unable to connect to database:", err);
    process.exit(1);
  });

console.log("Initialization complete.");
module.exports = app;
