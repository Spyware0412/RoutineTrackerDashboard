const Task = require("../models/Task");
const User = require("../models/User");

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all tasks for a user
exports.getTasksByUser = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.params.userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update task status (complete/fail)
exports.updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status, completionTime } = req.body;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    task.status = status;
    task.completed = status === "Completed";
    task.completionTime = completionTime;

    await task.save();

    // Update user's stats
    const user = await User.findById(task.userId);
    if (status === "Completed") user.completedTasks += 1;
    else if (status === "Missed") user.failedTasks += 1;
    if (status === "Completed") user.points += 10;

    await user.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
