// models/PromptHistory.js
const mongoose = require("mongoose");

const promptHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member",
    required: true,
    index: true,
  },
  text: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    required: true,
  },
  storyGenerated: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Index for efficient querying
promptHistorySchema.index({ userId: 1, createdAt: -1 });

const PromptHistory = mongoose.model("PromptHistory", promptHistorySchema);

module.exports = PromptHistory;
