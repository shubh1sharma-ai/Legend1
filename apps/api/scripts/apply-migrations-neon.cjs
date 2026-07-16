/**
 * Applies prisma migration SQL files over Neon's WebSocket driver.
 * Used when TCP :5432 is blocked (common on corporate/VPN networks) so
 * `prisma migrate dev` can't reach Neon directly.
 *
 * Run: node scripts/apply-migrations-neon.cjs
 */
require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { Pool, neonConfig } = require("@neondatabase/serverless");
const ws = require("ws");

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL || process.env.DIRECT_URL;
if (!connectionString) {
  console.error("DATABASE_URL or DIRECT_URL is required");
  process.exit(1);
}

const migrationsDir = path.join(__dirname, "..", "prisma", "migrations");

function splitSql(sql) {
  // Neon Pool.query runs one statement at a time reliably.
  // Strip full-line SQL comments, then split on statement terminators.
  const withoutLineComments = sql
    .split("\n")
    .filter((line) => !line.trim().startsWith("--"))
    .join("\n");

  return withoutLineComments
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => s + ";");
}

async function main() {
  const pool = new Pool({ connectionString });
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
        "id" VARCHAR(36) PRIMARY KEY,
        "checksum" VARCHAR(64) NOT NULL,
        "finished_at" TIMESTAMPTZ,
        "migration_name" VARCHAR(255) NOT NULL,
        "logs" TEXT,
        "rolled_back_at" TIMESTAMPTZ,
        "started_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "applied_steps_count" INTEGER NOT NULL DEFAULT 0
      );
    `);

    const dirs = fs
      .readdirSync(migrationsDir)
      .filter((name) =>
        fs.statSync(path.join(migrationsDir, name)).isDirectory()
      )
      .sort();

    for (const name of dirs) {
      const { rows } = await pool.query(
        `SELECT 1 FROM "_prisma_migrations" WHERE "migration_name" = $1 LIMIT 1`,
        [name]
      );
      if (rows.length) {
        console.log(`skip (already applied): ${name}`);
        continue;
      }

      const sqlPath = path.join(migrationsDir, name, "migration.sql");
      const sql = fs.readFileSync(sqlPath, "utf8");
      const checksum = crypto.createHash("sha256").update(sql).digest("hex");
      const statements = splitSql(sql);

      console.log(`applying ${name} (${statements.length} statements)...`);
      for (const statement of statements) {
        await pool.query(statement);
      }

      await pool.query(
        `INSERT INTO "_prisma_migrations"
          ("id", "checksum", "finished_at", "migration_name", "applied_steps_count")
         VALUES ($1, $2, now(), $3, $4)`,
        [crypto.randomUUID(), checksum, name, statements.length]
      );
      console.log(`applied: ${name}`);
    }

    console.log("Migrations complete.");
  } finally {
    await pool.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
