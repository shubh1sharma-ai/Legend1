# Indo Legal Services — Website

Next.js (App Router, TypeScript, Tailwind CSS v4) rebuild of the Indo Legal Services marketing site.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Structure

- `src/app/` — routes: home, `about`, `practice-areas` (+ `[slug]`), `people` (+ `[slug]`), `insights`, `careers`, `contact`
- `src/lib/data/` — content as typed data (`practice-areas.ts`, `people.ts`, `insights.ts`, `careers.ts`, `site.ts`, `nav.ts`) — edit these to update site copy without touching page markup
- `src/components/` — shared UI (`ui/` layout primitives, `layout/` header & footer, cards)

## Content still needed from the firm

- **Photography** — the site currently ships without lawyer photos or office imagery; `PersonCard`/person pages fall back to initials avatars.
- **Insights** — `src/lib/data/insights.ts` holds placeholder article teasers; replace with real published articles.
- **Testimonials** — intentionally left out of this rebuild (no verified quote text was available to carry over from the old site); add a testimonials section once the firm supplies attributable quotes.
- **Associate bios** — several team members in `people.ts` only have a name and title; expand as bios become available.
