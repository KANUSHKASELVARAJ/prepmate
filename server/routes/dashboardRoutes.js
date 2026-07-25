const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getDashboard,
  updateDashboard,
  
} = require("../controllers/dashboardController");

router.get("/", protect, getDashboard);

router.put("/", protect, updateDashboard);

module.exports = router;