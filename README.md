# ILS Website — three independently runnable apps

```text
apps/
  web/     Public marketing site (Next.js)     → http://localhost:3000
  admin/   Admin panel (Next.js)               → http://localhost:3001
  api/     Backend API (Node.js + Express)     → http://localhost:4000
deploy/    PM2 / Nginx / update script templates
docs/      Roadmaps, admin guide, pending checklist
```
.
Each app has its **own** `package.json`, dependencies, and `.env.local`. There is no shared code package — they talk only over HTTP.

## Prerequisites

- Node.js 20+
- Neon Postgres credentials in `apps/api/.env.local`

## Setup (local)

```bash
# 1. Backend
cp apps/api/.env.local.example apps/api/.env.local
# fill DATABASE_URL, DIRECT_URL, AUTH_SECRET, ADMIN_SEED_*
cd apps/api && npm install
# macOS TLS (if needed):
#   export NODE_EXTRA_CA_CERTS=/tmp/system-roots.pem
npm run db:migrate:neon   # or npm run db:migrate if :5432 works
npm run db:seed

# 2. Public site
cp apps/web/.env.local.example apps/web/.env.local
cd ../web && npm install

# 3. Admin
cp apps/admin/.env.local.example apps/admin/.env.local
cd ../admin && npm install
```

## Run locally (three terminals)

```bash
cd apps/api && npm run dev      # :4000
cd apps/web && npm run dev      # :3000
cd apps/admin && npm run dev    # :3001
```

Or from the repo root after installs:

```bash
npm run dev:api
npm run dev:web
npm run dev:admin
```

## Languages (public site)

- English: http://localhost:3000/en  
- Hindi: http://localhost:3000/hi  
- Visiting `/` redirects via `proxy.ts` (cookie `ils_locale`, then `Accept-Language`)

## Admin login

- URL: http://localhost:3001/login  
- Credentials: `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` from `apps/api/.env.local`  
- Guide: [`docs/ADMIN_USER_GUIDE.md`](./docs/ADMIN_USER_GUIDE.md)

## Production

- Deploy runbook: [`docs/PHASE_6_DEPLOYMENT.md`](./docs/PHASE_6_DEPLOYMENT.md)  
- Templates: `deploy/ecosystem.config.cjs`, `deploy/nginx.conf.example`, `deploy/deploy.sh`  
- **Your action items:** [`docs/PENDING.md`](./docs/PENDING.md)

```bash
npm run install:all
npm run build:all
# then PM2 + Nginx as documented in PHASE_6_DEPLOYMENT.md
```

## Architecture

| App | Responsibility |
| --- | --- |
| `apps/api` | Prisma, Neon, JWT auth, people/insights CRUD, file uploads |
| `apps/web` | Public pages (`/en`, `/hi`); fetches API for CMS content |
| `apps/admin` | Admin UI; calls `/api/auth/*` and `/api/admin/*` with Bearer JWT |
| jnciewbjjwidnuebiebwqjojieolwqnjxpqwjihc
