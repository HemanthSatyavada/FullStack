import { useEffect, useState } from "react";
import ContentList from "./ContentList.jsx";
import UploadContent from "./UploadContent.jsx";
import Button from "../components/Button.jsx";

export default function Welcome() {
  const [user, setUser] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const handleUploadSuccess = () => {
    setShowUpload(false);              // close upload panel
    setRefreshKey(k => k + 1);         // 🔥 force UI refresh
  };

  return (
    <div className="container mt-4">
      <div className="card p-4">
        <div className="d-flex justify-content-between mb-3">
          <h3>📚 Manga / Manhwa Library</h3>
          <Button onClick={() => setShowUpload(s => !s)}>
            {showUpload ? "Close Upload" : "Upload"}
          </Button>
        </div>

        {showUpload && (
          <UploadContent
            uploaderUserId={user?.userId}
            onSuccess={handleUploadSuccess}
          />
        )}

        {/* 🔥 key forces re-mount → UI refresh */}
        <ContentList key={refreshKey} />
      </div>
    </div>
  );
}
