import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserId } from "../utils/auth";
import "../styles/UploadContent.css";

export default function UploadContent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [type, setType] = useState("Manga");
  const [pdf, setPdf] = useState(null);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("genre", genre);
    formData.append("type", type);
    formData.append("uploaderId", getUserId());
    formData.append("pdf", pdf);
    formData.append("image", image);

    try {
      const res = await fetch(
        "http://localhost:8081/api/content/upload",
        {
          method: "POST",
          body: formData
        }
      );

      if (!res.ok) throw new Error();
      navigate("/home");
    } catch {
      setError("Upload failed");
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h2 className="upload-title">Upload New Content</h2>

        <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
        <input placeholder="Genre" onChange={e => setGenre(e.target.value)} />

        <select onChange={e => setType(e.target.value)}>
          <option>Manga</option>
          <option>Manhwa</option>
        </select>

        <input type="file" accept=".pdf" onChange={e => setPdf(e.target.files[0])} />
        <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />

        {error && <p className="upload-error">{error}</p>}

        <button onClick={handleUpload}>Upload</button>
      </div>
    </div>
  );
}
