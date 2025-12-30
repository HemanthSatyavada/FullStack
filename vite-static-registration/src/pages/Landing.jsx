import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <section className="landing-hero">
        <div className="landing-overlay">
          <h1>Read Manga & Manhwa</h1>
          <p>One universe. Unlimited stories.</p>
          <button onClick={() => navigate("/login")}>Get Started</button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="landing-about">
        <h2>About MangaVerse</h2>
        <p>
          MangaVerse is a modern reading platform inspired by Crunchyroll and
          Webtoon. Read manga and manhwa seamlessly with a clean, immersive
          experience.
        </p>
      </section>
    </>
  );
}
