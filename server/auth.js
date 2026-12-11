import { randomBytes, scrypt as scryptCallback, createHash, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(scryptCallback);
const digest = token => createHash('sha256').update(token).digest();
const cookieName = 'lms_session';
const hours = 8;

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = await scrypt(password, salt, 64);
  return `scrypt:${salt}:${hash.toString('hex')}`;
}
async function verify(password, encoded) {
  const [algorithm, salt, hex] = (encoded || '').split(':');
  if (algorithm !== 'scrypt' || !/^[a-f0-9]{32}$/.test(salt || '') || !/^[a-f0-9]{128}$/.test(hex || '')) return false;
  const actual = await scrypt(password, salt, 64);
  return timingSafeEqual(actual, Buffer.from(hex, 'hex'));
}
const dummy = `scrypt:${'0'.repeat(32)}:${'0'.repeat(128)}`;
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/' };
function tokenFrom(req) {
  const match = (req.headers.cookie || '').match(/(?:^|;\s*)lms_session=([a-f0-9]{64})(?:;|$)/);
  return match?.[1];
}
export function installAuth(app, db) {
  const attempts = new Map();
  app.post('/api/auth/login', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const now = Date.now();
    for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
    const key = req.ip;
    const entry = attempts.get(key) || { count: 0, until: now + 15 * 60 * 1000 };
    if (entry.count >= 10) return res.status(429).json({ message: 'Too many attempts. Please try again later.' });
    entry.count++; attempts.set(key, entry);
    const { email, password, userType } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 255 || password.length > 255 || !['Student', 'Faculty', 'Admin'].includes(userType)) return res.status(400).json({ message: 'Invalid email, password, or user type.' });
    try {
      const found = await db.query('SELECT id, email, password_hash, user_type, active FROM lms_account WHERE lower(trim(email)) = lower(trim($1))', [email]);
      const account = found.rows[0];
      const valid = await verify(password, account?.password_hash || dummy);
      if (!valid || !account?.active || account.user_type !== userType) return res.status(401).json({ message: 'Invalid email, password, or user type.' });
      const token = randomBytes(32).toString('hex');
      await db.query("INSERT INTO lms_session (token_digest, account_id, expires_at) VALUES ($1, $2, CURRENT_TIMESTAMP + interval '8 hours')", [digest(token), account.id]);
      attempts.delete(key);
      res.cookie(cookieName, token, { ...cookieOptions, maxAge: hours * 3600000 });
      return res.json({ userType: account.user_type });
    } catch (error) { console.error('Authentication error:', error.code || 'unknown'); return res.status(503).json({ message: 'Sign-in is temporarily unavailable.' }); }
  });
  app.get('/api/auth/session', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const token = tokenFrom(req);
    if (!token) return res.status(401).json({ message: 'Please sign in.' });
    try {
      const result = await db.query('SELECT a.user_type FROM lms_session s JOIN lms_account a ON a.id = s.account_id WHERE s.token_digest = $1 AND s.expires_at > CURRENT_TIMESTAMP AND a.active = TRUE', [digest(token)]);
      if (!result.rows[0]) return res.status(401).json({ message: 'Please sign in.' });
      return res.json({ userType: result.rows[0].user_type });
    } catch { return res.status(503).json({ message: 'Session is temporarily unavailable.' }); }
  });
  app.post('/api/auth/logout', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const token = tokenFrom(req);
    try { if (token) await db.query('DELETE FROM lms_session WHERE token_digest = $1', [digest(token)]); }
    catch { return res.status(503).json({ message: 'Unable to sign out. Please try again.' }); }
    res.clearCookie(cookieName, cookieOptions);
    return res.status(204).end();
  });
}
