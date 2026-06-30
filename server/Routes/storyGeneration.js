// routes/storyGeneration.js
const express = require("express");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");
const { KokoroTTS } = require("kokoro-js");
const fs = require("fs").promises;
const path = require("path");
const wav = require("wav");
const { Readable } = require("stream");
const PDFDocument = require("pdfkit");
const dotenv = require("dotenv");
dotenv.config();

// Initialize Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY, // REQUIRED!
});

// Initialize Kokoro TTS (lazy loading)
let ttsModel = null;
let ttsInitialized = false;

// Available voices in Kokoro
const AVAILABLE_VOICES = [
  "af_bella",
  "af_sarah",
  "am_adam",
  "am_michael",
  "bf_emma",
  "af_nicole",
  "bm_george",
  "bm_lewis",
];

// ---------------------------------------------------------
// ROUTE 1: Generate Story using Gemini API
// ---------------------------------------------------------
router.post("/generate", async (req, res) => {
  try {
    const { prompt, genre, tone } = req.body;

    // Validation
    if (!prompt || !genre || !tone) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: prompt, genre, or tone",
      });
    }

    const enhancedPrompt = `
You are a master storyteller.

Create an engaging ${genre} story with a ${tone} tone based on the idea below.

Idea:
"${prompt}"

Requirements:
- Length: 400-600 words
- Vivid descriptions
- Strong characters
- Clear narrative arc
- Proper paragraphs
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: enhancedPrompt,
    });

    const story = response.text;

    res.json({
      success: true,
      data: {
        story,
        metadata: {
          genre,
          tone,
          originalPrompt: prompt,
          wordCount: story.split(/\s+/).length,
          generatedAt: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error("Story generation error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate story",
      details: error.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 4: Regenerate story with same parameters
// ---------------------------------------------------------
router.post("/regenerate", async (req, res) => {
  try {
    const { prompt, genre, tone, attempt } = req.body;

    if (!prompt || !genre || !tone) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    const enhancedPrompt = `
You are a master storyteller.

Create a DIFFERENT and UNIQUE ${genre} story with a ${tone} tone.
This is regeneration attempt #${attempt || 1}.

Idea:
"${prompt}"

IMPORTANT:
- The story must be completely different from previous attempts
- Use different characters, settings, and plot
- Keep the same genre and tone

Requirements:
- Length: 400-600 words
- Fresh narrative
- Vivid descriptions
- Engaging storytelling
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: enhancedPrompt,
    });

    const story = response.text;

    res.json({
      success: true,
      data: {
        story,
        metadata: {
          genre,
          tone,
          originalPrompt: prompt,
          attempt: attempt || 1,
          wordCount: story.split(/\s+/).length,
          generatedAt: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error("Story regeneration error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to regenerate story",
      details: error.message,
    });
  }
});

// Initialize TTS model
async function initializeTTS() {
  if (ttsInitialized) return ttsModel;

  try {
    console.log("Initializing Kokoro TTS model...");
    const model_id = "onnx-community/Kokoro-82M-ONNX";
    ttsModel = await KokoroTTS.from_pretrained(model_id, {
      dtype: "q8", // Balanced quality and speed
    });
    ttsInitialized = true;
    console.log("✓ Kokoro TTS model loaded successfully!");
    return ttsModel;
  } catch (error) {
    console.error("Failed to initialize TTS:", error);
    throw new Error("TTS initialization failed");
  }
}

//new with improved chunking
// ---------------------------------------------------------
// ROUTE 2: Generate Audio using Kokoro TTS
// ---------------------------------------------------------

