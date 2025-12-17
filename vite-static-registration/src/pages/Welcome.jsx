import { useEffect, useState } from "react";
import ContentList from "./ContentList.jsx";
import UploadContent from "./UploadContent.jsx";

export default function Welcome() {
  const [user, setUser] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const handleUploadSuccess = () => {
    setShowUpload(false);
    setRefreshKey(k => k + 1); // force ContentList reload
  };

  return (
    <div className="card">
      <div className="header" style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>Welcome</h3>
        {user && (
          <button className="btn primary" onClick={() => setShowUpload(s => !s)}>
            {showUpload ? "Close Upload" : "Upload"}
          </button>
        )}
      </div>

      {user ? (
        <>
          <p>
            Welcome, <span className="badge">{user.firstName} {user.lastName}</span>!
          </p>

          {showUpload && (
            <UploadContent uploaderUserId={user.userId} onSuccess={handleUploadSuccess} />
          )}

          <ContentList key={refreshKey} />
        </>
      ) : (
        <p className="help">No user found. Please register first.</p>
      )}
    </div>
  );
}
