// ─── LocalStorage Utility ────────────────────────────────────────────────────
export const LS = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  del: (k) => localStorage.removeItem(k),
};

// ─── Generate Fake JWT ────────────────────────────────────────────────────────
export const fakeJWT = (user) =>
  btoa(JSON.stringify({ sub: user.email, role: user.role, name: user.name, iat: Date.now() }));

// ─── Add Audit Log Entry ──────────────────────────────────────────────────────
export const addLog = (user, api, result) => {
  const logs = LS.get('sc_logs') || [];
  logs.unshift({
    user: user.name,
    role: user.role,
    api,
    timestamp: new Date().toLocaleString(),
    result,
  });
  LS.set('sc_logs', logs.slice(0, 200));
};
