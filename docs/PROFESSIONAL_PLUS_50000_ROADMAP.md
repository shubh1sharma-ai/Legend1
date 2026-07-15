# ILS Website — Professional Plus Plan Roadmap (₹50,000)

> **Status:** Draft for approval — **do not implement** until explicitly approved.  
> **Source:** ODD JOBS Website Development Proposal — *Professional Plus – ₹50,000*  
> **Baseline:** Current Next.js draft site (homepage + core pages already scaffolded)

This roadmap turns the ₹50,000 Professional Plus scope into ordered work we can approve and ship phase by phase.

---

## 1. What the plan includes

Everything in the **Professional Plan (₹30,000)**, plus the **Professional Plus** upgrades:

| Area | Included |
| --- | --- |
| Custom website | 20+ professionally designed pages (not a generic template) |
| Responsive UI | Mobile, tablet, desktop |
| SEO | Google-friendly structure, metadata, basic on-page SEO |
| Admin panel | Advanced CMS — lawyers, blogs, homepage/content, metrics, careers, testimonials, clients, gallery |
| Languages | English + Hindi with a language toggle |
| Deployment | Deploy on client server |
| Support | **6 months** free bug fixes after deployment |
| Training | Basic admin-panel training |

---

## 2. Target page inventory (20+)

Build / complete these pages against the proposal:

### Core firm pages
1. Home  
2. About Us  
3. Our Team (People listing)  
4. Individual Lawyer Profile pages  
5. Practice Areas Overview  
6. Individual Practice Area pages  
7. Clients  
8. Testimonials  
9. Insights / Blog (listing)  
10. Insight / Blog article pages  
11. Gallery  
12. Contact Us  
13. Careers / Job Openings  
14. Notable Matters / Case Studies  

### Legal / policy
15. Privacy Policy  
16. Terms & Conditions  
17. Disclaimer  

### Plus extras (to reach 20+)
18. Hindi counterparts (or bilingual rendering) for key pages  
19. Search / Insights archive filters (if needed for content scale)  
20. 404 / utility pages as needed  

> **Note:** Several of these already exist as a first draft (Home, About, People, Practice Areas, Insights, Careers, Contact). Gaps vs the proposal are called out in later phases.

---

## 3. Gap analysis — draft site vs ₹50k plan

| Proposal item | Current draft | Gap |
| --- | --- | --- |
| Custom multi-page site | Partial (core pages) | Clients, Testimonials, Gallery, Notable Matters, Policy pages missing |
| Brand / logo / colors | Done (logo + teal/charcoal palette) | Ongoing polish only |
| Admin: lawyer CRUD + photos | Static data files | Need CMS models + admin UI + media upload |
| Admin: blog publish/edit/delete | Static insights data | Need CMS + rich text |
| Admin: homepage / section content | Hard-coded copy | Need editable content blocks |
| Admin: contact info | Hard-coded in `site.ts` | Need editable site settings |
| Admin: website metrics / counters | Hard-coded stats | Need metrics model + homepage bindings |
| Admin: careers / jobs | Static careers data | Need job CRUD |
| Admin: testimonials | Missing | Need page + CRUD |
| Admin: client logos | Missing | Need page + CRUD + uploads |
| Admin: gallery | Missing | Need page + CRUD + uploads |
| English + Hindi toggle | English only | i18n routing + translations |
| SEO setup | Basic metadata | Sitemap, robots, structured data, OG images |
| Deployment + training + 6‑mo support | Not started | Hosting runbook + handoff |

---

## 4. Phased delivery roadmap

Each phase should be **approved before implementation**. Suggested order balances visible progress with CMS foundations.

### Phase 0 — Foundations (prerequisite) ✅ Complete
**Goal:** Stable base for CMS, media, and i18n.

- [x] Confirm tech stack for admin (Next.js + Prisma ORM v7 + Neon Postgres)  
- [x] Content model map for all editable entities  
- [x] Media/asset storage approach (local disk now via adapter, cloud provider later)  
- [x] Environment / staging / production setup outline  
- [x] Finalize information architecture & URL structure  

**Exit criteria:** Written content model + stack decision approved. — Done. See [`PHASE_0_FOUNDATIONS.md`](./PHASE_0_FOUNDATIONS.md). A few items needing your Neon/VPS details are tracked in [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md) for later.

---

### Phase 1 — Public site page completion ✅ Complete
**Goal:** All 20+ public pages exist with brand design, before deep CMS wiring.

- [x] Clients page (placeholder client roster + sectors served)  
- [x] Testimonials page (placeholder quotes, clearly marked)  
- [x] Gallery page (placeholder image tiles)  
- [x] Notable Matters / Case Studies listing (placeholder entries — flagged for compliance review, see [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md))  
- [x] Privacy Policy (draft template — needs firm review before treating as final)  
- [x] Terms & Conditions (draft template — needs firm review before treating as final)  
- [x] Disclaimer (draft template — needs firm review before treating as final)  
- [x] Blog article detail pages (`/insights/[slug]`)  
- [x] Nav / footer updates for new sections (footer "Firm" column expanded, legal links row added, About page cross-links)  
- [x] Design QA — `tsc --noEmit`, `eslint`, `next build` all clean; all new routes smoke-tested (200 OK)

