// // models/Story.js
// const mongoose = require("mongoose");

// const storySchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Member",
//     required: true,
//     index: true,
//   },
//   title: {
//     type: String,
//     required: true,
//     trim: true,
//   },
//   excerpt: {
//     type: String,
//     required: true,
//     maxlength: 500,
//   },
//   content: {
//     type: String,
//     required: true,
//   },
//   prompt: {
//     type: String,
//     required: true,
//   },
//   genre: {
//     type: String,
//     required: true,
//     enum: ["Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror"],
//   },
//   tone: {
//     type: String,
//     required: true,
//     enum: ["Adventurous", "Melancholic", "Humorous", "Dark", "Inspiring"],
//   },
//   wordCount: {
//     type: Number,
//     default: 0,
//   },
//   isFavorite: {
//     type: Boolean,
//     default: false,
//   },
//   audioUrl: {
//     type: String,
//     default: null,
//   },
//   pdfUrl: {
//     type: String,
//     default: null,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//     index: true,
//   },
//   updatedAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// // Update the updatedAt timestamp before saving
// storySchema.pre("save", function (next) {
//   this.updatedAt = Date.now();

//   // Calculate word count if not set
//   if (!this.wordCount && this.content) {
//     this.wordCount = this.content
//       .split(/\s+/)
//       .filter((word) => word.length > 0).length;
//   }

//   // Generate excerpt if not set
//   if (!this.excerpt && this.content) {
//     this.excerpt =
//       this.content.substring(0, 200) + (this.content.length > 200 ? "..." : "");
//   }

//   next();
// });

// // Index for efficient querying
// storySchema.index({ userId: 1, createdAt: -1 });
// storySchema.index({ userId: 1, genre: 1 });
// storySchema.index({ userId: 1, isFavorite: 1 });

// const Story = mongoose.model("Story", storySchema);

// module.exports = Story;

const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    excerpt: {
      type: String,
      maxlength: 500,
    },

    content: {
      type: String,
      required: true,
    },

    prompt: {
      type: String,
      required: true,
    },

    genre: {
      type: String,
      required: true,
      enum: ["Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror"],
      index: true,
    },

    tone: {
      type: String,
      required: true,
      enum: ["Adventurous", "Melancholic", "Humorous", "Dark", "Inspiring"],
    },

    wordCount: {
      type: Number,
      default: 0,
    },

    isFavorite: {
      type: Boolean,
      default: false,
      index: true,
    },

    audioUrl: {
      type: String,
      default: null,
    },

    pdfUrl: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, // creates createdAt + updatedAt automatically
  },
);

//
// ---------------------------------------------------------
// PRE-VALIDATE HOOK (Mongoose 9 SAFE)
// ---------------------------------------------------------
// ❌ no async
// ❌ no next()
// ✅ pure function
//
storySchema.pre("validate", function () {
  if (this.content) {
    // Word count
    this.wordCount = this.content.split(/\s+/).filter(Boolean).length;

    // Excerpt
    if (!this.excerpt) {
      this.excerpt =
        this.content.substring(0, 200) +
        (this.content.length > 200 ? "..." : "");
    }
  }
});

//
// ---------------------------------------------------------
// INDEXES (define AFTER schema, BEFORE model)
// ---------------------------------------------------------
storySchema.index({ userId: 1, createdAt: -1 });
storySchema.index({ userId: 1, genre: 1 });
storySchema.index({ userId: 1, isFavorite: 1 });

//
// ---------------------------------------------------------
// MODEL EXPORT
// ---------------------------------------------------------
const Story = mongoose.model("Story", storySchema);
module.exports = Story;
