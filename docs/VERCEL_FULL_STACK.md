# Deploy ILS on Vercel — Web + Admin + API

Use **three Vercel projects** from the **same Git repo** (monorepo). Each app has its own **Root Directory** and env vars.

Your repo today may be `shubh1sharma-ai/Legend1` or `Shubhkaushik23/ILS-Website` — connect whichever remote you push to.

---

## Overview

| App | Folder | Vercel project name (example) | URL pattern |
| --- | --- | --- | --- |
| Public site | `apps/web` | `ils-web` | `https://ils-web.vercel.app` |
| Back office | `apps/admin` | `ils-admin` | `https://ils-admin.vercel.app` |
| API | `apps/api` | `ils-api` | `https://ils-api.vercel.app` |

**Order of setup:** API first (or in parallel) → note API URL → deploy web + admin with `NEXT_PUBLIC_API_URL`.

**Database:** Neon Postgres (same as local). Use a **staging** or **production** database URL — do not share secrets in git.

**Uploads on Vercel:** API uses `/tmp/uploads` when `VERCEL` is set (files do **not** survive cold starts / redeploys). For durable uploads use a VPS/Render API or add object storage later.

---

## 0. Prerequisites

- [Vercel account](https://vercel.com) linked to GitHub
- Neon `DATABASE_URL` + `DIRECT_URL`
- `AUTH_SECRET` (long random string)
- Code pushed to the branch you want to deploy (e.g. `main`)

---

## 1. API (`apps/api`)

1. [Vercel Dashboard](https://vercel.com/new) → **Add New… → Project** → import your repo.
2. **Project name:** `ils-api` (or similar).
3. **Root Directory:** `apps/api` → Edit → set to `apps/api`.
4. **Framework Preset:** Other (uses existing `vercel.json`).
5. **Build & Output:**
   - **Install Command:** `npm install` (default; `postinstall` runs `prisma generate`)
   - **Build Command:** `npm run build && npx prisma migrate deploy`
   - **Output:** handled by `@vercel/node` via `vercel.json`
6. **Environment variables** (Production + Preview):

   | Key | Value |
   | --- | --- |
   | `DATABASE_URL` | Neon pooled URL |
   | `DIRECT_URL` | Neon direct URL |
   | `AUTH_SECRET` | Random secret |
   | `NODE_VERSION` | `20` |
   | `CORS_ORIGINS` | `https://YOUR-WEB.vercel.app,https://YOUR-ADMIN.vercel.app` (no trailing slash; update after web/admin exist) |
   | `ADMIN_SEED_EMAIL` | Admin login email |
   | `ADMIN_SEED_PASSWORD` | Initial password (change after first login) |
   | `ADMIN_SEED_NAME` | `ILS Admin` |

7. **Deploy.**
8. Copy production URL, e.g. `https://ils-api.vercel.app`.
9. **One-time seed** (local machine with production env, or Vercel CLI):

   ```bash
   cd apps/api
   # paste DATABASE_URL etc. into .env.local temporarily
   npm run db:seed
   ```

10. Smoke: open `https://ils-api.vercel.app/api/health` → should return OK JSON.

---

## 2. Public site (`apps/web`)

1. **New Project** → same repo.
2. **Root Directory:** `apps/web`.
3. **Framework:** Next.js (auto-detected).
4. **Build Command:** `npm run build` (default).
5. **Environment variables:**

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | `https://ils-api.vercel.app` (your API URL, **no** trailing slash) |
   | `NEXT_PUBLIC_SITE_URL` | `https://ils-web.vercel.app` (this site’s URL; set after first deploy, then redeploy) |
   | `NODE_VERSION` | `20` |

6. **Deploy** → open `/en` (locale entry).

---

## 3. Admin back office (`apps/admin`)

1. **New Project** → same repo.
2. **Root Directory:** `apps/admin`.
3. **Framework:** Next.js.
4. **Environment variables:**

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | Same as web (`https://ils-api.vercel.app`) |
   | `NODE_VERSION` | `20` |

5. **Deploy** → `/login` with seed credentials.

---

## 4. Wire CORS (required)

After web and admin URLs are known, edit API project **Environment variables**:

```text
CORS_ORIGINS=https://ils-web.vercel.app,https://ils-admin.vercel.app
```

Add **custom domains** to this list when you attach them.

**Redeploy the API** (Deployments → Redeploy) so CORS picks up changes.

---

## 5. Custom domains (optional)

On each Vercel project → **Settings → Domains**:

| Project | Example domain |
| --- | --- |
| Web | `www.indolegalservices.com` |
| Admin | `admin.indolegalservices.com` |
| API | `api.indolegalservices.com` |

Update `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_URL`, and `CORS_ORIGINS` to match HTTPS production hosts, then **redeploy all three**.

---

## 6. Smoke test checklist

- [ ] `https://…/api/health` (API)
- [ ] `https://…/en` (web home, photos/sections load)
- [ ] Admin login → edit homepage → visible on web within ~60s (ISR)
- [ ] Upload in admin → visible on web (**may fail to persist** on Vercel API `/tmp` — expected limitation)

---

## 7. Monorepo tips

- **Ignore build step** for unchanged apps: each project only builds its root directory.
- **Branch deploys:** set Production Branch per project in **Settings → Git**.
- **Do not** point Netlify and Vercel at the same custom domain simultaneously.

---

## 8. Local parity before deploy

```bash
npm run install:all
cd apps/api && npm run db:deploy && npm run db:seed
# three terminals:
npm run dev:api   # :4000
npm run dev:web   # :3000
npm run dev:admin # :3001
```

---

## Related docs

- `docs/NETLIFY_BRANCH_DEPLOY.md` — same three-app pattern on Netlify + Render
- `docs/PHASE_6_DEPLOYMENT.md` — VPS / Nginx production (durable uploads)
