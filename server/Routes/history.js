// routes/history.js
const express = require("express");
const router = express.Router();
const PromptHistory = require("../models/PromptHistory");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      error: "Access token required",
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        error: "Invalid or expired token",
      });
    }
    // Support both 'id' and '_id' from token
    req.user = {
      id: user._id || user.id,
      ...user,
    };
    next();
  });
};

// Save prompt to history
router.post("/save", authenticateToken, async (req, res) => {
  try {
    const { text, genre, tone, storyGenerated } = req.body;

    if (!text || !genre || !tone) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    const prompt = new PromptHistory({
      userId: req.user._id,
      text,
      genre,
      tone,
      storyGenerated: storyGenerated || false,
    });

    await prompt.save();

    res.status(201).json({
      success: true,
      message: "Prompt saved to history",
      data: prompt,
    });
  } catch (err) {
    console.error("Error saving prompt:", err);
    res.status(500).json({
      success: false,
      error: "Failed to save prompt",
    });
  }
});

// Get recent prompts
router.get("/recent", authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const prompts = await PromptHistory.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("text genre tone createdAt");

    res.json({
      success: true,
      data: prompts,
    });
  } catch (err) {
    console.error("Error fetching recent prompts:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch prompts",
    });
  }
});

// Delete prompt
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const prompt = await PromptHistory.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!prompt) {
      return res.status(404).json({
        success: false,
        error: "Prompt not found",
      });
    }

    res.json({
      success: true,
      message: "Prompt deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting prompt:", err);
    res.status(500).json({
      success: false,
      error: "Failed to delete prompt",
    });
  }
});

module.exports = router;
