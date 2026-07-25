const Goal = require("../models/Goal");

// Get Goals
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });

    res.json({
      success: true,
      goals,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Add Goal
exports.createGoal = async (req, res) => {
  try {
    const goal = await Goal.create({
      user: req.user.id,
      text: req.body.text,
    });

    res.status(201).json({
      success: true,
      goal,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Toggle Complete
exports.toggleGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    goal.completed = !goal.completed;

    await goal.save();

    res.json({
      success: true,
      goal,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Goal
exports.deleteGoal = async (req, res) => {
  try {
    await Goal.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Goal Deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};