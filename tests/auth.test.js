import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { hashPassword } from '../server/auth.js';

test('login verifies credentials and role, and sign-out invalidates the session', async () => {
  const passwordHash = await hashPassword('example-password-123');
  let session;
  const db = { async query(sql, args) {
    if (sql.startsWith('SELECT id, email')) return { rows: args[0] === 'learner@example.com' ? [{ id: 1, email: args[0], password_hash: passwordHash, user_type: 'Student', active: true }] : [] };
    if (sql.startsWith('INSERT INTO lms_session')) { session = args[0].toString('hex'); return { rows: [] }; }
    if (sql.startsWith('SELECT a.user_type')) return { rows: session === args[0].toString('hex') ? [{ user_type: 'Student' }] : [] };
    if (sql.startsWith('DELETE FROM lms_session')) { session = undefined; return { rows: [] }; }
    throw new Error('Unexpected query');
  } };
  const server = createApp(db).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const url = `http://127.0.0.1:${server.address().port}`;
  const login = (password, userType) => fetch(`${url}/api/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'learner@example.com', password, userType }) });
  try {
    assert.equal((await login('wrong-password', 'Student')).status, 401);
    assert.equal((await login('example-password-123', 'Admin')).status, 401);
    const success = await login('example-password-123', 'Student');
    assert.equal(success.status, 200);
    const cookie = success.headers.get('set-cookie').split(';')[0];
    assert.equal((await fetch(`${url}/api/auth/session`, { headers: { cookie } })).status, 200);
    assert.equal((await fetch(`${url}/api/auth/logout`, { method: 'POST', headers: { cookie } })).status, 204);
    assert.equal((await fetch(`${url}/api/auth/session`, { headers: { cookie } })).status, 401);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
