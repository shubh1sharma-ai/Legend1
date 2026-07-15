# Pending Items Carried Over From Phase 0

> Progress update (2026-07-16): Neon is connected, schema migrated, content seeded, and Phase 2 admin was end-to-end verified. Remaining items below are no longer blocking coding — they're follow-ups / ops polish.

## 1. Neon project & credentials — ✅ Done

- [x] Neon project connected (`ep-calm-rain-adliicds`, us-east-1)
- [x] `.env.local` created (git-ignored) with pooled + direct URLs
- [x] App uses `@prisma/adapter-neon` over WebSockets (port 443) because outbound TCP `:5432` is blocked on this network
- [x] First migration applied via `npm run db:migrate:neon`
- [x] Seed completed (`npm run db:seed`) — people, insights, SUPER_ADMIN

> **Security:** The Neon password was pasted in chat. Rotate it in the Neon console when convenient, and update `.env.local`.

## 2. First migration + seed — ✅ Done

- [x] `.env.local` filled from `.env.local.example`
- [x] Tables created
- [x] Seed loaded existing people/insights + first admin login
- [x] Admin list + public pages verified against live Neon data

### How to run locally going forward

```bash
# macOS TLS trust (if needed once per shell)
security find-certificate -a -p \
  /System/Library/Keychains/SystemRootCertificates.keychain \
  /Library/Keychains/System.keychain > /tmp/system-roots.pem
export NODE_EXTRA_CA_CERTS=/tmp/system-roots.pem

npm run db:migrate:neon   # apply SQL via WebSocket when :5432 is blocked
npm run db:seed
npm run dev
```

Sign in at `/admin/login` with the `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` from your `.env.local`.

## 3. VPS hosting details

- [ ] Confirm which VPS provider (DigitalOcean, AWS EC2, Hostinger, etc.) and OS
- [ ] Once confirmed, I'll write exact provisioning steps: Node version, PM2/systemd service file, Nginx reverse proxy + TLS config, firewall rules, deployment script
- [ ] On the VPS, confirm whether outbound Postgres `:5432` is open (if yes, standard `npm run db:migrate` works; if not, keep the WebSocket migrate helper)

## 4. Legal / compliance review (flagging now, addressing later)

Two content areas need your sign-off before they go live with real content, not placeholders:

- **Privacy Policy / Terms & Conditions / Disclaimer** (Phase 1) — draft templates need firm review before treating as final.
- **Notable Matters / Case Studies** (Phase 1) — Bar Council advertising rules are strict; review before real matter details go up.

Nothing blocks building on these pages — this is a reminder that placeholder content ≠ launch-ready content for these sections.
