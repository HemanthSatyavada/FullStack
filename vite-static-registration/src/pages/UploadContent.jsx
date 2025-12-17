import { useState } from "react";

export default function UploadContent({ uploaderUserId, onSuccess }) {
  const [meta, setMeta] = useState({
    title: "",
    genre: "",
    type: "manga",
    uploaderUserId,
  });
  const [file, setFile] = useState(null);

  const handleChange = (field, value) => {
    setMeta({ ...meta, [field]: value });
  };

  const submitUpload = async () => {
    if (!file) return alert("Please select a PDF file");

    const fd = new FormData();
    fd.append("meta", new Blob([JSON.stringify(meta)], { type: "application/json" }));
    fd.append("file", file);

    try {
      const res = await fetch("http://localhost:8081/api/content/upload", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      console.log("Uploaded:", data);
      alert("Upload successful!");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="card">
      <h3>Upload Manga/Manhwa PDF</h3>
      <input placeholder="Title" value={meta.title} onChange={e => handleChange("title", e.target.value)} />
      <input placeholder="Genre" value={meta.genre} onChange={e => handleChange("genre", e.target.value)} />
      <select value={meta.type} onChange={e => handleChange("type", e.target.value)}>
        <option value="manga">Manga</option>
        <option value="manhwa">Manhwa</option>
      </select>
      <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
      <button onClick={submitUpload}>Upload</button>
    </div>
  );
}
