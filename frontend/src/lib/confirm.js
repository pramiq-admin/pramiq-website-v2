const API = process.env.REACT_APP_BACKEND_URL;

// Best-effort: the request is already saved, so a failed email never blocks the success screen.
export async function sendConfirmation(payload) {
  if (!API) return;
  try {
    await fetch(`${API}/api/confirmation`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  } catch {
    /* ignore */
  }
}
