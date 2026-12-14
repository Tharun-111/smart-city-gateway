// ─── LocalStorage Utility ────────────────────────────────────────────────────
export const LS = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* Demo works without persistence. */ } },
};

// ─── Add Audit Log Entry ──────────────────────────────────────────────────────
export const addLog = (user, api, result) => {
  const saved = LS.get('sc_demo_logs_v2');
  const logs = Array.isArray(saved) ? saved : [];
  logs.unshift({
    user: user.name,
    role: user.role,
    api,
    timestamp: new Date().toLocaleString(),
    result,
  });
  LS.set('sc_demo_logs_v2', logs.slice(0, 200));
};
