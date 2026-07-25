const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
      trim: true,
    },

    dreamCompany: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "Preparing",
        "Applied",
        "OA",
        "Interview",
        "HR",
        "Offer",
        "Rejected",
      ],
      default: "Preparing",
    },

    appliedDate: {
      type: Date,
      default: Date.now,
    },

    oaDate: {
      type: Date,
    },

    technicalDate: {
      type: Date,
    },

    hrDate: {
      type: Date,
    },

    jobLink: {
      type: String,
      default: "",
      trim: true,
    },

    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Company", companySchema);