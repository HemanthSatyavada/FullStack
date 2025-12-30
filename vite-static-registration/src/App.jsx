import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BulkUpload from "./pages/BulkUpload";
import UploadContent from "./pages/UploadContent";
import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./pages/Home";
import Review from "./pages/Review";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/review" element={<Review />} />
        <Route path="/home" element={<Home />} />
        <Route path="/upload" element={<UploadContent />} />
        <Route path="/bulk-upload" element={<BulkUpload />} />
      </Routes>
    </>
  );
}
