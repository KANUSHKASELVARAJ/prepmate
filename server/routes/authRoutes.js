const express = require("express");

const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
console.log("REGISTER:", register);
console.log("LOGIN:", login);
console.log("PROFILE:", getProfile);


router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getProfile);
module.exports = router;