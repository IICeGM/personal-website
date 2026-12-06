# Backend

A minimal Express and TypeScript service. The initial `GET /health` route checks that the server responds; it does **not** check the database. The application data model and API routes will be added when their requirements are agreed.

## Run locally

Use Node.js 22 (the version in the root `.nvmrc`) and npm:

```sh
cd backend
npm ci
cp .env.example .env
npm run dev
```

Open `http://localhost:3001/health`, or run `curl http://localhost:3001/health`. Set `PORT` in `.env` if needed. `npm run typecheck` checks TypeScript, `npm run build` compiles to `dist/`, and `npm start` starts the compiled service after a build.

## PostgreSQL and migrations

A running PostgreSQL instance is required to run migrations; the service can start without one. Set `DATABASE_URL` in `.env` to a connection string for your local database. The example uses development-only credentials and assumes a database named `portfolio` already exists. Create a suitable local database and user yourself; Docker Compose setup is planned for a later stage. Never commit `.env` or real credentials.

```sh
npm run migrate
```

The runner uses `pg`, creates a `schema_migrations` bookkeeping table, and applies SQL files in order. There are no application-table migrations until the data model is agreed. See [migrations/README.md](migrations/README.md) for naming, ordering, and transaction rules. The example connection is for local development; hosted PostgreSQL connection and TLS settings depend on the eventual provider and must be configured when hosting is chosen.
