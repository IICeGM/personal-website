import 'dotenv/config';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is required to run migrations.');
}

const migrationsDirectory = new URL('../migrations/', import.meta.url);
const client = new pg.Client({ connectionString });

try {
  await client.connect();
  // Serialize migration runs so two processes cannot apply the same file at once.
  await client.query("SELECT pg_advisory_lock(hashtext('portfolio_migrations'))");
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY,
      checksum text NOT NULL,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const files = (await readdir(migrationsDirectory))
    .filter((name) => name.endsWith('.sql'))
    .sort();
  if (files.some((name) => !/^\d{3,}_[a-z0-9_]+\.sql$/.test(name))) {
    throw new Error('Migration names must follow 001_description.sql.');
  }
  const applied = await client.query<{ name: string; checksum: string }>(
    'SELECT name, checksum FROM schema_migrations',
  );
  const appliedByName = new Map(applied.rows.map((row) => [row.name, row.checksum]));
  for (const name of appliedByName.keys()) {
    if (!files.includes(name)) throw new Error(`Applied migration is missing: ${name}`);
  }

  const migrations = await Promise.all(files.map(async (name) => {
    const sql = await readFile(new URL(name, migrationsDirectory), 'utf8');
    const checksum = createHash('sha256').update(sql).digest('hex');
    const previousChecksum = appliedByName.get(name);
    if (previousChecksum && previousChecksum !== checksum) {
      throw new Error(`Applied migration has changed: ${name}`);
    }
    return { name, sql, checksum, applied: previousChecksum !== undefined };
  }));
  const lastApplied = [...appliedByName.keys()].sort().at(-1);
  if (lastApplied && migrations.some((migration) => !migration.applied && migration.name < lastApplied)) {
    throw new Error('New migrations must sort after all applied migrations.');
  }

  for (const { name, sql, checksum, applied: alreadyApplied } of migrations) {
    if (alreadyApplied) continue;
    await client.query('BEGIN');
    try {
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)', [name, checksum]);
      await client.query('COMMIT');
      console.log(`Applied ${name}`);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    }
  }
  console.log('Migrations are up to date.');
} finally {
  // Ending the connection also releases the advisory lock.
  await client.end();
}
