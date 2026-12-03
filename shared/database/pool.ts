import pg from 'pg';

// Connects to the "pagila" database on localhost as your Mac user.
export const pool = new pg.Pool({ database: 'pagila' });