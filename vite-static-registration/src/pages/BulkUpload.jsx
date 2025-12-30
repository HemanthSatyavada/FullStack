import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BulkUpload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));

  const upload = async () => {
    if (!file) return alert("Select Excel file");

    const fd = new FormData();
    fd.append("excel", file);
    fd.append("uploaderId", user.userId);

    const res = await fetch(
      "http://localhost:8081/api/content/bulk-upload/excel",
      {
        method: "POST",
        body: fd
      }
    );

    if (!res.ok) {
      alert("Bulk upload failed");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h2>Bulk Upload</h2>

        <input
          type="file"
          accept=".xlsx"
          onChange={e => setFile(e.target.files[0])}
        />

        <button onClick={upload}>Upload</button>
      </div>
    </div>
  );
}
