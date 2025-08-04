const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subject: { type: String, required: true },
  type: { type: String, enum: ["Study", "Lecture", "Coding"], required: true },
  day: { type: String, required: true }, // Example: "Monday"
  startTime: { type: String, required: true }, // "14:00"
  endTime: { type: String, required: true },   // "15:00"
  completed: { type: Boolean, default: false },
  completionTime: { type: String },
  status: { type: String, enum: ["Pending", "Completed", "Missed"], default: "Pending" }
});

module.exports = mongoose.model("Task", TaskSchema);