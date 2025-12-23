import { useState } from "react";
import Button from "../components/Button.jsx";

export default function UploadContent({ uploaderUserId, onSuccess }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [type, setType] = useState("manga");
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleUpload(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please select a PDF file");
      return;
    }

    try {
      const token = sessionStorage.getItem("token");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);
      formData.append("genre", genre);
      formData.append("type", type);
      formData.append("uploaderUserId", uploaderUserId);

      const res = await fetch("http://localhost:8081/api/content/upload", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData
      });

      if (!res.ok) throw new Error();

      // ✅ UI SUCCESS FEEDBACK
      setSuccess("✅ Content uploaded successfully");

      // ✅ Clear form (UI only)
      setTitle("");
      setGenre("");
      setType("manga");
      setFile(null);

      // ✅ Tell parent to refresh list
      onSuccess?.();

    } catch {
      setError("Upload failed. Try again.");
    }
  }

  return (
    <div className="card p-3 mb-3">
      <h5>Upload Content</h5>

      <form onSubmit={handleUpload}>
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Genre"
          value={genre}
          onChange={e => setGenre(e.target.value)}
        />

        <select
          className="form-select mb-2"
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="manga">Manga</option>
          <option value="manhwa">Manhwa</option>
        </select>

        <input
          className="form-control mb-2"
          type="file"
          accept="application/pdf"
          onChange={e => setFile(e.target.files[0])}
        />

        <Button variant="success" type="submit">
          Upload
        </Button>
      </form>

      {/* ✅ UI MESSAGES */}
      {success && <div className="alert alert-success mt-3">{success}</div>}
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </div>
  );
}
