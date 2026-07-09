const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const testRoutes = require("./routes/testRoutes");
const authRoutes = require("./routes/authRoutes");
dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);

app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("PREPMATE Backend Running 🚀");
});

module.exports = app;