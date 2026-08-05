# Design — Indo Legal Services

A locked design system for this repo. Every page redesign reads this file before
emitting code. Do not regenerate it per page — extend or amend it when the system
needs to grow. Where this file and the Hallmark references disagree, **this file wins.**

Two apps share one system: `apps/web` (public, bilingual) and `apps/admin` (CMS).
They are separate Next.js builds with separate `package.json` files and no shared
package, so the token block is **duplicated verbatim** into each app's `globals.css`
from the canonical [`tokens.css`](./tokens.css) at this root. If you change a token,
change it in all three places or the two apps drift.

## Genre

**editorial.** Not modern-minimal, not atmospheric. The firm publishes; the site
should read like something it printed. Hairlines instead of card borders, asymmetric
columns, generous whitespace, restraint over decoration.

## Macrostructure families

Pages within a family share the family's shape. They vary only in component
archetype. Do **not** pick a new macrostructure per route — that is exactly the
split-personality failure this file exists to prevent.

- **Marketing pages** → **10 · Specimen**
  Huge Fraunces display, asymmetric spans, hairline section rules, typographic CTAs.
  Routes: `/`, `/about`, `/contact`, `/careers`, `/clients`, `/testimonials`.
  Varies on: hero archetype, whether the dark fold appears, stat strip presence.

  *Deviation from stock Specimen:* stock Specimen uses numbered left-margin labels
  (`01 — PRACTICE.`) beside the heading. Slop-test gate 54 bans the eyebrow-left /
  heading-right pattern outright. **Section heads here are stacked single-column,
  and eyebrows are capped at two per page.** The existing site put an eyebrow on
  every section; that is a large part of why it read as templated.

- **Browse / index pages** → **13 · Index-First**
  The list *is* the page. Hairline-ruled rows, no hero image, no narrative preamble
  beyond one short paragraph. Routes: `/practice-areas`, `/people`, `/insights`,
  `/notable-matters`.
  Varies on: row density, whether a category filter rail appears.

- **Long content pages** → **02 · Long Document**
  Single column at `--measure`, 1.65 line-height, section heads emerging inline from
  the prose, no reveals. Routes: `/practice-areas/[slug]`, `/people/[slug]`,
  `/insights/[slug]`, `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`.
  Varies on: presence of a sticky margin rail (contents / credentials / share).

- **Visual pages** → **08 · Photographic**
  Full-bleed image bands alternating with narrow text bands. Route: `/gallery`.
  Because there is no real photography yet, this family renders labelled
  aspect-ratio slots until images are uploaded — never AI stock, never a grey void.

- **App pages** → **05 · Workbench**
  Function carries the page. Small functional headings, dense tables, no display
  type above `--text-3xl`, no enrichment. All of `apps/admin`.

## Theme

Canonical values live in [`tokens.css`](./tokens.css). The load-bearing ones:

| Token | Value | Checked against |
| --- | --- | --- |
| `--color-paper` | `oklch(95.5% 0.018 82)` | — warm parchment |
| `--color-paper-2` | `oklch(92.5% 0.022 78)` | — banded sections |
| `--color-ink` | `oklch(24% 0.014 190)` | 15.3:1 on paper |
| `--color-ink-2` | `oklch(46% 0.016 185)` | 6.6:1 on paper |
| `--color-ink-3` | `oklch(53.5% 0.015 183)` | 4.8:1 on paper |
| `--color-rule` | `oklch(84% 0.018 80)` | 1.4:1 — visible, not loud |
| `--color-accent` | `oklch(52% 0.1 189)` | white on it 4.9:1 |
| `--color-accent-deep` | `oklch(45% 0.095 190)` | 6.5:1 on paper (accent **text**) |
| `--color-accent-lift` | `oklch(72% 0.115 188)` | 7.6:1 on ground (accent on **dark**) |
| `--color-ground` | `oklch(20.5% 0.014 192)` | — |
| `--color-focus` | `oklch(62% 0.15 225)` | 3.2:1 paper · 5.3:1 ground |

**Accent discipline.** Teal is a landmark, not a surface. Budget: **≤5% of any
viewport.** Concretely — one primary CTA per fold, active nav state, focus rings,
the rule under a section head, `<mark>` bands. Never a teal section background,
never a teal card grid, never teal body text (use `--color-accent-deep` if accent
text is genuinely needed).

