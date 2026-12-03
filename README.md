# Node Backend Playground

Small backend exercises with Node.js, Express, TypeScript and PostgreSQL.

# Exercises

All exercises use the Pagila database (a DVD rental business). Exercises that write data
use their own schema (`ex001`, `ex002`, ...) and never change Pagila's tables.

## Level 1 — Beginner: reading data

- [ ] **001 Films list** — `GET /films` returns films with `limit` and `offset` query params.
- [ ] **002 Film by id** — `GET /films/:id` returns one film, or a 404 with a JSON error if it doesn't exist.
- [ ] **003 Search and filter** — `GET /films?title=...&rating=PG&minLength=90` with optional filters, using parameterised queries.
- [ ] **004 Sorting** — Add `sort` and `order` params safely (only allow a fixed list of columns).
- [ ] **005 Categories and actors** — `GET /categories`, and `GET /films/:id/actors` using a join.
- [ ] **006 Customers** — `GET /customers` and `GET /customers/:id` with their address, city and country joined in.
- [ ] **007 Consistent responses** — Wrap lists as `{ data, total, page }` and add a central error-handling middleware.

## Level 2 — Intermediate: writing data and validation

- [ ] **008 Own table CRUD** — Create a `watchlist` table in schema `ex008`, with full create, read, update and delete routes and correct status codes (201, 204, 404).
- [ ] **009 Validation** — Validate request bodies with Zod and return a 400 with a list of field errors.
- [ ] **010 Duplicates** — Prevent duplicate entries with a unique constraint, and return a 409 on conflict.
- [ ] **011 Partial updates** — `PATCH` that updates only the fields sent.
- [ ] **012 Cursor pagination** — Paginate rentals with a cursor (`?after=<rental_id>`) instead of offset, and explain why it's better for large tables.
- [ ] **013 Faker seeding** — Seed 10,000 fake users into your own schema with a seed script, and make the seed repeatable.
- [ ] **014 Environment config** — Move database settings into a `.env` file, and fail on startup if a setting is missing.
- [ ] **015 Integration tests** — Test every route of exercise 008 with Vitest and supertest, with each test starting from a clean table.

## Level 3 — Intermediate: SQL and reporting

- [ ] **016 Revenue report** — `GET /reports/revenue?from=&to=` returns total payments per store, per month.
- [ ] **017 Top customers** — Top 10 customers by total spend, using `GROUP BY` and `ORDER BY`.
- [ ] **018 Most rented films** — Top films by rental count, with the category name.
- [ ] **019 Overdue rentals** — Rentals not returned within the film's `rental_duration`, with customer contact details.
- [ ] **020 Availability** — Is film X in stock at store Y? Count inventory rows that aren't currently rented out.
- [ ] **021 Window functions** — Rank customers by spend within each store, and show each customer's running total over time.
- [ ] **022 N+1 problem** — Build a "customers with their last 5 rentals" endpoint the slow way (one query per customer), then fix it with a single query, and time both.

## Level 4 — Advanced: data integrity and performance

- [ ] **023 Transactions** — `POST /rentals` creates a rental and a payment together, and rolls back both if either fails.
- [ ] **024 Concurrency** — Two requests try to rent the last copy at the same time. Prevent a double rental with `SELECT ... FOR UPDATE`, and prove it with a test that fires both at once.
- [ ] **025 Idempotency** — Accept an `Idempotency-Key` header, so a retried payment request doesn't charge twice.
- [ ] **026 Indexes** — Pick a slow query, read its `EXPLAIN ANALYZE` output, add an index, and record the before and after times in the exercise README.
- [ ] **027 Big data** — Generate a million rows with `generate_series` in your own schema, and compare query plans at 10k vs 1M rows.
- [ ] **028 Migrations** — Manage your own schema changes with a migration tool, including one that adds a column to a table that already has data.
- [ ] **029 Soft deletes and audit log** — Mark rows deleted instead of removing them, and record every change in an audit table with a trigger.
- [ ] **030 Full-text search** — Search film titles and descriptions with Postgres full-text search (`tsvector`) and rank the results.

## Level 5 — Advanced: security and real-world services

- [ ] **031 Authentication** — Register and log in staff with hashed passwords, and return a JWT.
- [ ] **032 Authorisation** — Roles: staff can create rentals, managers can see revenue reports, customers can only see their own rentals.
- [ ] **033 SQL injection** — Write a vulnerable endpoint on purpose, exploit it, then fix it with parameters.
- [ ] **034 Rate limiting** — Limit login attempts per IP, first in memory, then with Redis.
- [ ] **035 Caching** — Cache the revenue report in Redis with an expiry, and invalidate it when a new payment arrives.
- [ ] **036 Background jobs** — After a rental is created, queue a "receipt email" job, handled by a separate worker process, with retries.
- [ ] **037 File upload and export** — Upload a CSV of new customers, validate it row by row, and stream a CSV export of rentals without loading it all into memory.
- [ ] **038 Real-time** — Push a live "new rental" event to listeners with Server-Sent Events or WebSockets.
- [ ] **039 Webhooks and external APIs** — Send a webhook when a rental is overdue, and call an external API with timeouts and retries.
- [ ] **040 Production readiness** — Structured logging, a `/health` check that tests the database, graceful shutdown, and OpenAPI docs for the API.

## Level 6 — Architecture patterns

Each exercise builds a small feature in Pagila and practises how the code is organised.
Extra folders (`routes/`, `services/`, ...) sit beside `app.ts` inside the exercise folder.

- [ ] **041 Layered rentals** — Build rentals as routes, services and repositories, with all SQL only in the repository.
- [ ] **042 MVC films** — Build the film endpoints as MVC (models, controllers, routes), then write down what the "view" is in a JSON API.
- [ ] **043 Same feature, three structures** — Build "customer rental history" as (a) one file, (b) layered, (c) grouped by domain. Compare how easy each is to change and test.
- [ ] **044 Dependency injection** — Make `createApp()` take a repository as an argument, and test the routes with a fake repository and no database.
- [ ] **045 Service unit tests** — Test a late-fee calculation in a service with plain unit tests: no HTTP and no database.
- [ ] **046 Domain-based structure** — Reorganise one earlier exercise into `rentals/`, `customers/` and `payments/` modules, each with its own routes, service and repository.
- [ ] **047 Hexagonal architecture** — Put the rental rules in a domain layer that imports neither Express nor `pg`, and plug both in as adapters.
- [ ] **048 CQRS** — Split rental creation (a command) from the revenue report (a query), and give each its own model.
- [ ] **049 Events** — When a rental is created, emit an event handled by separate listeners (receipt, audit log, cache clear).

### Example folder structure (041)

```text
exercises/041-layered-rentals/
├─ routes/
├─ services/
├─ repositories/
├─ app.ts
├─ server.ts
├─ app.test.ts
└─ README.md
```