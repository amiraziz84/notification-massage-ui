import React, { useState } from "react";
import "./Uploads.css";
import { uploadFile } from "../services/api"; // 👈 yahan se API function import

export default function Uploads() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Select a file first!");

    try {
      setUploading(true);
      setMessage("Uploading...");

      const res = await uploadFile(file); // 👈 API call
      console.log("📤 Upload Response:", res);

      setMessage("✅ File uploaded successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      setMessage("❌ Upload failed!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="uploads">
      <h1>Image Upload</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}