**Three accent tokens, three jobs.** Getting these confused is the most likely way
to break contrast:
- `--color-accent` — **fills only.** Buttons, active pills. Text on it is `--color-accent-ink`.
- `--color-accent-deep` — **text on light.** Links, `hover:` states on paper.
- `--color-accent-lift` — **anything on `--color-ground`.** The mid teal fails AA on dark.

## Typography

- **Display:** Playfair Display, weights 500–800, tracking `-0.018em`.
  **Roman only — never italic.** Italic headers are a global Hallmark ban and one of
  the most reliable AI tells. Bold, authoritative main stems with high legibility across
  all display sizes on light/parchment surfaces.
- **Body:** IBM Plex Sans, 400. Bold (600) for emphasis only.
- **Outlier:** IBM Plex Mono. **Two slots only:** tabular figures (metrics, years,
  admin table numerics) and small tracked labels. Reaching for it a third time makes
  it a third body font, which is slop.
- **Devanagari:** IBM Plex Sans Devanagari, scoped `:lang(hi)`. This is a script
  fallback within the Plex superfamily, not a fourth family.
- Type scale: **major third (1.25)** from 16px. Display caps at `5.25rem`.
- Measure: `--measure` (65ch) for prose, `--measure-tight` (46ch) for ledes.
- Tabular numerics (`font-variant-numeric: tabular-nums`) on every figure, date,
  year and count. Real typographic punctuation — `“ ” — …` — never `"` or `--`.

### Hero headline sizing

Match size to copy length, per Hallmark's brackets. The hero copy is CMS-editable,
so this is enforced in code, not by discipline:

| Rendered length | Size |
| --- | --- |
| ≤ 50 chars | `--text-display` |
| 51–90 chars | `--text-display-s` |
| > 90 chars | `--text-3xl`, tighter leading |

## Spacing

4-point named scale in `tokens.css`. Pages use named tokens (`var(--space-lg)`)
or the Tailwind utilities generated from them — **never raw px, never arbitrary
values like `p-[27px]`.** Section rhythm is deliberately uneven: `--space-3xl`
above a section head, `--space-2xl` below it. Equal padding everywhere reads flat.

## Motion

- Easings: `--ease-out` `cubic-bezier(.16,1,.3,1)` (enter), `--ease-in` (exit),
  `--ease-in-out` (toggles). The browser default `ease` is banned.
- Durations: `--dur-micro` 120ms · `--dur-short` 220ms · `--dur-long` 420ms.
  Exits run at ~75% of the enter.
- **Only `transform` and `opacity` are animated.** Never width/height/top/left.

**Three primitives for the whole system. There is no fourth.**

1. `reveal` — fade + 8px rise, once, on IntersectionObserver. Staggered by
   `--i` in CSS, never by JS timers.
2. `rule-draw` — hairlines scale in from the left (`scaleX`), `transform-origin: left`.
3. `mark-drift` — the hero mark's 3D planes respond to pointer position. **Hero only,
   one instance per site.**

**Banned:** scroll-linked parallax (Hallmark `motion.md` bans it), bounce/elastic
easing, infinite loops other than functional loaders, hover-lift on every card,
custom cursors, `will-change` applied across a class.

**Reduced motion:** `prefers-reduced-motion: reduce` collapses all spatial motion to
a ≤150ms opacity fade, and `mark-drift` stops entirely. Functional motion (skeletons,
progress) keeps running, slower.

## Microinteractions stance

- **Silent success.** A save that worked shows the saved state; it does not throw
  confetti. Toasts are for things the user cannot otherwise see.
- **Destructive actions get a real dialog**, not `window.confirm`, and the confirm
  button names the object being destroyed.
- Hover tooltips delay 800ms; focus tooltips 0ms.
- **`:focus-visible` on everything interactive**, ≥3:1, and **never animated** — the
  ring must appear instantly.
- Every interactive component ships all 8 states: default · hover · focus-visible ·
  active · disabled · loading · error · success.

## CTA voice

- **Primary** — `--color-accent` fill, `--color-accent-ink` text, `--radius-card`
  (2px, near-square), `--space-sm` / `--space-lg` padding. Verb-first, ≤3 words.
