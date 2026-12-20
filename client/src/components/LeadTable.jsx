const statuses = ["New", "Contacted", "Quoted", "Won", "Lost"];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatAmount(amount) {
  return amount === undefined || amount === null ? "—" : currency.format(amount);
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function LeadTable({ leads, pendingId, onStatusChange, onDelete }) {
  if (!leads.length) {
    return null;
  }

  return (
    <div className="table-scroll">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Client</th>
            <th>Contact</th>
            <th>Service</th>
            <th>Quote</th>
            <th>Status</th>
            <th>Added</th>
            <th><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td>
                <div className="client-name">{lead.name}</div>
                {lead.notes && <div className="client-note">{lead.notes}</div>}
              </td>
              <td>{lead.contact}</td>
              <td>{lead.serviceType}</td>
              <td className="quote-cell">{formatAmount(lead.quoteAmount)}</td>
              <td>
                <label className={`status-select status-${lead.status.toLowerCase()}`}>
                  <span className="sr-only">Status for {lead.name}</span>
                  <select
                    disabled={pendingId === lead._id}
                    onChange={(event) => onStatusChange(lead._id, event.target.value)}
                    value={lead.status}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </td>
              <td className="date-cell">{formatDate(lead.createdAt)}</td>
              <td>
                <button
                  aria-label={`Delete ${lead.name}`}
                  className="icon-button delete-button"
                  disabled={pendingId === lead._id}
                  onClick={() => onDelete(lead._id)}
                  title="Delete lead"
                  type="button"
                >
                  <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                    <path d="M4.5 6h11m-9.5 0 .6 10h6.8l.6-10M8 6V4.5h4V6m-3 3v4m2-4v4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadTable;
