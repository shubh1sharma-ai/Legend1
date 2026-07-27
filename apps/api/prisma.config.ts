import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";
import path from "path";

config({ path: path.resolve(__dirname, "../../.env.local") });
config({ path: path.resolve(__dirname, "../../.env") });
config({ path: path.resolve(__dirname, ".env.local") });
config({ path: path.resolve(__dirname, ".env") });

if (!process.env.DIRECT_URL) {
  process.env.DIRECT_URL = process.env.DATABASE_URL ?? "postgresql://localhost:5432/dummy";
}

// Prisma ORM v7: connection string lives here, not in schema.prisma.
// DIRECT_URL = Neon's unpooled string for CLI migrations when :5432 is reachable.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DIRECT_URL"),
  },
});
