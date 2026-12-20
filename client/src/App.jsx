import { useEffect, useState } from "react";
import {
  createLead,
  deleteLead,
  getLeads,
  updateLead,
} from "./api/leads";
import LeadForm from "./components/LeadForm";
import LeadTable from "./components/LeadTable";
import StatusFilter from "./components/StatusFilter";
import "./App.css";

async function fetchLeads(status, query, signal) {
  const result = await getLeads({ status, q: query, signal });
  if (!Array.isArray(result)) {
    throw new Error("The server returned an unexpected lead list.");
  }
  return result;
}

function App() {
  const [leads, setLeads] = useState([]);
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pendingId, setPendingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function refreshLeads() {
    setLoading(true);
    setError("");

    try {
      setLeads(await fetchLeads(status, query));
      return true;
    } catch (requestError) {
      setError(requestError.message || "Unable to load leads.");
      return false;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const result = await fetchLeads(status, query, controller.signal);
        if (!controller.signal.aborted) {
          setLeads(result);
          setError("");
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load leads.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [status, query]);

  async function handleCreateLead(lead) {
    setSubmitting(true);
    setError("");
    setNotice("");

    try {
      await createLead(lead);
      setNotice("Lead added successfully.");
      await refreshLeads();
      return true;
    } catch (requestError) {
      setError(requestError.message || "Unable to add this lead.");
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(id, nextStatus) {
    setPendingId(id);
    setError("");
    setNotice("");

    try {
      const updatedLead = await updateLead(id, { status: nextStatus });
      setLeads((currentLeads) => currentLeads
        .map((lead) => (lead._id === id ? updatedLead : lead))
        .filter((lead) => !status || lead.status === status));
      setNotice("Lead status updated.");
    } catch (requestError) {
      setError(requestError.message || "Unable to update lead status.");
    } finally {
      setPendingId("");
    }
  }

  async function handleDeleteLead(id) {
    setPendingId(id);
    setError("");
    setNotice("");

    try {
      await deleteLead(id);
      setLeads((currentLeads) => currentLeads.filter((lead) => lead._id !== id));
      setNotice("Lead deleted.");
    } catch (requestError) {
      setError(requestError.message || "Unable to delete this lead.");
    } finally {
      setPendingId("");
    }
  }

  const hasFilters = Boolean(status || query.trim());

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Leadflow home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            <svg fill="none" viewBox="0 0 32 32">
              <path d="M7 22.5V9.5h5.5l4.8 7.1V9.5H25v13h-5.5l-4.8-7v7H7Z" fill="currentColor" />
            </svg>
          </span>
          <span>northstar<span className="brand-dot">.</span></span>
        </a>
        <span className="workspace-label"><span /> Workspace</span>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Leads &amp; quotes</h1>
          <p className="page-subtitle">Keep every client conversation moving forward.</p>
        </div>
        <div className="lead-count">
          <span>{leads.length}</span>
          <span>{leads.length === 1 ? "active lead" : "active leads"}</span>
        </div>
      </section>

      <LeadForm onCreateLead={handleCreateLead} submitting={submitting} />

      <section aria-labelledby="lead-list-heading" className="list-section">
        <div className="list-heading">
          <div>
            <p className="eyebrow">PIPELINE</p>
            <h2 id="lead-list-heading">All leads</h2>
          </div>
          <StatusFilter
            onQueryChange={(value) => {
              setQuery(value);
              setError("");
              setLoading(true);
              setNotice("");
            }}
            onStatusChange={(value) => {
              setStatus(value);
              setError("");
              setLoading(true);
              setNotice("");
            }}
            query={query}
            status={status}
          />
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
            <button
              className="text-button"
              onClick={() => {
                refreshLeads();
              }}
              type="button"
            >
              Try again
            </button>
          </div>
        )}
        {notice && !error && <p className="alert alert-success" role="status">{notice}</p>}

        {loading ? (
          <div aria-live="polite" className="state-card">
            <span className="spinner" />
            <p>Loading leads…</p>
          </div>
        ) : !error && leads.length === 0 ? (
          <div className="state-card empty-state">
            <span aria-hidden="true" className="empty-icon">↗</span>
            <h3>{hasFilters ? "No leads match your search" : "Your pipeline is clear"}</h3>
            <p>
              {hasFilters
                ? "Try changing the status or search terms."
                : "Add your first client lead above to get started."}
            </p>
          </div>
        ) : (
          <LeadTable
            leads={leads}
            onDelete={handleDeleteLead}
            onStatusChange={handleStatusChange}
            pendingId={pendingId}
          />
        )}
      </section>

      <footer className="page-footer">
        <span>Client relationship tracker</span>
        <span>Make every follow-up count.</span>
      </footer>
    </main>
  );
}

export default App;
