import express from "express";
import multer from "multer";
import fs from "fs";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
const upload = multer({ dest: "uploads/" });

// POST route for transcription
app.post("/api/transcribe", upload.single("audio"), async (req, res) => {
  try {
    // Read the uploaded file
    const audioFilePath = req.file.path;
    const audioBuffer = fs.readFileSync(audioFilePath);

    // ✅ Fetch request to Hugging Face Whisper model
    const response = await fetch(
      "https://api-inference.huggingface.co/models/openai/whisper-large-v3",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_ACCESS_TOKEN}`,
          "Content-Type": "audio/wav",
        },
        body: audioBuffer,
      }
    );

    // Parse the result
    const result = await response.json();

    // Clean up uploaded file
    fs.unlinkSync(audioFilePath);

    // Send structured response
    res.json({
      success: true,
      model: "openai/whisper-tiny",
      text: result.text || null,
      rawResponse: result,
    });
  } catch (error) {
    console.error("Transcription Error:", error.message);
    res.status(500).json({ error: "Error processing audio" });
  }
});


app.listen(4000, () => console.log("Server running on http://localhost:4000"));
