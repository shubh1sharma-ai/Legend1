# Phase 3 — Advanced Admin Content

> **Status:** Complete (2026-07-16). Built on the three-app monorepo (`apps/api`, `apps/web`, `apps/admin`).

## What shipped

| Area | Admin UI | Public API | Public pages |
| --- | --- | --- | --- |
| Site settings | `/settings` | `GET /api/settings` | Header, Footer, Contact, Careers mailto |
| Homepage | `/settings` (lower section) | `GET /api/homepage` | Home hero, CTAs, differentiators |
| Metrics | `/metrics` | `GET /api/metrics` | Home stats strip |
| Careers | `/careers` | `GET /api/jobs` | `/careers` |
| Testimonials | `/testimonials` | `GET /api/testimonials` | `/testimonials` |
| Clients | `/clients` | `GET /api/clients` | `/clients` (+ sectors from settings) |
| Gallery | `/gallery` | `GET /api/gallery` | `/gallery` |

Admin mutations live under `/api/admin/*` (Bearer JWT), same pattern as People/Insights.

## Schema notes

- `Client.sector` and `SiteSettings.sectorsServed` added in migration `20260716203000_phase3_client_sector`.
- Seed upserts settings/homepage/metrics/jobs; creates placeholder testimonials/clients/gallery only when empty.

## Local verify

```bash
cd apps/api
export NODE_EXTRA_CA_CERTS=/tmp/system-roots.pem   # if needed
npm run db:migrate:neon
npm run db:seed
npm run dev

# other terminals
cd apps/web && npm run dev
cd apps/admin && npm run dev
```
