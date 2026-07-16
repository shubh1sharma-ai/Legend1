# ILS Admin — short user guide

For editors and firm staff managing the public website.  
Admin URL (local): `http://localhost:3001` · Production: `https://admin.<your-domain>` (see [`PENDING.md`](./PENDING.md)).

---

## 1. Sign in

1. Open the admin URL → **Log in**
2. Use the email/password provided by your SUPER_ADMIN
3. You stay signed in until you log out or the session expires (~7 days)

**Roles**

| Role | Can |
| --- | --- |
| `EDITOR` | Manage content (people, insights, settings, careers, etc.) |
| `SUPER_ADMIN` | Everything EDITOR can do **plus** create/remove admin users |

---

## 2. Dashboard

Shows counts for people, insights, jobs, testimonials, clients, and gallery. Click a card to jump to that section.

---

## 3. Site & Homepage

**Site settings**

- Phone, email, office address, hours  
- Social links  
- Sectors served (shown on the Clients page)

**Homepage**

- Hero tagline / subheading  
- Primary & secondary CTA labels and links  
- Differentiators (one block per blank line: `Title|Body`)

Changes appear on the public site within about a minute (cached ~60s).

---

## 4. Metrics

Homepage number strip (e.g. “13+ Years of Practice”).

- **Key** — unique id (`years`, `practice-areas`, …)  
- **Value** — what visitors see (`13+`)  
- **Label** — caption under the number  
- **Display order** — left-to-right sort  

---

## 5. People (lawyers & team)

1. **People** → **Add person**  
2. Fill name, slug (URL piece, e.g. `ashutosh-gupta`), title, group  
3. Bio = one paragraph per line; credentials = comma-separated  
4. Optional photo upload  
5. Save → profile appears at `/people/<slug>`

Edit or delete from the list. Deleting removes the public profile and photo file.

---

## 6. Insights (articles)

1. **Insights** → **Add article**  
2. Title, slug, category, summary, full body  
3. Optional cover image  
4. Check **Published** to show on the public site (leave unchecked for draft)  
5. Save  

Use **Publish** toggle / edit later to unpublish without deleting.

---

## 7. Careers

Add openings with title, slug, type (Full-time…), location, summary.  
Uncheck **Active** to hide from the public Careers page without deleting.

Visitors apply via email to the firm address from Site settings.

---

## 8. Testimonials

Author name, title, quote; optional rating and photo.  
Only publish quotes you have **permission** to display.

---

## 9. Clients

Name, sector, optional website, **logo required** for new clients.  
Only list clients who have agreed to be named.

Sectors chips on the public Clients page come from **Site settings → Sectors served**.

---

## 10. Gallery

Upload images with caption / category (Office, Team, Events…).  
Replace placeholder tiles before launch.

---

## 11. Admin Users (SUPER_ADMIN only)

- Create EDITOR or SUPER_ADMIN accounts  
- Password must be at least 8 characters  
- You cannot delete your own account  

---

## 12. Tips

- **Slugs** must be lowercase letters, numbers, hyphens — they become part of the URL  
- Prefer clear photos (headshot / logo) under ~2–5 MB  
- After saving, hard-refresh the public page if you still see old content (short cache)  
- Hindi/English toggle on the public site is automatic; most CMS text is still entered in English unless you maintain separate Hindi copy later  

---

## 13. Need help?

During the 6-month premium support window, contact the channel listed in [`PENDING.md`](./PENDING.md) / [`PHASE_6_DEPLOYMENT.md`](./PHASE_6_DEPLOYMENT.md).  
Include: what you tried, screenshot, and the page URL.
