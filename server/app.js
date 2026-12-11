import express from 'express';
import { validateRegistration } from '../src/registrationValidation.js';
import { installAuth } from './auth.js';
import { installChat } from './chat.js';

export function createApp(db) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));
  installAuth(app, db);
  installChat(app);
  app.get('/api/dashboard', async (req, res) => {
    try {
      const result = await db.query(`
        SELECT
          (SELECT COUNT(*)::int FROM registration) AS total,
          COALESCE((SELECT json_agg(row_to_json(c) ORDER BY c.count DESC, c.name)
            FROM (SELECT course AS name, COUNT(*)::int AS count FROM registration GROUP BY course) c), '[]'::json) AS courses,
          COALESCE((SELECT json_agg(row_to_json(l) ORDER BY l.count DESC, l.name)
            FROM (SELECT location AS name, COUNT(*)::int AS count FROM registration GROUP BY location) l), '[]'::json) AS locations
      `);
      return res.json(result.rows[0]);
    } catch (error) {
      console.error('Dashboard database error:', error.code || 'unknown');
      return res.status(500).json({ message: 'Unable to load dashboard data. Please try again later.' });
    }
  });
  app.post('/api/registrations', async (req, res) => {
    const { values, errors } = validateRegistration(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
    try {
      const result = await db.query('INSERT INTO registration (name, email, course, location) VALUES ($1, $2, $3, $4) RETURNING id', [values.name, values.email, values.course, values.location]);
      return res.status(201).json({ id: result.rows[0].id, message: 'Registration submitted successfully.' });
    } catch (error) {
      console.error('Registration database error:', error.code || 'unknown');
      return res.status(500).json({ message: 'Unable to save your registration. Please try again later.' });
    }
  });
  // Express identifies error handlers by their four-argument signature.
  // eslint-disable-next-line no-unused-vars
  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON request.' });
    if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request is too large.' });
    console.error('Request error:', error.code || 'unknown');
    return res.status(500).json({ message: 'An unexpected error occurred.' });
  });
  return app;
}
