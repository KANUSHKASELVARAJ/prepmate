const mongoose = require("mongoose");

const dashboardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    dsaSolved: {
      type: Number,
      default: 0,
    },

    resumeScore: {
      type: Number,
      default: 0,
    },

    aptitudeCompleted: {
      type: Number,
      default: 0,
    },

    coreSubjectsCompleted: {
      type: Number,
      default: 0,
    },

    projects: {
      type: Number,
      default: 0,
    },

    companiesApplied: {
      type: Number,
      default: 0,
    },

    internships: {
      type: Number,
      default: 0,
    },

    contests: {
      type: Number,
      default: 0,
    },

    studyStreak: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Dashboard", dashboardSchema);