// Helper function to merge WAV files properly
async function mergeWavFiles(wavFilePaths) {
  try {
    const audioBuffers = [];

    // Read all WAV files and extract audio data
    for (const filePath of wavFilePaths) {
      const buffer = await fs.readFile(filePath);
      // Skip WAV header (44 bytes) and get raw PCM data
      const audioData = buffer.slice(44);
      audioBuffers.push(audioData);
    }

    // Concatenate all audio data
    const combinedAudio = Buffer.concat(audioBuffers);

    // Read first file to get WAV parameters
    const firstFileBuffer = await fs.readFile(wavFilePaths[0]);

    // Create new WAV header with combined length
    const header = Buffer.alloc(44);

    // Copy header from first file
    firstFileBuffer.copy(header, 0, 0, 44);

    // Update file size in header (bytes 4-7)
    const fileSize = combinedAudio.length + 36;
    header.writeUInt32LE(fileSize, 4);

    // Update data chunk size (bytes 40-43)
    header.writeUInt32LE(combinedAudio.length, 40);

    // Combine header and audio data
    return Buffer.concat([header, combinedAudio]);
  } catch (error) {
    console.error("Error merging WAV files:", error);
    throw error;
  }
}

// Helper function to chunk text intelligently
function chunkText(text, maxChars = 500) {
  const chunks = [];
  const sentences = text.split(/(?<=[.!?])\s+/);
  let currentChunk = "";

  for (const sentence of sentences) {
    const testChunk = currentChunk + (currentChunk ? " " : "") + sentence;

    if (testChunk.length <= maxChars) {
      currentChunk = testChunk;
    } else {
      if (currentChunk) {
        chunks.push(currentChunk);
      }
      currentChunk = sentence;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
}

router.post("/generate-audio", async (req, res) => {
  try {
    const { text, voice, speed } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: "Text is required for audio generation",
      });
    }

    // Initialize TTS if not already done
    const tts = await initializeTTS();

    // Validate voice
    const selectedVoice =
      voice && AVAILABLE_VOICES.includes(voice) ? voice : "af_bella"; // Default voice

    console.log(`Generating audio with voice: ${selectedVoice}`);
    console.log(`Text length: ${text.length} characters`);

    // Chunk text intelligently
    const textChunks = chunkText(text, 500);
    console.log(`Split into ${textChunks.length} chunks for optimal quality`);

    const tempFiles = [];

    try {
      // Generate audio for each chunk
      for (let i = 0; i < textChunks.length; i++) {
        console.log(
          `Processing chunk ${i + 1}/${textChunks.length} (${textChunks[i].length} chars)`,
        );

        const audio = await tts.generate(textChunks[i], {
          voice: selectedVoice,
          speed: speed || 1.0,
        });

        const tempPath = path.join(
          __dirname,
          `temp_audio_${Date.now()}_${i}.wav`,
        );
        await audio.save(tempPath);
        tempFiles.push(tempPath);
      }

      // Merge all WAV files properly
      console.log("Merging audio chunks...");
      const mergedAudio = await mergeWavFiles(tempFiles);

      // Convert to base64
      const audioBase64 = mergedAudio.toString("base64");

      console.log("✓ Audio generation complete!");

      res.json({
        success: true,
        data: {
          audio: audioBase64,
          format: "wav",
          metadata: {
            voice: selectedVoice,
            speed: speed || 1.0,
            textLength: text.length,
            chunks: textChunks.length,
            generatedAt: new Date().toISOString(),
          },
        },
      });
    } finally {
      // Clean up all temp files
      for (const file of tempFiles) {
        try {
          await fs.unlink(file);
        } catch (err) {
          console.error(`Failed to delete temp file ${file}:`, err);
        }
      }
    }
  } catch (error) {
    console.error("Audio generation error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate audio",
      details: error.message,
    });
  }
});

// Helper function to generate PDF
async function generatePDF(title, story, metadata) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margins: {
          top: 72,
          bottom: 72,
          left: 72,
          right: 72,
        },
      });

      const chunks = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      // Add title
      doc.fontSize(24).font("Helvetica-Bold").fillColor("#1a1a1a").text(title, {
        align: "center",
      });

      doc.moveDown(0.5);

      // Add metadata
      doc
        .fontSize(10)
        .font("Helvetica")
        .fillColor("#666666")
        .text(`Genre: ${metadata.genre} | Tone: ${metadata.tone}`, {
          align: "center",
        });

      doc.moveDown(0.3);
      doc.text(
        `Generated on ${new Date(metadata.generatedAt).toLocaleString()}`,
        {
          align: "center",
        },
      );

      // Add separator line
      doc.moveDown(1);
      doc
        .strokeColor("#cccccc")
        .lineWidth(1)
        .moveTo(72, doc.y)
        .lineTo(540, doc.y)
        .stroke();

      doc.moveDown(1.5);

      // Add story content
      doc.fontSize(12).font("Helvetica").fillColor("#333333").text(story, {
        align: "justify",
        lineGap: 5,
      });

      // Add footer
      doc.moveDown(2);
      doc
        .fontSize(8)
        .fillColor("#999999")
        .text("Generated by Epistoria - AI Story Generation Platform", {
          align: "center",
        });

      // Finalize PDF
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

