import { useEffect, useState } from "react";

export default function ContentList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);
  const [sort, setSort] = useState("title,asc");
  const [filters, setFilters] = useState({ genre: "", type: "" });

  useEffect(() => {
    const params = new URLSearchParams({
      page,
      size,
      sort,
      ...(filters.genre && { genre: filters.genre }),
      ...(filters.type && { type: filters.type }),
    });

    fetch(`http://localhost:8081/api/content?${params}`)
      .then(res => res.json())
      .then(data => setItems(data.content || data)) // adapt depending on backend response
      .catch(err => console.error(err));
  }, [page, size, sort, filters]);

  return (
    <div className="card">
      <h3>Uploaded Content</h3>

      <div className="filters">
        <input placeholder="Genre" value={filters.genre} onChange={e => setFilters(f => ({ ...f, genre: e.target.value }))} />
        <select value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
          <option value="">All</option>
          <option value="manga">Manga</option>
          <option value="manhwa">Manhwa</option>
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="title,asc">Title ↑</option>
          <option value="title,desc">Title ↓</option>
          <option value="createdAt,desc">Newest</option>
          <option value="createdAt,asc">Oldest</option>
        </select>
      </div>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            <b>{item.title}</b> ({item.type}) – {item.genre}
            <br />
            <a href={item.pdfUrl} target="_blank" rel="noreferrer">Read PDF</a>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>Page {page + 1}</span>
        <button onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}
