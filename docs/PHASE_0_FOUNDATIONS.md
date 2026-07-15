# Phase 0 — Foundations

> Part of [`PROFESSIONAL_PLUS_50000_ROADMAP.md`](./PROFESSIONAL_PLUS_50000_ROADMAP.md).
> **Status: Complete.** Everything that could be built without your Neon credentials / VPS details is done. The handful of items that need your input are tracked separately in [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md) so this document stays a clean record of what Phase 0 delivered. We're now on **Phase 1**.

## 1. Confirmed decisions

| Decision | Value |
| --- | --- |
| Database | **Neon** (managed Postgres) |
| ORM / DB client | **Prisma ORM v7** with the `@prisma/adapter-pg` driver adapter |
| Admin auth model | **Multiple admin accounts with roles** (`SUPER_ADMIN`, `EDITOR`) |
| Production hosting | **VPS** (persistent disk — local file storage is safe to use) |
| File storage (now) | **Local disk**, at `storage/uploads/` (git-ignored, outside `public/`) |
| File storage (later) | Cloud storage provider — not chosen yet; abstracted behind `src/lib/storage.ts` so switching later is a one-file change |
| Frontend framework | Next.js 16 (App Router), already scaffolded |

> **Note on Prisma v7:** this is a genuinely different Prisma than most tutorials show — the Rust query engine is gone, driver adapters are mandatory, the connection string lives in `prisma.config.ts` (not `schema.prisma`), and the generated client lives in `src/generated/prisma` (git-ignored, rebuilt automatically via `postinstall`/`prisma generate`). Everything below already reflects v7's actual conventions, verified against the installed `prisma@7.8.0` package.

---

## 2. What's been scaffolded

```
prisma/
  schema.prisma          All entity models (see Section 3)
prisma.config.ts         Prisma CLI config — reads DIRECT_URL for migrations
src/lib/db.ts             Prisma Client singleton (uses DATABASE_URL, pooled)
src/lib/storage.ts        Local storage adapter (save/delete/getUrl)
src/generated/prisma/     Generated Prisma Client (git-ignored, auto-rebuilt)
storage/uploads/          Local upload target (git-ignored, empty in repo)
.env.local.example        Template for the real .env.local you'll create
```

Nothing here talks to a real database yet — `DATABASE_URL`/`DIRECT_URL` are unset, and no migration has been run.

---

## 3. Content model (implemented in `prisma/schema.prisma`)

| Entity | Purpose |
| --- | --- |
| `AdminUser` | Admin login, with `role` (`SUPER_ADMIN` / `EDITOR`) |
| `Person` | Lawyers/team — slug, name, title, group, bio, credentials, photo |
| `PracticeArea` | Slug, name, category, summary, overview, capabilities, forums |
| `Insight` | Blog articles — slug, title, category, body, published flag |
| `Client` | Client showcase — name, logo, website, description |
| `Testimonial` | Author, quote, photo, rating |
| `GalleryImage` | Image, caption, category |
| `JobOpening` | Careers — slug, title, type, location, description, active flag |
| `NotableMatter` | Case studies, linked to a `PracticeArea` |
| `SiteMetric` | Homepage counters (cases handled, years active, etc.) |
| `SiteSettings` | Singleton row — phone, email, address, hours, socials |
| `HomepageContent` | Singleton row — hero copy, CTAs, differentiators |
| `LegalPage` | Privacy Policy / Terms / Disclaimer bodies |

This maps directly to the static data files already in `src/lib/data/` — when we build the admin panel in Phase 2–3, those files get replaced by reads from these tables, not redesigned from scratch.

---

## 4. Information architecture & URL structure

### Public site (bilingual-ready)
```
/                              Home
/about
/people                        Our Team
/people/[slug]                 Individual lawyer profile
/practice-areas
/practice-areas/[slug]
/clients                       NEW
/testimonials                  NEW
/insights                      Blog listing
/insights/[slug]                NEW — article detail
/gallery                       NEW
/notable-matters               NEW
/notable-matters/[slug]        NEW (optional, only if detail pages are needed)
/careers
/careers/[slug]                NEW — job detail (optional)
/contact
/privacy-policy                NEW
/terms-and-conditions          NEW
/disclaimer                    NEW
```

### Language toggle (Phase 4, routing planned now to avoid rework later)
```
/hi/...   Hindi mirror of the above, using Next.js i18n routing
```

### Admin (Phase 2–3)
```
/admin/login
/admin                          Dashboard
/admin/people
/admin/practice-areas
/admin/insights
/admin/clients
/admin/testimonials
/admin/gallery
/admin/careers
/admin/notable-matters
/admin/metrics
/admin/settings                 Site settings + homepage content
/admin/users                    SUPER_ADMIN only — manage EDITOR accounts
```

### API / server actions
Admin CRUD uses Next.js **Server Actions**. A Route Handler at `/api/uploads/[key]` serves locally-stored images; another handles upload writes (multipart → `storage.ts` → DB row referencing the returned key/URL).

---

## 5. Environment variables

Real values go in `.env.local` (git-ignored). Copy from `.env.local.example`:

```bash
# Neon — pooled connection, used by the running app (src/lib/db.ts)
DATABASE_URL="postgresql://<user>:<password>@<project>-pooler.<region>.aws.neon.tech/<db>?sslmode=require"

# Neon — direct/unpooled connection, used only by the Prisma CLI for migrations
DIRECT_URL="postgresql://<user>:<password>@<project>.<region>.aws.neon.tech/<db>?sslmode=require"

# Admin auth (Phase 2)
AUTH_SECRET="generate-a-long-random-string"

# Local file storage (Phase 0)
UPLOADS_DIR="./storage/uploads"
```

Neon gives you both a pooled (`-pooler` in the hostname) and direct connection string in its dashboard — we need both because DDL (migrations) doesn't play well with connection pooling.

---

## 6. Hosting/deployment outline (VPS)

Since we're targeting a VPS with a persistent filesystem:

- App runs via `next build && next start` behind a process manager (recommend **PM2** or a `systemd` service) so it restarts on crash/reboot
- **Nginx** (or Caddy) as a reverse proxy in front of Next.js, handling TLS (Let's Encrypt) and routing `/` → the Next.js process
- `storage/uploads/` needs to be a **persistent path on that same VPS disk** — back it up regularly; it's not in git
- Neon is reached over the public internet from the VPS via `DATABASE_URL`/`DIRECT_URL` — Neon requires `sslmode=require`, already reflected in the example above
- Deployment flow: `git pull` → `npm install` (runs `postinstall: prisma generate`) → `npm run db:deploy` (applies any pending migrations) → `npm run build` → restart the PM2/systemd process

I don't yet know which VPS provider/OS you'll use — see [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md) for that and the other items waiting on you.

---

## 7. Local dev note (Node + Prisma on macOS)

If `npx prisma generate` ever fails locally with `unable to get local issuer certificate`, it's a Node TLS trust-store issue (Node not trusting a root certificate your Mac's system keychain already trusts — common with certain VPN/security software). Fix:

```bash
security find-certificate -a -p /Library/Keychains/System.keychain > /tmp/system-roots.pem
security find-certificate -a -p /System/Library/Keychains/SystemRootCertificates.keychain >> /tmp/system-roots.pem
export NODE_EXTRA_CA_CERTS="/tmp/system-roots.pem"
```
`curl` succeeding against the same URL while Node fails is the tell that this is the issue.
