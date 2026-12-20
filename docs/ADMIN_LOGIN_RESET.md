# Admin login not working

Login uses **email + password stored in Neon** (`AdminUser` table), not Vercel env vars directly. Env vars only matter when you **seed** the database.

## Expected email

`admin@indolegalservices.com`

## Password

Must **exactly** match `ADMIN_SEED_PASSWORD` on the **API** Vercel project (`legend1-phi`).  
Watch for extra characters (e.g. `IlsAdmin2026!` vs `IlsAdmin2026!.` with a trailing period).

## Reset password in production (recommended)

1. Vercel → **API** project → **Settings → Environment Variables**  
   Set `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` to the values you want.

2. On your machine, in `apps/api`, create a temporary `.env.local` with **production** `DATABASE_URL` / `DIRECT_URL` (from Neon production branch — do not commit).

3. Run:

```bash
cd apps/api
npm run db:seed
```

Seed **upserts** the admin user and **updates the password hash** to match `ADMIN_SEED_PASSWORD`.

4. Try login at `https://legend1-ck7y.vercel.app/login` (stable URL, not a one-off preview).

## If login still fails

| Check | Action |
|-------|--------|
| Wrong API | Admin `NEXT_PUBLIC_API_URL` must be `https://legend1-phi.vercel.app` (no trailing slash). Redeploy admin. |
| CORS | API `CORS_ORIGINS` must include `https://legend1-ck7y.vercel.app`. Redeploy API. |
| No admin row | Seed was never run on this Neon database — run step 3 above. |
| `AUTH_SECRET` changed | Old tokens invalid; log in again after password reset. |

## Quick API test

```bash
curl -s -X POST https://legend1-phi.vercel.app/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@indolegalservices.com","password":"YOUR_PASSWORD"}'
```

`200` + `token` = credentials OK. `401` = wrong password or missing user.