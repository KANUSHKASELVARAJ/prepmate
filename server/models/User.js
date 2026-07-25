const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Invalid Email"],
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    avatar: {
      type: String,
      default: "",
    },
  
  college: {
  type: String,
  default: "Easwari Engineering College",
},

branch: {
  type: String,
  default: "B.Tech Information Technology",
},

batch: {
  type: String,
  default: "2027",
},

cgpa: {
  type: Number,
  default: 0,
},

github: {
  type: String,
  default: "",
},

linkedin: {
  type: String,
  default: "",
},

leetcode: {
  type: String,
  default: "",
},

    bio: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});
// Compare password
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);