import React, { useState } from "react";

export default function AudioToText() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setFileName(selected.name);
    } else {
      alert("Please upload a file");
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("No file selected!");

    const formData = new FormData();
    formData.append("audio", file);

    try {
      setLoading(true);
      const response = await fetch("http://localhost:4000/api/transcribe", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
    //   console.log("Transcribe response:", data);
      setTranscript(data.text || "No text returned");
    } catch (err) {
      console.error("Error uploading file:", err);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="audio-file-input">
        <label htmlFor="audio-upload">Upload your audio file:</label>
        <input
          type="file"
          id="audio-upload"
          accept=".wav,audio/wav"
          onChange={handleFileChange}
        />
        {fileName && <p>Selected File: {fileName}</p>}
        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Processing..." : "Convert to Text"}
        </button>
        {transcript && (
          <div className="transcript">
            <h3>Transcription Result:</h3>
            <p>{transcript}</p>
          </div>
        )}
      </div>
    </div>
  );
}
