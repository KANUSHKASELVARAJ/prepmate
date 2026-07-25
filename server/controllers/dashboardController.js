const Dashboard = require("../models/Dashboard");

// Get Dashboard
exports.getDashboard = async (req, res) => {
  try {
    let dashboard = await Dashboard.findOne({
      user: req.user._id,
    });

    if (!dashboard) {
      dashboard = await Dashboard.create({
        user: req.user._id,
      });
    }

    res.status(200).json({
      success: true,
      dashboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Dashboard
exports.updateDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      dashboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};