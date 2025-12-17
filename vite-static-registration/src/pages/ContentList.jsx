import { useEffect, useState } from "react";
import DataTable from "../components/DataTable.jsx";

export default function ContentList() {
  const [allItems, setAllItems] = useState([]);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ genre: "", type: "" });
  const [sort, setSort] = useState({ key: "title", dir: "asc" });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetch("http://localhost:8081/api/content")
      .then(res => res.json())
      .then(data => setAllItems(data || []))
      .catch(err => {
        console.error("Failed to fetch content:", err);
        setAllItems([]);
      });
  }, []);

  const filtered = allItems.filter(item => {
    const matchGenre = filters.genre ? item.genre?.toLowerCase().includes(filters.genre.toLowerCase()) : true;
    const matchType = filters.type ? item.type === filters.type : true;
    const matchQuery = query ? item.title?.toLowerCase().includes(query.toLowerCase()) : true;
    return matchGenre && matchType && matchQuery;
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sort.key], bv = b[sort.key];
    if (av < bv) return sort.dir === "asc" ? -1 : 1;
    if (av > bv) return sort.dir === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageData = sorted.slice((page - 1) * pageSize, page * pageSize);

  const columns = [
    { key: "title", label: "Title" },
    { key: "type", label: "Type" },
    { key: "genre", label: "Genre" },
    {
      key: "pdfUrl",
      label: "Read",
      render: url => url ? <a href={url} target="_blank" rel="noreferrer">Read PDF</a> : "—"
    }
  ];

  const handleSort = (key) => {
    setPage(1);
    setSort(prev =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  return (
    <div className="card">
      <h3>Uploaded Content</h3>

      <div className="filters row">
        <input
          placeholder="Search..."
          value={query}
          onChange={e => { setQuery(e.target.value); setPage(1); }}
        />
        <input
          placeholder="Genre"
          value={filters.genre}
          onChange={e => setFilters(f => ({ ...f, genre: e.target.value }))}
        />
        <select value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
          <option value="">All</option>
          <option value="manga">Manga</option>
          <option value="manhwa">Manhwa</option>
        </select>
      </div>

      <DataTable
        data={pageData}
        columns={columns}
        sort={sort}
        onSort={handleSort}
        pagination={{
          page,
          totalPages,
          setPage
        }}
      />
    </div>
  );
}
