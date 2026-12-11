import { readFile } from 'node:fs/promises';
import { createPool } from './db.js';

const pool = createPool();
try {
  for (const file of ['001_registration.sql', '002_accounts.sql']) {
    const sql = await readFile(new URL(`../migrations/${file}`, import.meta.url), 'utf8');
    await pool.query(sql);
    console.log(`Migration ${file} completed.`);
  }
} catch (error) {
  console.error('Migration failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
