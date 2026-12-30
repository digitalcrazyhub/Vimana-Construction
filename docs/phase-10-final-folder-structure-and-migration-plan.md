# Phase 10 — Final Folder Structure Review & Migration Plan

- **Document Purpose:** Final verified filesystem inventory, recommended target folder structure, complete 30-file migration mapping, post-Prompt-09 path/dependency audit, component & backend recommendations, and 7-stage migration plan.
- **Status:** `Pending Approval` (Audit, Architecture Review & Planning Only — **zero folders created, zero files moved/renamed/edited/deleted**).
- **Last Updated:** 2026-12-29

---

## 1. Current Verified Folder Structure (30 Non-Doc Files)

```text
vimana-construction/
├── index.html                     # 54,431 bytes
├── README.md                      # 48 bytes
├── docs/                          # 32 Markdown files (incl. ui-ux-baseline/)
└── src/
    ├── assets/                    # 8 local images (7.47 MB total, 0 unused)
    ├── css/                       # 8 stylesheets (~8,420 lines)
    ├── js/                        # 7 vanilla JS scripts (~1,146 lines)
    └── page/                      # 5 inner HTML pages (about, contact, privacy, project, service)
```

*(Pre-existing uncommitted deletions: `temp.css`, `temp.html`, `temp.js`. Zero backend, DB, `.htaccess`, or config files exist.)*

## 2. Recommended Final Folder Structure (`Pending Approval`)