- **Secondary** — hairline outline, no fill, ink text.
- **Tertiary** — typographic link: word + `→`, 1px underline that thickens on hover.
  This is the Specimen family's default CTA and should outnumber filled buttons.
- Copy is a **verb**. "Speak to our team", not "Learn more". Never "Get started",
  never "Discover", never a gerund.

## Iconography

Hand-drawn inline SVG on a **24px grid, 1.5px stroke, `currentColor`, round caps**.
One shared `Icon` component per app. **No emoji anywhere** — not in UI, not in copy,
not in admin labels, not in commit-adjacent strings. No icon libraries.

## Imagery + placeholders

No stock photography, no AI-generated imagery, ever. Where a CMS image is absent:

- **Person without `photoUrl`** → monogram tile: initials in Fraunces on a
  sage/teal duotone ground, deterministic per slug.
- **Insight without `coverImageUrl`** → a geometric mark generated from a hash of
  the slug, drawn from the logo's block vocabulary.
- **Empty gallery** → labelled aspect-ratio slots reading "Image to supply".
- **Client without `logoUrl`** → the client name set in the display face, ruled.

## Honest copy

**No invented facts.** The stat strip renders from `SiteMetric` rows only; zero rows
means the section does not render. Do not reintroduce hardcoded fallback metrics —
the ones removed from `apps/web/src/app/[lang]/page.tsx` ("5 Courts & Tribunals",
"1 Office, Pan-India Reach") were fabricated. Same rule for testimonials, client
logos, and matter counts: real, or absent.

## Per-page allowances

- Marketing pages **may** use enrichment — Tier-A CSS art and Tier-B hand-built SVG
  only. No Lottie, no WebGL, no generated stills.
- App pages **must not** use enrichment. Function carries the page.
- Content pages: typography only.

## What pages MUST share

- The wordmark lockup and the logo mark.
- The accent colour and its ≤5% placement budget.
- Cormorant Garamond display + IBM Plex Sans body + IBM Plex Mono outlier.
- The CTA voice — shape, radius, padding rhythm, verb-first copy.
- Hairline rules as the divider language. **Card borders are not the divider
  language**; a bordered box inside a bordered box (card-in-card) is banned.
- Focus ring treatment.

## What pages MAY differ on

- Macrostructure, but only within the family declared for that page type.
- Hero archetype within the family's allowance.
- Enrichment, on marketing pages only, Tier A or B.
- Row density and filter presence on Index-First pages.

## Localisation

`/en` and `/hi`, resolved by `apps/web/src/proxy.ts`. Every new string goes in
`src/lib/i18n/dictionaries/en.json` **and** `hi.json`. Hindi values that have not yet
been translated carry the English text with a `TODO(hi)` marker in the key's sibling
`_todo` list, so they are greppable. Never hardcode a user-facing string in a
component — the existing dictionary indirection is load-bearing.

Hindi sets in IBM Plex Sans Devanagari at a slightly larger optical size
(`:lang(hi) { font-size: 1.04em }` on body copy) because Devanagari's x-height runs
short against Latin at the same nominal size.

## Accessibility floor

- Contrast pairs above are checked, not eyeballed. Re-check on any lightness change.
- Hit targets ≥44×44px below 40rem.
- `html`/`body` get `overflow-x: clip` — never `hidden`, which breaks `position: sticky`.
- Image-bearing grid tracks use `minmax(0, 1fr)`, never bare `1fr`.
- No two-line clickable text on buttons, nav links, or CTAs at any width.
- Display headers wrap inside long words: `overflow-wrap: anywhere; min-width: 0`.
- Verified at 320 / 375 / 414 / 768px. This is a floor, not an aspiration.

## Exports

See [`tokens.css`](./tokens.css) for the canonical CSS custom-property block. Both
apps consume it through a Tailwind v4 `@theme inline` mapping in their own
`globals.css`, which is what makes `bg-paper`, `text-ink-2`, `font-display`, and
`ease-out` available as utilities.

The Tailwind v4 bridge, in both apps:

```css
@import "tailwindcss";

:root { /* … the tokens.css block, verbatim … */ }

@theme inline {
  --color-paper: var(--color-paper);
  --color-ink: var(--color-ink);
  --color-accent: var(--color-accent);
  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --font-outlier: var(--font-outlier);
  --ease-out: var(--ease-out);
  /* … one line per token … */
}
```
