import 'dotenv/config';
import pg from 'pg';

export function createPool() {
  if (!process.env.DB_PASSWORD) throw new Error('DB_PASSWORD must be set in the environment or .env file.');
  return new pg.Pool({ host: process.env.DB_HOST || 'localhost', port: Number(process.env.DB_PORT || 5432), database: process.env.DB_NAME || 'LMS', user: process.env.DB_USER || 'postgres', password: process.env.DB_PASSWORD });
}