> **Important Naming Clarification:** The prompt draft showed `services.html` and `projects.html`, whereas actual existing files on disk (and Prompt 09's verified fixes) are **`service.html`** and **`project.html`** (singular). **Recommended:** retain singular names `service.html` and `project.html` to avoid unnecessary link churn. Confirm explicitly in `PD-011`.

```text
vimana-construction/
├── index.html
├── about.html                     # Moved from src/page/about.html
├── service.html                   # Keep singular (confirm vs services.html in PD-011)
├── project.html                   # Keep singular (confirm vs projects.html in PD-011)
├── contact.html
├── privacy.html
├── assets/
│   ├── css/                       # All 8 existing CSS files (keep floating.css!)
│   ├── js/                        # All 7 existing JS files (keep nav-footer.js!)
│   └── images/
│       ├── logo/                  # vimana_logo.jpg
│       ├── banners/               # workers.png, about_site_1785578360375.jpg
│       ├── blog/                  # blog-construction-design.jpg
│       └── projects/              # portfolio_*.jpg, why_us_workers_*.jpg
├── components/                    # Pure HTML ONLY (zero PHP) — extract in Stage 5
│   ├── header.html
│   └── footer.html                # Add inner-page-banner/floating-actions only if approved
├── backend/                       # Create ONLY when PHP+MySQL phase is approved (PD-005/PD-012)
│   ├── config/                    # database.php, app.php (excluded from git)
│   ├── api/v1/                    # Versioned JSON endpoints (e.g., contact.php)
│   ├── controllers/
│   ├── models/
│   ├── services/
│   ├── middleware/
│   ├── helpers/
│   ├── .htaccess                  # Block direct web access outside api/v1/
│   └── README.md
├── docs/                          # Not deployed publicly (or blocked via .htaccess)
├── .gitignore                     # Proposed (exclude secrets/env/local configs)
└── README.md
```

**Compatibility Verdict:** Fully compatible with **Hostinger shared hosting** (Apache/LiteSpeed, PHP+MySQL, Linux case-sensitive), **XAMPP** (both subdirectory & vhost), **VS Code Live Server**, and **Vercel static preview** — with zero frameworks, npm packages, or build tools.

## 3. Complete File-by-File Migration Mapping (All 30 Non-Doc Files)

| Current Path | Proposed Future Path | File Purpose | Dependencies / References | Risk |
|---|---|---|---|---|
| `index.html` | `index.html` | Home page | Loads `main.css`, `header-footer.css`, `floating.css`, `main.js`, `nav-footer.js`, 6 local imgs | Medium |
| `README.md` | `README.md` | Repo readme | None | Low |
| `src/page/about.html` | `about.html` | About page | Loads `about.css`, `header-footer.css`, `about.js`, `nav-footer.js`, 5 local imgs | Medium |
| `src/page/service.html` | `service.html` | Services page | Loads `service.css`, `header-footer.css`, `service.js`, `nav-footer.js`, 6 local imgs | Medium |
| `src/page/project.html` | `project.html` | Projects page | Loads `header-footer.css`, `project.css`, `project.js`, `nav-footer.js`, 5 local imgs | Medium |
| `src/page/contact.html` | `contact.html` | Contact page | Loads `header-footer.css`, `contact.css`, `nav-footer.js`, `contact.js`, 2 local imgs | Medium |
| `src/page/privacy.html` | `privacy.html` | Privacy Policy | Loads `header-footer.css`, `privacy.css`, `nav-footer.js`, `privacy.js`, `vimana_logo.jpg` | Medium |
| `src/css/main.css` | `assets/css/main.css` | Home styles | Referenced by `index.html` | Low |
| `src/css/header-footer.css` | `assets/css/header-footer.css` | Shared header/footer | Referenced by all 6 HTML pages | Medium |
| `src/css/floating.css` | `assets/css/floating.css` | FAB stack styles | Referenced by `index.html` | Low |
| `src/css/about.css` | `assets/css/about.css` | About styles | `url("/src/assets/about_site_...")` line 283 | Medium |
| `src/css/service.css` | `assets/css/service.css` | Services styles | `url("/src/assets/about_site_...")` line 244 | Medium |
| `src/css/project.css` | `assets/css/project.css` | Projects styles | `url("/src/assets/about_site_...")` line 252 | Medium |
| `src/css/contact.css` | `assets/css/contact.css` | Contact styles | `url("/src/assets/about_site_...")` line 281 + inline SVG data URI | Medium |
| `src/css/privacy.css` | `assets/css/privacy.css` | Privacy styles | Referenced by `privacy.html` | Low |
| `src/js/main.js` | `assets/js/main.js` | Home JS | Referenced by `index.html` (0 internal paths) | Low |
| `src/js/nav-footer.js` | `assets/js/nav-footer.js` | Header/mobile/year/Lucide | Referenced by all 6 HTML pages (0 internal paths) | Medium |
| `src/js/about.js` | `assets/js/about.js` | About JS | Referenced by `about.html` (0 internal paths) | Low |
| `src/js/service.js` | `assets/js/service.js` | Services JS | Referenced by `service.html` (0 internal paths) | Low |
| `src/js/project.js` | `assets/js/project.js` | Projects JS | Referenced by `project.html` (0 internal paths) | Low |
| `src/js/contact.js` | `assets/js/contact.js` | Contact validation JS | Referenced by `contact.html` (0 internal paths) | Low |
| `src/js/privacy.js` | `assets/js/privacy.js` | Privacy JS | Referenced by `privacy.html` (0 internal paths) | Low |
| `src/assets/vimana_logo.jpg` | `assets/images/logo/vimana_logo.jpg` | Logo/favicon (`441.9 KB`) | Referenced in all 6 HTML pages (head/header/footer) | Medium |
| `src/assets/workers.png` | `assets/images/banners/workers.png` | Owner-approved hero/CTA (`1.89 MB`) | `index`, `about`, `project`, `service` | Low |
| `src/assets/about_site_1785578360375.jpg` | `assets/images/banners/about_site_1785578360375.jpg` | Banner/bg (`1,063.7 KB`) | HTML + **4 CSS `url()` rules** | Medium |
| `src/assets/blog-construction-design.jpg` | `assets/images/blog/blog-construction-design.jpg` | Blog Post 1 (`69.0 KB`, Pexels `6615086`) | `index.html:815` | Low |
| `src/assets/portfolio_bridge_1785578411745.jpg` | `assets/images/projects/portfolio_bridge_1785578411745.jpg` | Portfolio (`989.4 KB`) | `index`, `about`, `service`, `project` | Low |
| `src/assets/portfolio_concrete_1785578395065.jpg` | `assets/images/projects/portfolio_concrete_1785578395065.jpg` | Portfolio (`1,058.1 KB`) | `index`, `about`, `service`, `project` | Low |
| `src/assets/portfolio_rebar_1785578377716.jpg` | `assets/images/projects/portfolio_rebar_1785578377716.jpg` | Portfolio/lightbox (`1,061.8 KB`) | `index`, `service`, `project`, `contact` | Low |
| `src/assets/why_us_workers_1785578428035.jpg` | `assets/images/projects/why_us_workers_1785578428035.jpg` | Why Us/About/Contact (`1,007.1 KB`) | `index`, `about`, `contact` | Low |

- **Duplicate files:** `0` | **Unused local files:** `0` | **Missing local reference:** `about.html:573` (`hero_worker_1785578330780.png`, deferred `ISS-009`/`VIS-002`).

## 4. URL & Dependency Impact Audit (Post-Prompt 09)

- **359 root-relative references** (`/src/...`, `/index.html`): `index.html` (68), `about.html` (62), `service.html` (61), `project.html` (58), `contact.html` (55), `privacy.html` (51), CSS `url(/...)` (4).
- **8 relative HTML links:** `index.html` (1), `../../index.html` (5 — added in Prompt 09), `service.html` (1), `about.html` (1).
- **0 JS dynamic asset/API paths:** No `fetch()`, `XMLHttpRequest`, or hardcoded file extensions inside `src/js/*.js`.
- **157 broken links to 13 missing pages** (`ISS-002`, `PD-002`).
- **SEO canonicals:** None exist yet (`PD-008`).
- **Recommended Single Path Strategy:** With all 6 HTML pages at root, use **clean relative paths** (`assets/css/...`, `assets/images/...`, `components/header.html`, `about.html`, `../images/...` inside CSS). Works identically on **XAMPP subdirectory, XAMPP vhost, Live Server, Vercel, and Hostinger `public_html/`**.

## 5. Reusable Component Recommendation (`nav-footer.js`)

- **Recommended:** **Keep `nav-footer.js` combined** (~101 lines, single HTTP request, zero split overhead) and add one small `component-loader.js` when extracting pure-HTML `components/header.html` and `components/footer.html`.
- **Why not split into `header.js` + `footer.js`?** `footer.js` would only contain 3 lines (`yearSpan.textContent = new Date().getFullYear()`). Splitting adds an extra HTTP request and load-order dependency with no maintainability benefit.

## 6. Backend Folder Readiness (Future Phase Only)

Keep `/backend/` uncreated until `PD-005` / `PD-012` are approved. When approved, create only the layers needed for `contact_inquiries` (`config/`, `api/v1/`, `controllers/`, `models/`, `services/`, `middleware/`, `helpers/`, `.htaccess`, `README.md`) using **PHP + MySQL (PDO prepared statements)**. Do not add admin/CMS modules without separate approval.

## 7. Pending Decisions Status

| ID | Topic | Status | Plain-Language Summary |
|---|---|---|---|
| `PD-004` | Hosting & Path Strategy | **Partially Resolved** | Hostinger confirmed as production target; confirm adopting **relative paths with root-level HTML pages** so XAMPP, Live Server, Vercel, and Hostinger all match. |
| `PD-005` | Contact Form Backend | **Open** | Choose whether contact submissions should save to MySQL, send email, or both. |
| `PD-011` | Folder Structure & Migration | **Pending Approval** | Approve target tree, keeping singular `service.html`/`project.html` (or renaming), and keeping `nav-footer.js` combined. |
| `PD-012` | Backend Scope & Tables | **Pending Approval** | Confirm starting with `contact_inquiries` (+ email) only — no admin/CMS unless requested. |

## 8. 7-Stage Migration Plan (Execute One Stage at a Time)

| Stage | Actions | Dependencies | Risk | Verification Criteria |
|---|---|---|---|---|
| **Stage 1** | Approve target structure, singular/plural naming & relative path strategy | `PD-004`, `PD-011` | None | Decisions marked `Approved` in `PENDING_DECISIONS.md` |
| **Stage 2** | Create `assets/{css,js,images/{logo,banners,blog,projects}}/` & `.gitignore` | Stage 1 | Low | Empty target folders verified; no source changed |
| **Stage 3** | Copy/move 8 images, 8 CSS, 7 JS, and 5 inner HTML pages to root | Stage 2 | Medium | All 30 files exist at target paths; git clean diff |
| **Stage 4** | Update all 359 root-relative + 8 relative refs & 4 CSS `url()` rules | Stage 3 | High | 0 broken local asset/CSS/JS/nav requests (excl. `ISS-002`/`ISS-009`) |
| **Stage 5** | Extract `components/header.html` & `footer.html` + `component-loader.js` | Stage 4 | Medium | Identical rendered header/footer, mobile menu, Lucide icons (`1×` init) |
| **Stage 6** | Full live browser QA (6 pages × 5 viewports, interactions, console) | Stage 5 | Low | 0 console errors, 0px overflow, 0 visual regressions |
| **Stage 7** | Verify Hostinger readiness (Linux case-sensitivity, `.htaccess`, deploy checklist) | Stage 6 + `PD-008` | Low | Ready for approved final deployment phase (do NOT deploy yet) |
