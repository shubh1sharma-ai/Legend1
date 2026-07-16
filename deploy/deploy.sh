#!/usr/bin/env bash
# Production update script for the ILS monorepo.
# Run on the VPS from the repo root as the deploy user.
#
# Usage:
#   chmod +x deploy/deploy.sh
#   ./deploy/deploy.sh
#
# Prerequisites: Node 20+, npm, PM2, git; env files already in place under apps/*/.env.local

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Pulling latest"
git pull --ff-only

echo "==> Installing dependencies"
npm run install:all

echo "==> Generating Prisma client + applying migrations"
cd apps/api
# Prefer standard migrate deploy when :5432 is open; fall back to neon helper if needed.
if npm run db:deploy; then
  echo "Migrations applied via db:deploy"
else
  echo "db:deploy failed — trying db:migrate:neon"
  npm run db:migrate:neon
fi
cd "$ROOT"

echo "==> Building apps"
npm run build:api
npm run build:web
npm run build:admin

echo "==> Restarting PM2 processes"
if command -v pm2 >/dev/null 2>&1; then
  pm2 restart ecosystem.config.cjs --update-env 2>/dev/null \
    || pm2 restart deploy/ecosystem.config.cjs --update-env 2>/dev/null \
    || pm2 restart all
  pm2 save
else
  echo "PM2 not found — start processes manually (see docs/PHASE_6_DEPLOYMENT.md)"
fi

echo "==> Done"
echo "Smoke-check: public site, /api/health, admin login"
