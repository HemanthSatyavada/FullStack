import { useMemo, useState } from 'react';

export default function DataTable({ data, columns }) {
  const [sort, setSort] = useState({ key: '', dir: 'asc' });
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.toLowerCase();
    return data.filter(row => Object.values(row).some(v => String(v).toLowerCase().includes(q)));
  }, [data, query]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    const s = [...filtered].sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key];
      if (av < bv) return sort.dir === 'asc' ? -1 : 1;
      if (av > bv) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return s;
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page]);

  function toggleSort(key) {
    setPage(1);
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  }

  return (
    <div className="card">
      <div className="inline" style={{ justifyContent: 'space-between' }}>
        <h3>Data table</h3>
        <input
          className="input"
          placeholder="Filter..."
          value={query}
          onChange={e => { setQuery(e.target.value); setPage(1); }}
        />
      </div>
      <table className="table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} onClick={() => toggleSort(col.key)}>
                {col.label} {sort.key === col.key ? (sort.dir === 'asc' ? '▲' : '▼') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageData.map((row, idx) => (
            <tr key={idx}>
              {columns.map(col => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
          {pageData.length === 0 && (
            <tr><td colSpan={columns.length} className="help">No data</td></tr>
          )}
        </tbody>
      </table>
      <div className="pagination">
        {page > 1 && (
            <button className="btn secondary" onClick={() => setPage(p => Math.max(1, p - 1))}>
              Prev
            </button>
              )}
  <span className="badge">Page {page} / {totalPages}</span>
  {page < totalPages && (
    <button className="btn secondary" onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
      Next
    </button>
  )}
</div>

    </div>
  );
}
