import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  const isHome =
    location.pathname === "/home" ||
    location.pathname === "/upload" ||
    location.pathname === "/bulk-upload";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo">📚 MangaVerse</span>
      </div>

      {isAuthPage && (
        <div className="navbar-right">
          <Link to="/login" className="nav-btn">Sign In</Link>
          <Link to="/register" className="nav-btn">Sign Up</Link>
        </div>
      )}

      {isHome && (
        <div className="navbar-center">
          <input
            className="search-input"
            placeholder="Search manga or manhwa..."
            onChange={(e) => {
              window.dispatchEvent(
                new CustomEvent("search-change", { detail: e.target.value })
              );
            }}
          />
        </div>
      )}

      {isHome && (
        <div className="navbar-right">
          <button className="upload-btn" onClick={() => navigate("/upload")}>
            Upload
          </button>
          <button
            className="upload-btn secondary"
            onClick={() => navigate("/bulk-upload")}
          >
            Bulk Upload
          </button>
        </div>
      )}
    </nav>
  );
}
