# Photo enhancement bundle (ILS public website)

This folder contains **only** the changes for adding stock photography to `apps/web` (commit `7039297` vs `73f3361`).

It is **not** a runnable app by itself — copy these paths into your full **ILS-Website** monorepo.

## Location on your Mac

```
/Users/shubhsharma/Documents/Github/ILS-Website/photo-website-changes/
```

## How to apply to the main project

From the **ILS-Website** repo root:

```bash
cd /Users/shubhsharma/Documents/Github/ILS-Website
cp -R photo-website-changes/apps/web/* apps/web/
```

Then:

```bash
cd apps/web
npm run build
```

## Contents

| Path | Purpose |
|------|---------|
| `apps/web/public/images/*.jpg` | 12 Unsplash stock images (local assets) |
| `apps/web/src/lib/site-images.ts` | Image paths, alt text, license URLs |
| `apps/web/src/components/media/SitePhoto.tsx` | Dark scrim backdrop helper |
| `apps/web/src/components/layout/PageHeader.tsx` | Optional header background photo |
| `apps/web/src/components/attorna/FeatureTile.tsx` | How-we-work icons + card backgrounds |
| `apps/web/src/components/attorna/PracticeAreaTile.tsx` | Practice area card images |
| `apps/web/src/components/attorna/ConsultationBand.tsx` | CTA band background |
| `apps/web/src/app/[lang]/page.tsx` | Home: about panel + how-we-work section |
| `apps/web/src/app/[lang]/about/page.tsx` | About header photo |
| `apps/web/src/app/[lang]/contact/page.tsx` | Contact header photo |
| `apps/web/src/app/[lang]/gallery/page.tsx` | Gallery fallbacks + header |
| `apps/web/src/app/[lang]/insights/page.tsx` | Insights header photo |
| `apps/web/src/app/[lang]/practice-areas/page.tsx` | Practice index header |
| `apps/web/src/app/[lang]/practice-areas/[slug]/page.tsx` | Per-area header photo |

**Not included:** hero right column still uses **HeroMark only** (no hero photo).

## Licenses

Images are from [Unsplash License](https://unsplash.com/license). See `creditUrl` in `site-images.ts`.

## Zip for sharing

```bash
cd /Users/shubhsharma/Documents/Github/ILS-Website
zip -r photo-website-changes.zip photo-website-changes
```
