const express = require("express");

const router = express.Router();

const {
  getGoals,
  createGoal,
  toggleGoal,
  deleteGoal,
} = require("../controllers/goalController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getGoals);

router.post("/", protect, createGoal);

router.put("/:id", protect, toggleGoal);

router.delete("/:id", protect, deleteGoal);

module.exports = router;