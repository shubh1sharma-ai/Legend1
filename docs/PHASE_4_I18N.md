# Phase 4 — English / Hindi

> **Status:** Complete (2026-07-17) for routing, toggle, preference cookie, hreflang, and priority-page copy.

## Approach

| Decision | Choice |
| --- | --- |
| Routing | Always-prefixed locales: `/en/...` and `/hi/...` |
| Entry | `src/proxy.ts` redirects bare paths using `ils_locale` cookie, then `Accept-Language` |
| UI copy | Server dictionaries in `apps/web/src/lib/i18n/dictionaries/{en,hi}.json` |
| CMS content | People / insights / metrics stay language-agnostic for now (English body on both locales); homepage hero/differentiators use the Hindi dictionary on `/hi` |
| Practice areas | Names + summaries localized via dictionary; longer overview text remains English until bilingual CMS |

## Key files

- `apps/web/src/proxy.ts` — locale redirect + cookie
- `apps/web/src/app/[lang]/layout.tsx` — chrome, nav, `hreflang` alternates
- `apps/web/src/lib/i18n/*` — config, paths, dictionaries, nav helpers
- `apps/web/src/components/layout/LanguageToggle.tsx`

## Local check

```bash
cd apps/web && npm run dev
# open http://localhost:3000 → redirects to /en or /hi
# toggle EN / हिं in the header
```

Set `NEXT_PUBLIC_SITE_URL` in `apps/web/.env.local` for correct absolute alternate URLs in production.

## Follow-ups (not blocking Phase 4 exit)

- Bilingual fields (or translation rows) in Prisma for homepage / people / insights
- Admin UI to edit Hindi CMS copy
- Full Hindi legal-page bodies (currently chrome only)
