import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register.jsx';
import Review from './pages/Review.jsx';
import Welcome from './pages/Welcome.jsx';
import UploadContent from './api/content/upload/UploadContent.jsx';
import ContentList from './api/content/ContentList.jsx';

export default function App() {
  const hasUser = !!sessionStorage.getItem('user');

  return (
    <div className="container">
      <header className="inline" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <h2>Manga/Manhwa Reader</h2>
        </Link>
        {hasUser && (
          <nav className="inline" style={{ gap: 16 }}>
            <Link to="/welcome">Welcome</Link>
          </nav>
        )}
      </header>

      <Routes>
        {/* Start on Register page */}
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Navigate to="/" />} />
        <Route path="/review" element={<Review />} />
        <Route path="/welcome" element={<Welcome />} />
         {/* <Route path="/upload" element={<UploadContent uploaderUserId={sessionStorage.getItem("userId")} />} />
        <Route path="/content" element={<ContentList />} /> */}
      </Routes>
    </div>
  );
}
