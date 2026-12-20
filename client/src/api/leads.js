const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/leads")
  .replace(/\/+$/, "");

async function request(path = "", options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const payload = response.headers.get("content-type")?.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new Error(payload?.error || `Request failed with status ${response.status}.`);
  }

  return payload;
}

export async function getLeads({ status = "", q = "", signal } = {}) {
  const searchParams = new URLSearchParams();
  if (status) searchParams.set("status", status);
  if (q.trim()) searchParams.set("q", q.trim());

  const query = searchParams.size ? `?${searchParams.toString()}` : "";
  return request(query, { signal });
}

export function createLead(lead) {
  return request("", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
}

export function updateLead(id, changes) {
  return request(`/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
}

export function deleteLead(id) {
  return request(`/${encodeURIComponent(id)}`, { method: "DELETE" });
}
