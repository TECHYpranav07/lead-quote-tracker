const statuses = ["New", "Contacted", "Quoted", "Won", "Lost"];

function StatusFilter({ status, onStatusChange, query, onQueryChange }) {
  return (
    <div className="lead-filters">
      <label className="filter-control">
        <span className="sr-only">Filter by status</span>
        <select onChange={(event) => onStatusChange(event.target.value)} value={status}>
          <option value="">All statuses</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="search-control">
        <span aria-hidden="true" className="search-icon">⌕</span>
        <span className="sr-only">Search leads</span>
        <input
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search leads…"
          type="search"
          value={query}
        />
      </label>
    </div>
  );
}

export default StatusFilter;
