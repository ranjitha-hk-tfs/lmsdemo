import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { createPool } from '../server/db.js';

const pool = createPool();
let client;
let server;
try {
  client = await pool.connect();
  await client.query('BEGIN');
  server = await new Promise(resolve => { const instance = createApp(client).listen(0, '127.0.0.1', () => resolve(instance)); });
  const url = `http://127.0.0.1:${server.address().port}/api/registrations`;
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const invalid = await post({ name: '', email: 'invalid', course: '', location: '' });
  assert.equal(invalid.status, 400);
  const valid = await post({ name: 'Registration test', email: 'registration-test@example.invalid', course: 'MEAN Stack', location: 'Test location' });
  assert.equal(valid.status, 201);
  const { id } = await valid.json();
  const result = await client.query('SELECT name, email, course, location FROM registration WHERE id = $1', [id]);
  assert.equal(result.rowCount, 1);
  assert.equal(result.rows[0].email, 'registration-test@example.invalid');
  console.log('Invalid registration rejected and valid registration saved and verified; test transaction rolled back.');
} finally {
  if (server) await new Promise(resolve => server.close(resolve));
  if (client) { await client.query('ROLLBACK'); client.release(); }
  await pool.end();
}
