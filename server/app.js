const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const testRoutes = require("./routes/testRoutes");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const goalRoutes = require("./routes/goalRoutes");
const eventRoutes = require("./routes/eventRoutes");dotenv.config();
const companyRoutes = require("./routes/companyRoutes");
//const activityRoutes = require("./routes/activityRoutes");
const app = express();
const profileRoutes=require("./routes/profileRoutes");
app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/companies", companyRoutes);
//app.use("/api/activity", activityRoutes);
app.use(cookieParser());

app.use("/api/profile",profileRoutes);
app.get("/", (req, res) => {
  res.send("PREPMATE Backend Running 🚀");
});

module.exports = app;