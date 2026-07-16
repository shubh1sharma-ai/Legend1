import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Prefer .env.local (Next.js convention); fall back to .env for CI/production.
config({ path: ".env.local" });
config({ path: ".env" });

// Prisma ORM v7: the connection string lives here, not in schema.prisma.
//
// - DIRECT_URL is used by the Prisma CLI (migrate, studio, introspect) and
//   should be Neon's *unpooled* connection string — DDL doesn't play well
//   with PgBouncer-style transaction pooling.
// - DATABASE_URL (Neon's pooled connection string) is what the running app
//   uses at request time — see src/lib/db.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    // Prisma ORM v7 no longer runs seeding automatically after migrate —
    // run it explicitly with `npm run db:seed`.
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL || "postgresql://placeholder-for-prisma-generate:5432/db",
  },
});
