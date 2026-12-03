import { faker } from '@faker-js/faker';
import { pool } from '../../shared/database/pool';

await pool.query('CREATE SCHEMA IF NOT EXISTS ex000');
await pool.query(`CREATE TABLE IF NOT EXISTS ex000.fake_customers (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       text NOT NULL,
  email      text NOT NULL,
  created_at timestamptz NOT NULL
)`);

for (let i = 0; i < 100; i++) {
  await pool.query(
    'INSERT INTO ex000.fake_customers (name, email, created_at) VALUES ($1, $2, $3)',
    [faker.person.fullName(), faker.internet.email(), faker.date.past({ years: 2 })],
  );
}

const { rows } = await pool.query('SELECT count(*) FROM ex000.fake_customers');
console.log('Rows:', rows[0].count);
await pool.end();