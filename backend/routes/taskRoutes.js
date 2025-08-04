const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasksByUser,
  updateTaskStatus,
} = require("../controllers/taskController");

router.post("/", createTask); // POST /api/tasks
router.get("/:userId", getTasksByUser); // GET /api/tasks/:userId
router.put("/status/:taskId", updateTaskStatus); // PUT /api/tasks/status/:taskId

module.exports = router;
