# Phase 2 — Admin Panel: Lawyers & Insights

> **Status:** Complete and verified against live Neon (2026-07-16). Migrations, seed, public People/Insights pages, and authenticated admin listing all pass end-to-end.
>
> **Architecture update (same day):** The monolith was split into three isolated apps — `apps/api` (Express + Prisma + JWT), `apps/web` (public Next.js on :3000), `apps/admin` (admin Next.js on :3001). Paths below describe the pre-split layout; current equivalents live under those apps (auth is Bearer JWT in `localStorage`, not cookies). See root `README.md`.

---

## 1. What this phase built

- **Admin authentication** — email/password login at `/admin/login`, sessions stored as a signed, httpOnly cookie (7-day expiry). Two roles: `SUPER_ADMIN` and `EDITOR`.
- **Lawyer profiles (People)** — full CRUD at `/admin/people`, including photo upload.
- **Insights (Blog)** — full CRUD at `/admin/insights`, including a Published/Draft toggle and cover image upload.
- **Admin user management** — `/admin/users` (SUPER_ADMIN only) to create/remove EDITOR and SUPER_ADMIN accounts.
- **Public pages wired to the database** — `/`, `/people`, `/people/[slug]`, `/insights`, `/insights/[slug]` now read live from Postgres via Prisma instead of the old static data files. Publishing/editing in the admin panel shows up on the public site immediately (no rebuild needed).
- **Local file serving** — `/api/uploads/[key]` serves uploaded photos from `storage/uploads/` (see `src/lib/storage.ts` from Phase 0).
- **Seed script** (`prisma/seed.ts`) — recreates the exact content that used to be hard-coded, plus creates the first `SUPER_ADMIN` login, so switching to the database causes **zero content regression**.

## 2. How the pieces fit together

| Concern | File(s) |
| --- | --- |
| Password hashing | `src/lib/password.ts` (Node's built-in `scrypt`, no extra dependency) |
| Session cookie (sign/verify) | `src/lib/session.ts` (`jose`, HS256, matches Next.js's own [authentication guide](https://nextjs.org/docs/app/guides/authentication)) |
| "Am I logged in / what role" checks | `src/lib/dal.ts` — `verifySession()` (redirects if not logged in), `requireRole(...)` (redirects if wrong role) |
| Optimistic route protection | `proxy.ts` (root) — Next.js 16 renamed `middleware.ts` → `proxy.ts`; redirects unauthenticated requests to `/admin/*` before they even render. This is a fast pre-check only — every Server Action also calls `requireRole()` itself, per Next.js's own recommendation not to rely on Proxy alone. |
| Admin shell (sidebar/logout) | `src/components/admin/AdminShell.tsx`, applied via `src/app/admin/(dashboard)/layout.tsx` |
| Lazy Prisma client | `src/lib/db.ts` — the database connection is only opened on first real query, not on import. This is why `next build` succeeds even with no `DATABASE_URL` set: admin/DB pages are correctly marked dynamic (ƒ) and simply aren't executed at build time. |

## 3. Runtime notes for this machine

Outbound **Postgres TCP `:5432` is blocked** on this network, so the app uses Neon's **WebSocket driver** (`@prisma/adapter-neon` on port 443) instead of `@prisma/adapter-pg`. Apply schema changes with:

```bash
npm run db:migrate:neon
```

(standard `npm run db:migrate` needs `:5432` and will time out here.)

On macOS, if Node can't verify Neon's TLS cert, export system roots first (see `.env.local.example`).

## 4. First-time setup

```bash
cp .env.local.example .env.local
# fill DATABASE_URL (pooled), DIRECT_URL (direct), AUTH_SECRET, ADMIN_SEED_*

npm run db:migrate:neon   # or npm run db:migrate if :5432 is open
npm run db:seed
npm run dev
```

Then sign in at `/admin/login` with the seed email/password. **Change that password** once you've confirmed access.

## 5. Using the admin panel (quick reference for the firm)

### Signing in
Go to `yourdomain.com/admin/login`, enter your email and password.

### Managing lawyer profiles
`/admin/people` → **Add person** or **Edit** next to an existing profile.
- **Slug** becomes part of the profile's URL (`/people/your-slug`) — use lowercase letters, numbers, and hyphens only.
- **Bio** — write each paragraph on its own line; each line becomes a separate paragraph on the public page.
- **Credentials** — comma-separated, e.g. `LLB, Company Secretary (CS)`.
- **Photo** — optional. If skipped, the profile shows initials instead.
- Deleting a profile removes it from the public site immediately and deletes its photo file.

### Managing insights (blog articles)
`/admin/insights` → **New article** or **Edit**.
- **Body** — leave a blank line between paragraphs.
- **Published / Draft** — draft articles are saved but not shown on the public `/insights` page. Toggle the status badge in the list to publish/unpublish instantly.
- Cover image is optional.

### Managing admin accounts (SUPER_ADMIN only)
`/admin/users` → **Add user**. Choose **Editor** for staff who only manage people/insights, or **Super Admin** for those who should also manage other admin accounts. You can't remove your own account (to avoid accidental lockout).

### Logging out
"Log out" link at the bottom of the admin sidebar.

## 6. What's deliberately *not* in this phase

Per the roadmap, these are Phase 3+ and were **not** built now:
- Editing homepage copy, site settings/contact info, metrics
- Careers, Testimonials, Clients, Gallery admin CRUD (those pages still use placeholder static data)
- Password reset / "forgot password" flow
- Multi-language content

## 7. Known limitations to revisit later

- Sessions are stateless (signed cookie only) — there's no way to force-logout a specific device/session before it expires. Acceptable for a small internal admin panel; can move to database-backed sessions later if needed (Next.js's auth guide covers this pattern).
- No audit log of who changed what.
- No password-reset self-service — a SUPER_ADMIN currently has to delete and recreate an account to "reset" it.
