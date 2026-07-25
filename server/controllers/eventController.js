const Event = require("../models/Event");

// Get Events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find({ user: req.user.id }).sort({
      date: 1,
    });

    res.json({
      success: true,
      events,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Add Event
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      user: req.user.id,
      title: req.body.title,
      date: req.body.date,
      type: req.body.type,
    });

    res.status(201).json({
      success: true,
      event,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Event
exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Event deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};