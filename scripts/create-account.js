import { createPool } from '../server/db.js';
import { hashPassword } from '../server/auth.js';

const [email, userType] = process.argv.slice(2);
const password = process.env.LMS_ACCOUNT_PASSWORD;
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !['Student', 'Faculty', 'Admin'].includes(userType) || !password || password.length < 12 || password.length > 255) {
  console.error('Usage: set LMS_ACCOUNT_PASSWORD (12–255 characters), then run npm run account:create -- email Student|Faculty|Admin');
  process.exit(1);
}
const pool = createPool();
try {
  const hash = await hashPassword(password);
  await pool.query('INSERT INTO lms_account (email, password_hash, user_type) VALUES ($1, $2, $3)', [email.trim(), hash, userType]);
  console.log('Account created.');
} catch (error) {
  console.error('Account creation failed:', error.code || 'unknown');
  process.exitCode = 1;
} finally { await pool.end(); }
