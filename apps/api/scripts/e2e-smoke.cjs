/**
 * End-to-end smoke checks against a running Next.js server + Neon.
 * Usage: node --env-file=.env.local scripts/e2e-smoke.cjs [baseUrl]
 */
const { SignJWT } = require("jose");

const base = process.argv[2] || "http://127.0.0.1:3040";

async function check(name, fn) {
  try {
    await fn();
    console.log(`PASS  ${name}`);
  } catch (e) {
    console.error(`FAIL  ${name}: ${e.message}`);
    process.exitCode = 1;
  }
}

async function get(path, opts = {}) {
  const res = await fetch(`${base}${path}`, {
    redirect: "manual",
    ...opts,
  });
  const text = await res.text();
  return { res, text, status: res.status };
}

async function main() {
  console.log(`E2E against ${base}\n`);

  await check("GET / returns 200", async () => {
    const { status, text } = await get("/");
    if (status !== 200) throw new Error(`status ${status}`);
    if (!/Ashutosh Gupta|Indo Legal Services/.test(text)) {
      throw new Error("homepage missing expected firm content");
    }
  });

  await check("GET /people shows seeded leadership", async () => {
    const { status, text } = await get("/people");
    if (status !== 200) throw new Error(`status ${status}`);
    if (!text.includes("Ashutosh Gupta")) throw new Error("missing Ashutosh Gupta");
    if (!text.includes("Aditi Gupta")) throw new Error("missing Aditi Gupta");
  });

  await check("GET /people/ashutosh-gupta", async () => {
    const { status, text } = await get("/people/ashutosh-gupta");
    if (status !== 200) throw new Error(`status ${status}`);
    if (!text.includes("Founder")) throw new Error("missing title");
  });

  await check("GET /insights shows seeded article", async () => {
    const { status, text } = await get("/insights");
    if (status !== 200) throw new Error(`status ${status}`);
    if (!text.includes("Data Protection")) throw new Error("missing insight title");
  });

  await check("GET /admin redirects to login when unauthenticated", async () => {
    const { status, res } = await get("/admin");
    if (status !== 307 && status !== 302) throw new Error(`status ${status}`);
    const loc = res.headers.get("location") || "";
    if (!loc.includes("/admin/login")) throw new Error(`location ${loc}`);
  });

  await check("GET /admin/login returns 200", async () => {
    const { status, text } = await get("/admin/login");
    if (status !== 200) throw new Error(`status ${status}`);
    if (!text.includes("email") || !text.includes("password")) {
      throw new Error("login form fields missing");
    }
  });

  await check("authenticated /admin/people lists seeded profiles", async () => {
    const secret = process.env.AUTH_SECRET;
    if (!secret) throw new Error("AUTH_SECRET missing");

    // Mint a session cookie the same way src/lib/session.ts does, using the
    // seeded SUPER_ADMIN from the DB (looked up by email).
    const { Pool, neonConfig } = require("@neondatabase/serverless");
    const ws = require("ws");
    neonConfig.webSocketConstructor = ws;
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const { rows } = await pool.query(
      `SELECT id, name, role FROM "AdminUser" WHERE email = $1 LIMIT 1`,
      [process.env.ADMIN_SEED_EMAIL]
    );
    await pool.end();
    if (!rows.length) throw new Error("seeded admin not found");

    const token = await new SignJWT({
      userId: rows[0].id,
      role: rows[0].role,
      name: rows[0].name,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h")
      .sign(new TextEncoder().encode(secret));

    const { status, text } = await get("/admin/people", {
      headers: { Cookie: `ils_admin_session=${token}` },
    });
    if (status !== 200) throw new Error(`status ${status}`);
    if (!text.includes("Ashutosh Gupta")) {
      throw new Error("admin people list missing seeded profile");
    }
  });

  if (process.exitCode) {
    console.log("\nE2E finished with failures.");
  } else {
    console.log("\nE2E finished — all checks passed.");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
