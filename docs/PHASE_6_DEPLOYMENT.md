# Phase 6 — Deployment, training & handoff

> **Status:** Engineering handoff pack complete (2026-07-17).  
> Live cutover waits on items in [`PENDING.md`](./PENDING.md) (VPS, DNS, secrets, content sign-off).

## Architecture (production)

```text
Internet
   │
   ├─ https://www.example.com     → Nginx → apps/web   (:3000)
   ├─ https://admin.example.com   → Nginx → apps/admin (:3001)
   └─ https://api.example.com     → Nginx → apps/api   (:4000)
                                              │
                                              ├─ Neon Postgres
                                              └─ storage/uploads/  (local disk)
```

Templates live in `/deploy`:

| File | Purpose |
| --- | --- |
| `deploy/ecosystem.config.cjs` | PM2 process definitions |
| `deploy/nginx.conf.example` | Nginx reverse proxy |
| `deploy/deploy.sh` | Pull → migrate → build → restart |

---

## 1. Server prerequisites

- Ubuntu 22.04/24.04 LTS (or equivalent)
- Node.js **20+**
- Nginx
- PM2 (`npm i -g pm2`)
- Git
- Certbot (`python3-certbot-nginx`)
- Firewall: allow `22`, `80`, `443`; keep Node ports (`3000/3001/4000`) bound to localhost only

```bash
# Example Node install (NodeSource / nvm — pick one approach)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx
sudo npm i -g pm2
```

---

## 2. First-time deploy

```bash
sudo mkdir -p /var/www/ils-website
sudo chown "$USER":"$USER" /var/www/ils-website
cd /var/www/ils-website
git clone <YOUR_REPO_URL> .

# Env files (never commit)
cp apps/api/.env.local.example apps/api/.env.local
cp apps/web/.env.local.example apps/web/.env.local
cp apps/admin/.env.local.example apps/admin/.env.local
# Edit all three with production values (see §3)

npm run install:all

cd apps/api
npm run db:deploy          # or: npm run db:migrate:neon
npm run db:seed            # first time only — creates SUPER_ADMIN
cd ../..

npm run build:api
npm run build:web
npm run build:admin

# Edit deploy/ecosystem.config.cjs ROOT path if needed
pm2 start deploy/ecosystem.config.cjs
pm2 save
pm2 startup                # follow the printed systemd command
```

Nginx:

```bash
sudo cp deploy/nginx.conf.example /etc/nginx/sites-available/ils
sudo nano /etc/nginx/sites-available/ils   # set real hostnames
sudo ln -sf /etc/nginx/sites-available/ils /etc/nginx/sites-enabled/ils
sudo nginx -t && sudo systemctl reload nginx

# After DNS points here:
sudo certbot --nginx \
  -d www.example.com -d example.com \
  -d admin.example.com -d api.example.com
```

---

## 3. Production environment variables

### `apps/api/.env.local`

| Variable | Notes |
| --- | --- |
| `PORT` | `4000` |
| `DATABASE_URL` | Neon **pooled** URL |
| `DIRECT_URL` | Neon **direct** URL (migrations) |
| `AUTH_SECRET` | Long random string — **new for production** |
| `UPLOADS_DIR` | Absolute path preferred, e.g. `/var/www/ils-website/apps/api/storage/uploads` |
| `CORS_ORIGINS` | `https://www.example.com,https://admin.example.com` |
| `ADMIN_SEED_*` | First login only; rotate after seed |

### `apps/web/.env.local`

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://api.example.com` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.example.com` |

### `apps/admin/.env.local`

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://api.example.com` |

Rebuild web/admin after changing any `NEXT_PUBLIC_*` value.

---

## 4. Updates (after go-live)

```bash
cd /var/www/ils-website
./deploy/deploy.sh
```

Or manually: `git pull` → `install:all` → migrate → build → `pm2 restart`.

---

## 5. Backups

| Asset | How |
| --- | --- |
| **Database** | Enable Neon PITR / backups in the Neon console (plan-dependent). Export SQL periodically if required. |
| **Uploads** | Backup `apps/api/storage/uploads` (rsync/cron to offsite). This is not in git. |
| **Env files** | Keep encrypted offline copies of production `.env.local` files. |
| **Code** | Git remote is the source of truth. |

Suggested weekly cron (uploads only):

```bash
# Example — adjust paths
0 3 * * 0 rsync -a /var/www/ils-website/apps/api/storage/uploads/ /backups/ils-uploads/
```

---

## 6. DNS / SSL / email verification

Checklist (also mirrored in [`PENDING.md`](./PENDING.md)):

1. DNS A/AAAA records → VPS  
2. Certbot succeeds for web, admin, API hosts  
3. `curl -I https://api.example.com/api/health` → 200  
4. Public site loads `/en` and `/hi`  
5. Admin login works over HTTPS  
6. Contact form opens mail to the correct firm address (`mailto:`)  
7. `/sitemap.xml` and `/robots.txt` return 200 with production URLs  

---

## 7. Training

- **User guide:** [`ADMIN_USER_GUIDE.md`](./ADMIN_USER_GUIDE.md)  
- **Session:** walk through login, People, Insights, Site & Homepage, Metrics, Careers, Testimonials, Clients, Gallery, Admin Users  
- Schedule and attendees are listed under [`PENDING.md`](./PENDING.md) §6  

---

## 8. 6-month premium support

| Field | Value |
| --- | --- |
| Duration | 6 months from production go-live |
| Start date | _fill on launch day_ → see [`PENDING.md`](./PENDING.md) |
| Included (typical) | Bug fixes for shipped features, deploy assistance, minor content-model help |
| Not included | Large new features outside the Professional Plus scope (unless agreed) |
| Channel | _confirm with firm_ |

When live, add a one-line note here or in the decision log:

> Support window: **YYYY-MM-DD → YYYY-MM-DD**. Contact: …

---

## 9. Rollback sketch

1. `git log -5 --oneline` → note previous good SHA  
2. `git checkout <good-sha>`  
3. Rebuild + `pm2 restart`  
4. If a migration was applied, restore Neon from backup / PITR before restarting (coordinate carefully)  
