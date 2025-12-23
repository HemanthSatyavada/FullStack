export default function DataTable({ data, columns, sort, onSort, pagination }) {
  const { page, totalPages, setPage } = pagination || {};

  return (
    <div className="card p-3">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            {columns.map(col => (
              <th key={col.key} onClick={() => onSort?.(col.key)}>
                {col.label}
                {sort?.key === col.key && (
                  <span> {sort.dir === "asc" ? "▲" : "▼"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length ? data.map((row, i) => (
            <tr key={i}>
              {columns.map(col => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length} className="text-center text-muted">
                No data
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="d-flex justify-content-between align-items-center">
          <button
            className="btn btn-outline-primary"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            Prev
          </button>
          <span>Page {page} / {totalPages}</span>
          <button
            className="btn btn-outline-primary"
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
