# Pending on your end

Items that need **your** decisions, credentials, or sign-off before (or right after) go-live.  
Everything engineering can prepare without these is already in the repo — see [`PHASE_6_DEPLOYMENT.md`](./PHASE_6_DEPLOYMENT.md) and [`ADMIN_USER_GUIDE.md`](./ADMIN_USER_GUIDE.md).

---

## 1. Hosting & infrastructure

- [ ] Confirm **VPS provider** (DigitalOcean, AWS EC2, Hostinger, etc.) and **OS** (prefer Ubuntu 22.04/24.04 LTS)
- [ ] Confirm **server access** (SSH user, IP) for whoever will run the first deploy
- [ ] On the VPS, check whether outbound Postgres **TCP `:5432`** works  
  - If yes → use `npm run db:deploy` from `apps/api`  
  - If no → keep `npm run db:migrate:neon` (WebSocket helper)
- [ ] Confirm disk path for uploads will be **persistent** (not wiped on redeploy) — default `apps/api/storage/uploads`

---

## 2. Domains & DNS

Decide hostnames (examples — change to yours):

| Role | Suggested hostname | Points to |
| --- | --- | --- |
| Public site | `www.indolegalservices.com` (or apex) | VPS → Nginx → `web` :3000 |
| Admin | `admin.indolegalservices.com` | VPS → Nginx → `admin` :3001 |
| API | `api.indolegalservices.com` | VPS → Nginx → `api` :4000 |

- [ ] Confirm final domain names (including whether admin is a subdomain or a path)
- [ ] Create DNS **A/AAAA** records pointing at the VPS IP
- [ ] After DNS propagates, issue TLS certs (Let’s Encrypt / Certbot — steps in deployment doc)
- [ ] Decide apex vs `www` redirect preference

---

## 3. Production secrets & config

Fill real values on the server (never commit these):

- [ ] Rotate **Neon database password** (it was shared in chat earlier) and update `DATABASE_URL` / `DIRECT_URL`
- [ ] Generate a new long random **`AUTH_SECRET`** for production (do not reuse local)
- [ ] Set production **`CORS_ORIGINS`** to the real web + admin origins (HTTPS)
- [ ] Set web **`NEXT_PUBLIC_API_URL`** to the public API URL (HTTPS)
- [ ] Set web **`NEXT_PUBLIC_SITE_URL`** to the public site origin (used for sitemap / hreflang / OG)
- [ ] Set admin **`NEXT_PUBLIC_API_URL`** to the same API URL
- [ ] Confirm / change first admin login (`ADMIN_SEED_*`) and rotate password after first login if needed

---

## 4. Email & contact form

The contact form currently opens the visitor’s **mail client** (`mailto:`) — there is no server-side SMTP yet.

- [ ] Confirm the firm inbox that should receive enquiries (default seed uses `info@…`)
- [ ] Spot-check “Send Enquiry” from a real device/browser on the live site
- [ ] (Optional later) If you want forms submitted without opening a mail app, decide on a provider (Resend, SES, etc.) — that is a small follow-up build

---

## 5. Content & legal sign-off

Do **not** treat placeholders as launch-ready:

- [ ] **Privacy Policy / Terms & Conditions / Disclaimer** — firm legal review of draft templates
- [ ] **Notable Matters** — Bar Council advertising rules; approve real matter text before publishing
- [ ] Replace placeholder **testimonials** and **client names/logos** with permissioned real content (via admin)
- [ ] Replace placeholder **gallery** images with real photos (via admin)
- [ ] (Optional) Hindi CMS copy for people/insights — currently UI chrome + priority pages are bilingual; CMS bodies stay English until you add translations

---

## 6. Training & support window

- [ ] Schedule **admin training session** (attendees + date)
- [ ] Confirm who will own day-to-day content updates
- [ ] Confirm **support contact channel** (email/WhatsApp) for the 6-month premium window
- [ ] Record **support start date** = production go-live day  
  - Template note is in [`PHASE_6_DEPLOYMENT.md`](./PHASE_6_DEPLOYMENT.md#6-month-premium-support)

---

## 7. Launch smoke checklist (after deploy)

Run once the site is on the VPS with real DNS/TLS:

- [ ] `https://www…/en` and `/hi` load; language toggle works
- [ ] `https://admin…/login` works; people/insights/settings editable
- [ ] Uploaded photo appears on the public site
- [ ] `https://www…/sitemap.xml` and `/robots.txt` return 200
- [ ] Contact mailto opens with the correct firm email
- [ ] Neon backups / PITR enabled in Neon console (plan-dependent)

---

## Already done (for reference)

- Neon connected; schema migrated; seed + admin login working locally  
- Phases 0–5 code complete (monorepo: `apps/api`, `apps/web`, `apps/admin`)  
- Deploy templates + runbook + admin user guide written — ready when hosting/DNS are ready  

Older Phase 0 pending notes: [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md) (superseded by this file for go-live tracking).
