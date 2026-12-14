import { ROLES } from './constants.js';

export function sampleUser(role) {
  return ROLES.includes(role) ? { name: 'Sample operator', role } : null;
}

export function clearLegacyDemoData(storage) {
  for (const key of ['sc_users', 'sc_token', 'sc_user', 'sc_logs']) {
    try { storage.removeItem(key); } catch { /* Storage can be disabled. */ }
  }
}
