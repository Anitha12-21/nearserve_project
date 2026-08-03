// Simple localStorage-based session helpers (matches the requirement to keep
// authentication simple, without changing the backend's session-free REST API).

const KEYS = {
  customer: "nearserve_customer",
  provider: "nearserve_provider",
  admin: "nearserve_admin",
};

export function saveSession(role, data) {
  localStorage.setItem(KEYS[role], JSON.stringify(data));
}

export function getSession(role) {
  const raw = localStorage.getItem(KEYS[role]);
  return raw ? JSON.parse(raw) : null;
}

export function clearSession(role) {
  localStorage.removeItem(KEYS[role]);
}

export function clearAllSessions() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}
