# SQL migrations

Add schema changes as SQL files named `001_description.sql`, `002_description.sql`, and so on. Run `npm run migrate` from `backend/` with `DATABASE_URL` set. The runner applies files in filename order, records their names and SHA-256 checksums in `schema_migrations`, and wraps each file in a transaction. Do not include `BEGIN` or `COMMIT` in migration files. PostgreSQL statements that cannot run inside a transaction require a different migration approach.

Once a migration has been applied, do not edit or remove it: create another migration to change the schema. The runner rejects changed or missing applied files and new files that sort before an already applied migration. Migration files should be committed to Git, but credentials should stay in an untracked `.env` file. No application tables have been assumed yet; add the first SQL migration when the data model is agreed.
