import express from 'express';
import { pool } from '../../shared/database/pool';

export const app = express();
app.use(express.json());

// Checks the server is running
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Checks the database connection works: lists the first 5 films
app.get('/films', async (_req, res) => {
  const { rows } = await pool.query('SELECT film_id, title FROM film ORDER BY film_id LIMIT 5');
  res.json(rows);
});