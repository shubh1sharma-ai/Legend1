# Page-by-page QA prompt (public site + Back Office)

Copy everything below the line into Claude (or another reviewer) with your live URLs filled in.

---

You are doing a **production QA pass** for **Indo Legal Services** — a Next.js public site + separate **Back Office (BO) admin** + Node API (not Sanity.io).

## URLs (fill in)

| Surface | URL |
|---------|-----|
| Public site (EN) | https://legend1-ljym.vercel.app/en |
| Public site (HI) | https://legend1-ljym.vercel.app/hi |
| Back Office login | https://legend1-ck7y.vercel.app/login |
| API health | https://legend1-phi.vercel.app/api/health |

## BO credentials

Use the team’s admin email and password (`ADMIN_SEED_*` on the API in Vercel). Do not share secrets in the report.

## Rules

1. Check **every public route** below on **mobile width (~390px)** and **desktop (~1280px)**.
2. For each CMS-driven block, change a value in **BO → save → wait up to 60 seconds → hard refresh** and confirm the public site updated.
3. Flag **layout bugs** (text one letter per line, overflow, broken images, 404, wrong copy).
4. Output a table: **Page | Pass/Fail | Issue | BO screen to fix | Screenshot note**.

## Public pages to check

- `/en` — Home: hero copy readable full width; client marquee loops; metrics; team; insights; footer logo + firm description (no vertical letter stacks).
- `/en/about`, `/en/people`, `/en/people/[slug]` — bios, credentials, contact (person vs firm fallback).
- `/en/practice-areas`, `/en/practice-areas/[slug]`
- `/en/insights`, `/en/insights/[slug]` — plain and HTML body alignment.
- `/en/clients`, `/en/testimonials`, `/en/notable-matters`, `/en/gallery`, `/en/careers`, `/en/contact`
- Legal: `/en/privacy-policy`, `/en/terms-and-conditions`, `/en/disclaimer`
- Repeat spot-check on `/hi` for nav labels and one inner page.

## Back Office screens to check

- Login / session / logout
- **Settings** — phone, email, address (reflects header, footer, contact, people fallback)
- **Homepage** — hero tagline & subheading (must not paste line breaks mid-sentence)
- **People** — photo, credentials, email, phone; verify on public profile
- **Metrics** — list + **Edit** (must load, not 404)
- **Clients** — logo upload → homepage marquee within 60s
- **Insights** — rich text alignment on publish
- **Gallery**, **Testimonials**, **Careers**, **Users** (if used)

## Infra checks

- API has Vercel Blob for uploads (`BLOB_READ_WRITE_TOKEN`).
- Web + Admin env: `NEXT_PUBLIC_API_URL` = API origin (no trailing slash).
- After deploy: `npx prisma migrate deploy` run against production DB.

## Deliverable

1. Executive summary (ship / no-ship).
2. P0/P1/P2 issue list with repro steps.
3. BO checklist of content still using bad copy (e.g. old hero subheading with hard line breaks).