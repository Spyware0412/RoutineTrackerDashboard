const User = require("../models/User");

// Create or login a user
exports.createOrLoginUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ name, email });
      await user.save();
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get stats for a user
exports.getUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({
      points: user.points,
      completedTasks: user.completedTasks,
      failedTasks: user.failedTasks,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
