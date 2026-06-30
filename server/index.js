const express = require("express");
const app = express();
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
require("dotenv").config();
app.use(cors());
app.use(express.json());
app.use(helmet());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ---------------------------------------------------------
// IMPORT ROUTES
// ---------------------------------------------------------
const storyGenerationRoutes = require("./Routes/storyGeneration");
const authRoutes = require("./Routes/Auth");
const historyRoutes = require("./Routes/history");
const storiesRoutes = require("./Routes/stories");

//-----------------------------------------------------------------
// USE ROUTES
// ---------------------------------------------------------

app.use("/api/story", storyGenerationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/stories", storiesRoutes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
