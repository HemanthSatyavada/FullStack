import { useEffect, useState } from "react";
import ContentDetailsModal from "./ContentDetailsModal";
import "../styles/ContentList.css";

const CARDS_PER_ROW = 5;
const ROWS_PER_PAGE = 3;
const PAGE_SIZE = CARDS_PER_ROW * ROWS_PER_PAGE;

export default function ContentList() {
  const [content, setContent] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8081/api/content")
      .then(res => res.json())
      .then(setContent)
      .catch(err => console.error("Failed to load content", err));
  }, []);

  useEffect(() => {
    const handler = (e) => {
      setSearch(e.detail || "");
      setPage(1);
    };
    window.addEventListener("search-change", handler);
    return () => window.removeEventListener("search-change", handler);
  }, []);

  const filtered = content.filter(item =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <>
      <div className="content-grid">
        {paginated.map(item => (
          <div
            className="content-card"
            key={item.id}
            onClick={() => setSelected(item)}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
            />

            <div className="content-info">
              <h4>{item.title}</h4>
              <span>{item.genre} • {item.type}</span>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {page > 1 && (
            <button onClick={() => setPage(p => p - 1)}>Prev</button>
          )}
          <span>Page {page} / {totalPages}</span>
          {page < totalPages && (
            <button onClick={() => setPage(p => p + 1)}>Next</button>
          )}
        </div>
      )}

      {selected && (
        <ContentDetailsModal
          content={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
