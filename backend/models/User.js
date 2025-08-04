const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  points: { type: Number, default: 0 },
  completedTasks: { type: Number, default: 0 },
  failedTasks: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", UserSchema);
