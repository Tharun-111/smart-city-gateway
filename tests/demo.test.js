import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sampleUser, clearLegacyDemoData } from '../src/utils/demoSession.js';
import { ROLES, ROLE_APIS } from '../src/utils/constants.js';

test('each known role produces only a synthetic, credential-free identity', () => {
  for (const role of ROLES) assert.deepEqual(sampleUser(role), { name: 'Sample operator', role });
  for (const role of ['Unknown', '', null, {}, '__proto__']) assert.equal(sampleUser(role), null);
});

test('City Officer and Auditor see distinct sample views', () => {
  assert.deepEqual(ROLE_APIS['City Officer'], ['Traffic API', 'Power API']);
  assert.deepEqual(ROLE_APIS.Auditor, ['Audit Logs']);
});

test('legacy demo data is cleared without reading or altering unrelated keys', () => {
  const storage = new Map([['sc_users', 'synthetic-fixture'], ['sc_token', 'old'], ['sc_user', 'old'], ['sc_logs', 'old'], ['another_app', 'keep'], ['sc_demo_logs_v2', 'keep']]);
  clearLegacyDemoData({ removeItem: key => storage.delete(key) });
  assert.deepEqual([...storage.keys()], ['another_app', 'sc_demo_logs_v2']);
});

test('disabled persistence does not prevent starting an in-memory demo', () => {
  assert.doesNotThrow(() => clearLegacyDemoData({ removeItem() { throw new Error('disabled'); } }));
  assert.equal(sampleUser('Analyst').role, 'Analyst');
});
