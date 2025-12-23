import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Review from "./pages/Review.jsx";
import Welcome from "./pages/Welcome.jsx";

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/review" element={<Review />} />
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </div>
  );
}
