import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaClient } from "@/generated/prisma/client";
import ws from "ws";

// Neon serverless uses WebSockets on port 443. Plain TCP to :5432 is often
// blocked on local networks / VPNs — this keeps the app + seed working there.
neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.local.example to .env.local and add your Neon connection string."
    );
  }

  // Prisma 7: PrismaNeon is a factory that takes PoolConfig, not a Pool instance.
  const adapter = new PrismaNeon({ connectionString });
  return new PrismaClient({ adapter });
}

// Lazy: only created on first query so `next build` doesn't need DATABASE_URL.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client =
      globalForPrisma.prisma ??
      (globalForPrisma.prisma = createPrismaClient());
    return Reflect.get(client as object, prop, receiver);
  },
});
