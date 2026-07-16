# Phase 5 — SEO, Performance & Security

> **Status:** Complete (2026-07-17). Checklist items implemented across `apps/web`, `apps/admin`, and `apps/api`.

## SEO

| Deliverable | Location |
| --- | --- |
| `metadataBase`, default OG/Twitter | `apps/web/src/app/layout.tsx` |
| Per-page OG / Twitter / canonical / hreflang | `apps/web/src/lib/seo/metadata.ts` + key pages |
| Default OG image | `apps/web/src/app/opengraph-image.tsx` |
| `sitemap.xml` | `apps/web/src/app/sitemap.ts` (en + hi, static + dynamic) |
| `robots.txt` | `apps/web/src/app/robots.ts` |
| JSON-LD Organization / LegalService | `[lang]/layout.tsx` |
| JSON-LD Article | insights detail |
| JSON-LD JobPosting | careers |

Set `NEXT_PUBLIC_SITE_URL` in `apps/web/.env.local` for production absolute URLs.

## Performance

- Fonts use `display: "swap"`
- Public CMS pages use `revalidate = 60` instead of `force-dynamic`
- API fetches use `next: { revalidate: 60 }`
- Raster uploads go through `next/image` optimization; SVGs stay `unoptimized`

## Security

| Layer | Hardening |
| --- | --- |
| Web | Security headers via `next.config.ts` |
| Admin | Same + `X-Robots-Tag: noindex, nofollow` |
| API | `X-Powered-By` disabled, security headers, login rate limit (20 / 15 min / IP) |
| Contact | Honeypot field (`company_website`) on mailto form |

## Follow-ups (Phase 6 / later)

- Turnstile/CAPTCHA when contact moves off `mailto:` to server delivery
- Move admin JWT from `localStorage` to httpOnly cookies if threat model requires it
- Stricter Content-Security-Policy once nonce wiring is in place
