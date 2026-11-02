# Branch preview deploy — `feat/attorna-demo7-ui`

Deploy the **Attorna UI branch** as three linked services:

| App | Host | Platform |
| --- | --- | --- |
| Public site (`apps/web`) | `https://<your-site>.netlify.app` | **Netlify** |
| Admin BO (`apps/admin`) | `https://<your-admin>.netlify.app` | **Netlify** |
| API (`apps/api`) | `https://<your-api>.onrender.com` | **Render** (or Vercel — see below) |

Netlify does **not** run the Express API (uploads, Prisma, long-lived server). The API must live on Render or Vercel; both frontends only need `NEXT_PUBLIC_API_URL`.

---

## 0. Push the branch

```bash
git push -u origin feat/attorna-demo7-ui
```

---

## 1. API on Render (recommended for uploads)

1. [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint** → connect repo `Shubhkaushik23/ILS-Website`.
2. Select branch **`feat/attorna-demo7-ui`** and apply `render.yaml` at repo root (or create a **Web Service** manually):
   - **Root directory:** `apps/api`
   - **Build:** `npm install && npm run build && npx prisma migrate deploy`
   - **Start:** `npm run start`
3. Set **secret** env vars (from your Neon console — rotate if ever shared in chat):

   | Variable | Value |
   | --- | --- |
   | `DATABASE_URL` | Neon pooled URL |
   | `DIRECT_URL` | Neon direct URL |
   | `AUTH_SECRET` | Long random string |
   | `CORS_ORIGINS` | `https://YOUR-WEB.netlify.app,https://YOUR-ADMIN.netlify.app` |
   | `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` | First admin login |
   | `UPLOADS_DIR` | `/var/data/uploads` (add a Render disk on paid plan for persistence) |

4. After deploy, note the API URL, e.g. `https://ils-api-preview.onrender.com`.
5. One-time seed (Render shell or local against prod DB):

   ```bash
   cd apps/api && npm run db:seed
   ```

**Alternative — API on Vercel:** `apps/api` already exports the Express app for serverless. Connect the same branch in Vercel with root `apps/api`. Uploads go to `/tmp` (not durable on free tier).

---

## 2. Public site on Netlify

1. [Netlify](https://app.netlify.com) → **Add new site** → **Import from Git** → GitHub → `ILS-Website`.
2. **Branch to deploy:** `feat/attorna-demo7-ui`
3. **Base directory:** `apps/web`
4. Build command / publish: Netlify reads `apps/web/netlify.toml` (`@netlify/plugin-nextjs`).
5. **Environment variables:**

   | Key | Example |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | `https://ils-api-preview.onrender.com` |
   | `NEXT_PUBLIC_SITE_URL` | `https://YOUR-WEB-SITE.netlify.app` |

6. Deploy → open `/en` (root `/` redirects via locale proxy).

---

## 3. Admin BO on Netlify (second site)

1. **Add another site** from the **same repo** and branch.
2. **Base directory:** `apps/admin`
3. Uses `apps/admin/netlify.toml`.
4. **Environment variables:**

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | Same API URL as step 1 |

5. Login at `https://YOUR-ADMIN.netlify.app/login` with seed credentials.

---

## 4. Wire CORS (required)

Whenever Netlify URLs change, update **`CORS_ORIGINS`** on the API to include **both** Netlify site URLs (no trailing slash), then redeploy/restart the API.

---

## 5. Smoke test

- [ ] `https://…netlify.app/en` — home loads, metrics/people if API up
- [ ] `https://…netlify.app/en/people` — no 404
- [ ] Admin login → edit homepage → change visible on public site after ~60s ISR
- [ ] Upload a photo in admin → appears on web (if API disk persists)

---

## Keeping this preview branch-only

- Set Netlify **production branch** = `feat/attorna-demo7-ui` on both sites (not `main`).
- Render: deploy branch = `feat/attorna-demo7-ui`.
- When merging to `main`, either repoint hosts or create separate production services.

See also [`PHASE_6_DEPLOYMENT.md`](./PHASE_6_DEPLOYMENT.md) for VPS/production cutover.
