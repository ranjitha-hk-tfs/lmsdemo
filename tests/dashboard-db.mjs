import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { createPool } from '../server/db.js';

const pool = createPool();
let client;
let server;
try {
  client = await pool.connect();
  await client.query('BEGIN ISOLATION LEVEL REPEATABLE READ');
  server = await new Promise(resolve => { const instance = createApp(client).listen(0, '127.0.0.1', () => resolve(instance)); });
  const url = `http://127.0.0.1:${server.address().port}/api/dashboard`;
  const get = async () => { const response = await fetch(url); assert.equal(response.status, 200); return response.json(); };
  const actual = await get();
  const total = await client.query('SELECT COUNT(*)::int AS count FROM registration');
  const courses = await client.query('SELECT course AS name, COUNT(*)::int AS count FROM registration GROUP BY course ORDER BY count DESC, name');
  const locations = await client.query('SELECT location AS name, COUNT(*)::int AS count FROM registration GROUP BY location ORDER BY count DESC, name');
  assert.equal(actual.total, total.rows[0].count);
  assert.deepEqual(actual.courses, courses.rows);
  assert.deepEqual(actual.locations, locations.rows);
  console.log(`Actual data: total ${actual.total}; course and location counts match PostgreSQL.`);

  await client.query('CREATE TEMP TABLE registration (course text NOT NULL, location text NOT NULL) ON COMMIT DROP');
  assert.deepEqual(await get(), { total: 0, courses: [], locations: [] });
  await client.query('INSERT INTO registration (course, location) VALUES ($1, $2), ($3, $4), ($5, $6), ($7, $8)', ['A', 'X', 'A', 'Y', 'B', 'X', 'B', 'Y']);
  assert.deepEqual(await get(), { total: 4, courses: [{ name: 'A', count: 2 }, { name: 'B', count: 2 }], locations: [{ name: 'X', count: 2 }, { name: 'Y', count: 2 }] });
  console.log('Empty and tied aggregates match expected counts; isolated test data rolled back.');
} finally {
  if (server) await new Promise(resolve => server.close(resolve));
  if (client) { await client.query('ROLLBACK'); client.release(); }
  await pool.end();
}
