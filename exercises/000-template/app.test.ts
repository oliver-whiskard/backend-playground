import request from 'supertest';
import { afterAll, expect, it } from 'vitest';
import { app } from './app';
import { pool } from '../../shared/database/pool';

// Close the database connection when the tests are done
afterAll(async () => {
  await pool.end();
});

it('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

it('GET /films returns 5 films from Pagila', async () => {
  const res = await request(app).get('/films');
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(5);
});