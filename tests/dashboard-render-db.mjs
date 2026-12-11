import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { createApp } from '../server/app.js';
import { createPool } from '../server/db.js';

const pool = createPool();
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
let api;
try {
  api = await new Promise(resolve => { const instance = createApp(pool).listen(0, '127.0.0.1', () => resolve(instance)); });
  const response = await fetch(`http://127.0.0.1:${api.address().port}/api/dashboard`);
  assert.equal(response.status, 200);
  const data = await response.json();
  const { default: Dashboard } = await vite.ssrLoadModule('/src/Dashboard.jsx');
  const markup = renderToString(React.createElement(Dashboard, { initialData: data }));
  if (data.total) {
    assert.ok(markup.includes(`>${data.total}</strong>`));
    for (const group of [...data.courses, ...data.locations]) {
      // Escape the database-provided label as React does before comparing markup.
      const escaped = group.name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
      assert.ok(markup.includes(`<span>${escaped}</span><strong>${group.count}</strong>`), `Missing rendered bar for ${group.name}`);
    }
    console.log(`Rendered dashboard: total and all ${data.courses.length + data.locations.length} database-backed bar labels and counts match.`);
  } else {
    assert.ok(markup.includes('No registrations yet'));
    console.log('Rendered dashboard: empty state matches the database.');
  }
} finally {
  if (api) await new Promise(resolve => api.close(resolve));
  await vite.close();
  await pool.end();
}
