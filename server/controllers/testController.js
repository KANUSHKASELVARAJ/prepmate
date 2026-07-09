const User = require("../models/User");

exports.test = async (req, res) => {
  const users = await User.find();

  res.json(users);
};