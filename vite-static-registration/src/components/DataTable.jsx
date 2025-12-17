export default function DataTable({ data, columns, sort, onSort, pagination }) {
  const { page, totalPages, setPage } = pagination || {};
  const showPagination = pagination && totalPages > 1;

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => onSort?.(col.key)}
                style={{ cursor: "pointer" }}
              >
                {col.label}
                {sort?.key === col.key && (
                  <span> {sort.dir === "asc" ? "▲" : "▼"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? data.map((row, idx) => (
            <tr key={idx}>
              {columns.map(col => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          )) : (
            <tr><td colSpan={columns.length} className="help">No data</td></tr>
          )}
        </tbody>
      </table>

      {showPagination && (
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
      )}
    </div>
  );
}
