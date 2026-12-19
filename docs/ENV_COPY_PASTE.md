# Environment variables — copy & paste

Fill every `PASTE_...` placeholder. Get **Neon** strings from [Neon Console](https://console.neon.tech) → project **orange-river-89454278** → branch **production** → Connection details (Pooled + Direct), or run `neon deploy` / `neon env pull` at repo root after `neon login`.

Generate a secret:

```bash
openssl rand -base64 32
```

---

## 1. Local development — root `.env.local`

Save as: **`/Users/shubhsharma/Documents/Github/ILS-Website/.env.local`**

The API and Prisma already load this file (`apps/api/src/env.ts`, `apps/api/prisma.config.ts`).

```env
# ── Neon (required for API + migrations) ─────────────────────────────
DATABASE_URL="PASTE_NEON_POOLED_CONNECTION_STRING"
DIRECT_URL="PASTE_NEON_DIRECT_CONNECTION_STRING"

# ── API auth ─────────────────────────────────────────────────────────
AUTH_SECRET="PASTE_RANDOM_32_PLUS_CHARS"

# ── CORS (local) ─────────────────────────────────────────────────────
CORS_ORIGINS="http://localhost:3000,http://localhost:3001"

# ── First admin user (npm run db:seed in apps/api) ───────────────────
ADMIN_SEED_EMAIL="admin@indolegalservices.com"
ADMIN_SEED_PASSWORD="PASTE_STRONG_PASSWORD"
ADMIN_SEED_NAME="ILS Admin"

# ── Uploads (local disk) ─────────────────────────────────────────────
UPLOADS_DIR="./apps/api/storage/uploads"
```

Optional — if you also keep per-app env files, use section 2–4 below with the same `DATABASE_URL` / API URL values.

---

## 2. Local — `apps/api/.env.local` (optional duplicate)

Only needed if you run commands **only** inside `apps/api` without root `.env.local`. Otherwise skip and use section 1 only.

```env
PORT=4000
DATABASE_URL="PASTE_NEON_POOLED_CONNECTION_STRING"
DIRECT_URL="PASTE_NEON_DIRECT_CONNECTION_STRING"
AUTH_SECRET="PASTE_SAME_AUTH_SECRET_AS_ROOT"
UPLOADS_DIR="./storage/uploads"
CORS_ORIGINS="http://localhost:3000,http://localhost:3001"
ADMIN_SEED_EMAIL="admin@indolegalservices.com"
ADMIN_SEED_PASSWORD="PASTE_STRONG_PASSWORD"
ADMIN_SEED_NAME="ILS Admin"
```

---

## 3. Local — `apps/web/.env.local`

```env
NEXT_PUBLIC_API_URL="http://localhost:4000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

---

## 4. Local — `apps/admin/.env.local`

```env
NEXT_PUBLIC_API_URL="http://localhost:4000"
```

---

## 5. Vercel — Project **ils-api** (Root directory: `apps/api`)

Paste in **Vercel → ils-api → Settings → Environment variables** (Production + Preview).

```env
DATABASE_URL=PASTE_NEON_POOLED_CONNECTION_STRING
DIRECT_URL=PASTE_NEON_DIRECT_CONNECTION_STRING
AUTH_SECRET=PASTE_RANDOM_32_PLUS_CHARS
CORS_ORIGINS=https://PASTE-WEB-PROJECT.vercel.app,https://PASTE-ADMIN-PROJECT.vercel.app
ADMIN_SEED_EMAIL=admin@indolegalservices.com
ADMIN_SEED_PASSWORD=PASTE_STRONG_PASSWORD
ADMIN_SEED_NAME=ILS Admin
NODE_VERSION=20
```

Create **Vercel Blob** on the same team: Storage → Create Blob store → connect to **ils-api** → Vercel adds `BLOB_READ_WRITE_TOKEN` automatically.

```env
BLOB_READ_WRITE_TOKEN=PASTE_OR_AUTO_FROM_VERCEL_BLOB_STORE
```

Notes:

- **Required on Vercel** for logos/gallery/photos: without Blob, uploads live only in `/tmp` and vanish on every redeploy (broken images).
- After adding Blob, **re-upload** client logos in admin (old rows still point at missing `/api/uploads/...` files).
- Do **not** set `UPLOADS_DIR` on Vercel unless debugging (default `/tmp` for non-blob legacy).
- After first deploy of web + admin, fix `CORS_ORIGINS` with real URLs and **redeploy API**.
- Run `npm run db:seed` once with production DB credentials before using admin login.

---

## 6. Vercel — Project **ils-web** (Root directory: `apps/web`)

```env
NEXT_PUBLIC_API_URL=https://PASTE-API-PROJECT.vercel.app
NEXT_PUBLIC_SITE_URL=https://PASTE-WEB-PROJECT.vercel.app
NODE_VERSION=20
```

Redeploy web after setting `NEXT_PUBLIC_SITE_URL` the first time.

---

## 7. Vercel — Project **ils-admin** (Root directory: `apps/admin`)

```env
NEXT_PUBLIC_API_URL=https://PASTE-API-PROJECT.vercel.app
NODE_VERSION=20
```

---

## 8. Custom domain examples (production)

When you attach real domains, update:

**API `CORS_ORIGINS`:**

```env
CORS_ORIGINS=https://www.indolegalservices.com,https://admin.indolegalservices.com
```

**Web:**

```env
NEXT_PUBLIC_SITE_URL=https://www.indolegalservices.com
NEXT_PUBLIC_API_URL=https://api.indolegalservices.com
```

**Admin:**

```env
NEXT_PUBLIC_API_URL=https://api.indolegalservices.com
```

Redeploy all three projects after changes.

---

## Quick checklist

| Where | Keys |
| --- | --- |
| Neon / API | `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `CORS_ORIGINS`, `ADMIN_SEED_*` |
| Web | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL` |
| Admin | `NEXT_PUBLIC_API_URL` |

Never commit filled `.env.local` files to GitHub.

**Vercel:** If you add `NEXT_PUBLIC_SITE_URL` or `NEXT_PUBLIC_API_URL` but leave the value **blank**, the build can fail with `Invalid URL` / `input: ''`. Either **delete** the empty variable or set a real `https://…` URL (no trailing slash).