**Exit criteria:** Full page inventory live with static/placeholder content where CMS is still pending. — Done. Content flagged as placeholder is called out on-page and in [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md); nothing here is presented as real/final data.

---

### Phase 2 — Core admin (Professional Plan parity) ✅ Code complete — pending DB connection
**Goal:** Firm can manage lawyers and blog without a developer.

- [x] Admin authentication & roles (`SUPER_ADMIN` / `EDITOR`, signed session cookie)  
- [x] Lawyer profiles: add / edit / delete  
- [x] Lawyer photo upload  
- [x] Blog articles: publish / edit / delete  
- [x] Wire public People + Insights pages to CMS data  
- [x] Basic admin training notes draft  

**Exit criteria:** Non-developer can update lawyers and articles end-to-end. — ✅ Verified against live Neon (2026-07-16): migrate + seed + public pages + authenticated `/admin/people` all passed. See [`PHASE_2_ADMIN.md`](./PHASE_2_ADMIN.md) and [`PENDING_FROM_PHASE_0.md`](./PENDING_FROM_PHASE_0.md).

---

### Phase 3 — Advanced admin (Professional Plus)
**Goal:** Elevated content control matching the ₹50k upgrade.

#### 3A — Website content & metrics
- [ ] Edit general site information  
- [ ] Edit homepage sections / hero copy / CTAs  
- [ ] Update contact information (phone, email, address, hours)  
- [ ] Metrics CRUD (cases, clients, years, success rate, offices, team size, awards, etc.)  
- [ ] Bind metrics to all public counters/stats  

#### 3B — Careers & testimonials
- [ ] Job openings: add / edit / remove  
- [ ] Testimonials: add / edit / delete  
- [ ] Wire Careers + Testimonials public pages  

#### 3C — Clients & gallery
- [ ] Client showcase: logos, info, images — add / update / remove  
- [ ] Gallery: upload / delete / organize  
- [ ] Wire Clients + Gallery public pages  

**Exit criteria:** Almost every dynamic section editable from admin without code changes.

---

### Phase 4 — Multi-language (EN / HI)
**Goal:** Visitors can switch between English and Hindi.

- [ ] Language toggle in header  
- [ ] English + Hindi content strategy (fields vs separate pages)  
- [ ] Translate / enter Hindi for priority pages (Home, About, Practice Areas, Contact at minimum)  
- [ ] Persist language preference (optional)  
- [ ] SEO for both languages (`hreflang`, localized slugs if required)  

**Exit criteria:** Toggle works; key pages available in both languages.

---

### Phase 5 — SEO, performance, security
**Goal:** Proposal “Included Services” quality bar.

- [ ] Metadata per page, Open Graph, Twitter cards  
- [ ] `sitemap.xml` + `robots.txt`  
- [ ] Structured data where useful (Organization, LegalService, Article, JobPosting)  
- [ ] Image optimization & lazy loading review  
- [ ] Performance pass (Core Web Vitals)  
- [ ] Security basics (headers, admin hardening, form spam protection)  

**Exit criteria:** SEO/performance checklist signed off.

---

### Phase 6 — Deployment, training & handoff
**Goal:** Live site on client server + team independence.

- [ ] Production deploy on client hosting  
- [ ] DNS / SSL / email form delivery verification  
- [ ] Admin panel training session  
- [ ] Short admin user guide  
- [ ] Backups & update notes  
- [ ] Start **6-month premium support** window  

**Exit criteria:** Site live; client can operate admin; support period starts.

---

## 5. Suggested work sequence (summary)

```text
Phase 0  Foundations & content model
   ↓
Phase 1  Complete all public pages (static-first OK)
   ↓
Phase 2  Admin: Lawyers + Blog
   ↓
Phase 3  Admin: Content, Metrics, Careers, Testimonials, Clients, Gallery
   ↓
Phase 4  English ↔ Hindi
   ↓
Phase 5  SEO / Performance / Security
   ↓
Phase 6  Deploy + Train + 6-month support
```

---

## 6. Decision log (fill as we go)

| Date | Decision | Owner | Notes |
| --- | --- | --- | --- |
| 2026-07-15 | Brand colors + logo applied to draft site | — | Teal `#009890`, charcoal `#303838`, slate `#789088` |
| 2026-07-15 | Roadmap drafted from ₹50k Professional Plus proposal | — | Awaiting phase approvals before CMS work |

---

## 7. Approval checklist

Before any phase starts, confirm:

- [ ] Phase scope approved  
- [ ] Content / copy owner assigned (for new pages & Hindi)  
- [ ] Assets ready (photos, logos, gallery images) where needed  
- [ ] Sign-off contact for that phase  

---

## 8. Out of scope unless separately agreed

- Additional languages beyond English + Hindi  
- Custom client portals / case management systems  
- Paid ads / ongoing SEO retainers  
- Features beyond the Professional Plus proposal  

---

*Next step:* Review this roadmap and approve **Phase 0** (or whichever phase you want first). No Professional Plus features will be implemented until you approve.
