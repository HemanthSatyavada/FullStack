import ContentList from "../components/ContentList";

export default function Home() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ color: "#fff", textAlign: "center" }}>
        Welcome to MangaVerse 📚
      </h1>
      <p style={{ color: "#ccc", textAlign: "center" }}>
        Search and explore manga & manhwa
      </p>

      <ContentList />
    </div>
  );
}
