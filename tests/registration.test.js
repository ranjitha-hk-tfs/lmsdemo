import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';

test('registration API validates input and uses parameterized inserts', async t => {
  const calls = [];
  const app = createApp({ query: async (sql, params) => { calls.push({ sql, params }); return { rows: [{ id: '7' }] }; } });
  const server = await new Promise(resolve => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = `http://127.0.0.1:${server.address().port}/api/registrations`;
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const invalid = await post({ name: ' ', email: 'not-an-email', course: '', location: '' });
  assert.equal(invalid.status, 400);
  const failure = await invalid.json();
  assert.deepEqual(Object.keys(failure.errors).sort(), ['course', 'email', 'location', 'name']);
  assert.equal(calls.length, 0);
  const valid = await post({ name: ' Learner ', email: 'learner@example.com', course: 'MEAN Stack', location: 'Pune' });
  assert.equal(valid.status, 201);
  assert.equal((await valid.json()).id, '7');
  assert.match(calls[0].sql, /VALUES \(\$1, \$2, \$3, \$4\)/);
  assert.deepEqual(calls[0].params, ['Learner', 'learner@example.com', 'MEAN Stack', 'Pune']);
});

test('dashboard API returns a safe error if the database fails', async t => {
  const app = createApp({ query: async () => { throw Object.assign(new Error('private database details'), { code: 'TEST_FAILURE' }); } });
  const server = await new Promise(resolve => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  t.after(() => new Promise(resolve => server.close(resolve)));
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/dashboard`);
  assert.equal(response.status, 500);
  const body = await response.json();
  assert.equal(body.message, 'Unable to load dashboard data. Please try again later.');
  assert.ok(!JSON.stringify(body).includes('private database details'));
});