// ---------------------------------------------------------
// ROUTE 6: Generate PDF from story
// ---------------------------------------------------------
router.post("/generate-pdf", async (req, res) => {
  try {
    const { title, story, metadata } = req.body;

    if (!story) {
      return res.status(400).json({
        success: false,
        error: "Story content is required",
      });
    }

    const storyTitle =
      title || metadata?.originalPrompt?.substring(0, 50) || "Untitled Story";
    const pdfMetadata = metadata || {
      genre: "Unknown",
      tone: "Unknown",
      generatedAt: new Date().toISOString(),
    };

    console.log(`Generating PDF for: ${storyTitle}`);

    // Generate PDF
    const pdfBuffer = await generatePDF(storyTitle, story, pdfMetadata);

    // Convert to base64
    const pdfBase64 = pdfBuffer.toString("base64");

    console.log("✓ PDF generated successfully!");

    res.json({
      success: true,
      data: {
        pdf: pdfBase64,
        filename: `${storyTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`,
        metadata: {
          title: storyTitle,
          size: pdfBuffer.length,
          generatedAt: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate PDF",
      details: error.message,
    });
  }
});

// ---------------------------------------------------------
// ROUTE 5: Get available voices
// ---------------------------------------------------------
router.get("/voices", async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        voices: AVAILABLE_VOICES.map((voice) => ({
          id: voice,
          name: voice
            .replace(/_/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase()),
          gender:
            voice.startsWith("af_") || voice.startsWith("bf_")
              ? "female"
              : "male",
          style:
            voice.startsWith("af_") || voice.startsWith("am_")
              ? "american"
              : "british",
        })),
        default: "af_bella",
      },
    });
  } catch (error) {
    console.error("Failed to fetch voices:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch available voices",
      details: error.message,
    });
  }
});

// In your storyGeneration.js routes, add a preview endpoint
router.post("/generate-audio-preview", async (req, res) => {
  try {
    const { text, voice, speed } = req.body;

    // Default preview text if not provided
    const previewText =
      text || "Welcome to Epistoria, where stories come to life.";

    // Initialize TTS if not already done
    const tts = await initializeTTS();

    // Validate voice
    const selectedVoice =
      voice && AVAILABLE_VOICES.includes(voice) ? voice : "af_bella";

    console.log(`Generating audio preview with voice: ${selectedVoice}`);

    // Generate audio for preview text (shorter than full story)
    const audio = await tts.generate(previewText, {
      voice: selectedVoice,
      speed: speed || 1.0,
    });

    const tempPath = path.join(__dirname, `temp_preview_${Date.now()}.wav`);
    await audio.save(tempPath);

    try {
      const audioBuffer = await fs.readFile(tempPath);
      const audioBase64 = audioBuffer.toString("base64");

      res.json({
        success: true,
        data: {
          audio: audioBase64,
          format: "wav",
          metadata: {
            voice: selectedVoice,
            speed: speed || 1.0,
            textLength: previewText.length,
            generatedAt: new Date().toISOString(),
          },
        },
      });
    } finally {
      // Clean up temp file
      try {
        await fs.unlink(tempPath);
      } catch (err) {
        console.error(`Failed to delete temp file ${tempPath}:`, err);
      }
    }
  } catch (error) {
    console.error("Audio preview generation error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate audio preview",
      details: error.message,
    });
  }
});

module.exports = router;
