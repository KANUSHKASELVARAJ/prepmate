const express = require("express");

const router = express.Router();

const {
  createProfile,
  getProfile,
  updateProfile,
} = require("../controllers/profileController");

// CREATE PROFILE
router.post("/", createProfile);

// GET PROFILE
router.get("/", getProfile);

// UPDATE PROFILE
router.put("/:id", updateProfile);

module.exports = router;