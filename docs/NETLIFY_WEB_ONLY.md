# Deploy public UI only (Netlify)

Deploy **`apps/web`** — no admin, no API required for the site to **load**.  
Without a live API, CMS sections (people, insights, metrics, testimonials) stay empty; contact info and copy use built-in defaults.

## One-time setup

1. Open [Netlify](https://app.netlify.com) → **Add new site** → **Import an existing project** → **GitHub**.
2. Choose repo **`Shubhkaushik23/ILS-Website`**.
3. Use these settings:

   | Setting | Value |
   | --- | --- |
   | **Branch to deploy** | `feat/attorna-demo7-ui` |
   | **Base directory** | `apps/web` |
   | **Build command** | `npm run build` (from `netlify.toml`) |
   | **Publish directory** | **Leave empty** — do *not* use `apps/web` or `.` (breaks the Next.js plugin) |

4. **Environment variables** → **Add**:

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://YOUR-SITE-NAME.netlify.app` *(use your real Netlify URL after first deploy, then trigger **Redeploy**)* |

   Optional — only if you already host the API somewhere:

   | Key | Value |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | `https://your-api-host.com` |

5. **Deploy site**.

6. Open **`https://YOUR-SITE-NAME.netlify.app/en`** (English UI). Root `/` redirects to `/en` or `/hi`.

## Updates

Push to **`feat/attorna-demo7-ui`** → Netlify rebuilds automatically.

## Later: live CMS data

Point `NEXT_PUBLIC_API_URL` at your API and set API `CORS_ORIGINS` to your Netlify URL. Not required to preview the new UI.
