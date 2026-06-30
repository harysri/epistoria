// Routes/stories.js
const express = require("express");
const router = express.Router();
const Story = require("../models/story");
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
    req.user = {
      id: user._id || user.id,
      _id: user._id || user.id,
      ...user,
    };
    next();
  });
};

// ---------------------------------------------------------
// ROUTE 1: Save a new story
// ---------------------------------------------------------
router.post("/save", authenticateToken, async (req, res) => {
  try {
    const { title, content, prompt, genre, tone, excerpt } = req.body;

    // Validation
    if (!title || !content || !prompt || !genre || !tone) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: title, content, prompt, genre, tone",
      });
    }

    // Calculate word count
    const wordCount = content
      .split(/\s+/)
      .filter((word) => word.length > 0).length;

    // Generate excerpt if not provided
    const storyExcerpt =
      excerpt ||
      content.substring(0, 200) + (content.length > 200 ? "..." : "");

    // Create new story
    const story = new Story({
      userId: req.user._id,
      title: title.trim(),
      content,
      prompt,
      genre,
      tone,
      excerpt: storyExcerpt,
      wordCount,
    });

    await story.save();

    res.status(201).json({
      success: true,
      message: "Story saved successfully",
      data: story,
    });
  } catch (err) {
    console.error("Error saving story:", err);
    res.status(500).json({
      success: false,
      error: "Failed to save story",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 2: Get all stories for logged-in user
// ---------------------------------------------------------
router.get("/all", authenticateToken, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [stories, total] = await Promise.all([
      Story.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("title excerpt genre tone wordCount isFavorite createdAt"),
      Story.countDocuments({ userId: req.user._id }),
    ]);

    res.json({
      success: true,
      data: {
        stories,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (err) {
    console.error("Error fetching stories:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch stories",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 4: Update a story
// ---------------------------------------------------------
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const { title, content, genre, tone, isFavorite } = req.body;

    const updateData = {};
    if (title) updateData.title = title.trim();
    if (content) {
      updateData.content = content;
      updateData.wordCount = content
        .split(/\s+/)
        .filter((word) => word.length > 0).length;
      updateData.excerpt =
        content.substring(0, 200) + (content.length > 200 ? "..." : "");
    }
    if (genre) updateData.genre = genre;
    if (tone) updateData.tone = tone;
    if (typeof isFavorite === "boolean") updateData.isFavorite = isFavorite;
    updateData.updatedAt = Date.now();

    const story = await Story.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updateData,
      { new: true },
    );

    if (!story) {
      return res.status(404).json({
        success: false,
        error: "Story not found",
      });
    }

    res.json({
      success: true,
      message: "Story updated successfully",
      data: story,
    });
  } catch (err) {
    console.error("Error updating story:", err);
    res.status(500).json({
      success: false,
      error: "Failed to update story",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 5: Delete a story
// ---------------------------------------------------------
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const story = await Story.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!story) {
      return res.status(404).json({
        success: false,
        error: "Story not found",
      });
    }

    res.json({
      success: true,
      message: "Story deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting story:", err);
    res.status(500).json({
      success: false,
      error: "Failed to delete story",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 6: Toggle favorite status
// ---------------------------------------------------------
router.patch("/:id/favorite", authenticateToken, async (req, res) => {
  try {
    const story = await Story.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!story) {
      return res.status(404).json({
        success: false,
        error: "Story not found",
      });
    }

    story.isFavorite = !story.isFavorite;
    story.updatedAt = Date.now();
    await story.save();

    res.json({
      success: true,
      message: `Story ${story.isFavorite ? "added to" : "removed from"} favorites`,
      data: {
        id: story._id,
        isFavorite: story.isFavorite,
      },
    });
  } catch (err) {
    console.error("Error toggling favorite:", err);
    res.status(500).json({
      success: false,
      error: "Failed to toggle favorite",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 7: Search stories
// ---------------------------------------------------------
router.get("/search/query", authenticateToken, async (req, res) => {
  try {
    const { q, genre, tone } = req.query;

    const filter = { userId: req.user._id };

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
        { excerpt: { $regex: q, $options: "i" } },
      ];
    }

    if (genre) {
      filter.genre = genre;
    }

    if (tone) {
      filter.tone = tone;
    }

    const stories = await Story.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .select("title excerpt genre tone wordCount isFavorite createdAt");

    res.json({
      success: true,
      data: stories,
      count: stories.length,
    });
  } catch (err) {
    console.error("Error searching stories:", err);
    res.status(500).json({
      success: false,
      error: "Failed to search stories",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 8: Get favorite stories
// ---------------------------------------------------------
router.get("/favorites/all", authenticateToken, async (req, res) => {
  try {
    const stories = await Story.find({
      userId: req.user._id,
      isFavorite: true,
    })
      .sort({ createdAt: -1 })
      .select("title excerpt genre tone wordCount createdAt");

    res.json({
      success: true,
      data: stories,
      count: stories.length,
    });
  } catch (err) {
    console.error("Error fetching favorites:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch favorite stories",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 9: Get stats
// ---------------------------------------------------------
router.get("/stats/user", authenticateToken, async (req, res) => {
  try {
    const [totalStories, totalWords, genreCounts] = await Promise.all([
      Story.countDocuments({ userId: req.user._id }),
      Story.aggregate([
        { $match: { userId: req.user._id } },
        { $group: { _id: null, total: { $sum: "$wordCount" } } },
      ]),
      Story.aggregate([
        { $match: { userId: req.user._id } },
        { $group: { _id: "$genre", count: { $sum: 1 } } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        totalStories,
        totalWords: totalWords[0]?.total || 0,
        genreBreakdown: genreCounts,
      },
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch stats",
      details: err.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 3: Get single story by ID
// ---------------------------------------------------------
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const story = await Story.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!story) {
      return res.status(404).json({
        success: false,
        error: "Story not found",
      });
    }

    res.json({
      success: true,
      data: story,
    });
  } catch (err) {
    console.error("Error fetching story:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch story",
      details: err.message,
    });
  }
});

module.exports = router;
