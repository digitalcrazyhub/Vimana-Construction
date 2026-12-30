# Project Architecture — Vimana Construction Website

- **Document Purpose:** Structural map of all files, folders, page-to-asset relationships, and architectural patterns.
- **Current Project Status:** Phase 03 — Full-Stack Architecture & Folder Structure Planned (`Pending Approval`; no folders created, no source code modified).
- **Last Updated:** 2026-12-28

---

## 1. Root Directory Structure

```text
vimana-construction/
├── .git/                    # Git metadata (branch: main)
├── README.md                # Minimal single-line readme ("# Vimana-Construction")
├── index.html               # Home page (54,501 bytes, 1,140 lines)
├── docs/                    # Authoritative project documentation (added in Phase 01)
└── src/
    ├── assets/              # 7 local JPEG images (6.32 MB total)
    ├── css/                 # 8 stylesheets (~8,409 lines total)
    ├── js/                  # 7 vanilla JS scripts (~1,146 lines total)
    └── page/                # 5 secondary HTML pages
        ├── about.html       # About Us (44,547 bytes, 943 lines)
        ├── contact.html     # Contact Us (33,855 bytes, 612 lines)
        ├── privacy.html     # Privacy Policy (67,850 bytes, 1,119 lines)
        ├── project.html     # Projects (38,642 bytes, 714 lines)
        └── service.html     # Services (45,214 bytes, 879 lines)
```

> **Note:** There is no `backend/`, `api/`, `components/`, `config/`, or `dist/` directory. Pre-existing deleted files (`temp.css`, `temp.html`, `temp.js`) appear in `git status`.

## 2. Page-to-Stylesheet & Script Mapping

| Page | CSS Files Loaded | JS Files Loaded | Class Prefix |
|---|---|---|---|
| `index.html` | `main.css`, `header-footer.css`, `floating.css` | Lucide CDN + inline `createIcons()`, `main.js`, `nav-footer.js` | `bldx-` / `vm-` |
| `src/page/about.html` | `about.css`, `header-footer.css` | Lucide CDN + inline `createIcons()`, `about.js`, `nav-footer.js` | `bldx-abt-` / `pitabt-` / `vm-` |
| `src/page/service.html` | `service.css`, `header-footer.css` | Lucide CDN + inline `createIcons()`, `service.js`, `nav-footer.js` | `bldx-srv-` / `pitabt-` / `vm-` |
| `src/page/project.html` | `header-footer.css`, `project.css` | Lucide CDN + inline `createIcons()`, `project.js`, `nav-footer.js` | `bldx-pro-` / `pitabt-` / `vm-` |
| `src/page/contact.html` | `header-footer.css`, `contact.css` | Lucide CDN + inline `createIcons()`, `nav-footer.js`, `contact.js` | `bldx-contact-` / `pitabt-` / `vm-` |
| `src/page/privacy.html` | `header-footer.css`, `privacy.css` | Lucide CDN + inline `createIcons()`, `nav-footer.js`, `privacy.js` | `vm-policy-` / `vm-` |

### Notable Architectural Observations

1. **No HTML Templating / Partials:** The `<header>` and `<footer>` markup is copy-pasted verbatim across all 6 HTML files. This has caused drift (e.g., `contact.html` footer links to `/src/page/product.html` while others link to `/src/page/project.html`).
2. **Inconsistent CSS Load Order:** `index.html`, `about.html`, and `service.html` load `header-footer.css` **after** the page stylesheet; `project.html`, `contact.html`, and `privacy.html` load `header-footer.css` **before** the page stylesheet.
3. **Root-Relative vs. Relative Paths (356 Root-Relative References):**
   - **352** HTML attributes (`href`, `src`, `data-img`) use leading-slash root-relative paths (`/src/...`, `/index.html`): `index.html` (67), `about.html` (62), `service.html` (61), `project.html` (57), `contact.html` (55), `privacy.html` (50).
   - **4** CSS `url()` rules use root-relative paths (`about.css:283`, `contact.css:281`, `project.css:252`, `service.css:244` → `url("/src/assets/about_site_1785578360375.jpg")`).
   - **8** HTML links are relative: `href="index.html"` on all 6 pages (works on `index.html`, 404 on the 5 subpages), `href="services.html"` in `project.html` (404), and `href="about.html"` in `service.html` (resolves to `/src/page/about.html`).
   - **1** hardcoded absolute Windows filesystem path exists in `src/page/project.html:213` (`C:/Users/digit/...`, logged as `ISS-001`).
   - **1** inline SVG data URI exists in `contact.css:568`.
   - **Impact:** Root-relative paths work when served at domain root (`/`) on VS Code Live Server, Vercel, or Hostinger domain-root (`public_html/`), **but break** under a subdirectory such as `http://localhost/vimana-construction/` in XAMPP.
   - **Font `@import` Note:** `header-footer.css:1`, `main.css:1`, and `privacy.css:1` each load Google Fonts via `@import url(...)`.
4. **Duplicated Subpage Hero Styles:** `.pitabt-hero-section` is duplicated across `about.css`, `contact.css`, `project.css`, and `service.css`.
5. **CSS Token Namespace Split:** Shared header/footer uses `--vm-*` variables; page stylesheets use `--bldx-*` variables; `floating.css` references undefined `--charcoal`, `--border`, and `--bldx-shadow-accent`.

## 3. Shared Assets Inventory (`src/assets/`)

| Filename | Size (KB) | Used In |
|---|---|---|
| `about_site_1785578360375.jpg` | 1,063.7 | `index.html`, `about.html`, `service.html` |
| `workers.png` | 846.5 | `index.html`, `about.html`, `service.html`, `project.html` |
| `portfolio_bridge_1785578411745.jpg` | 989.4 | `index.html`, `about.html`, `service.html`, `project.html` |
| `portfolio_concrete_1785578395065.jpg` | 1,058.1 | `index.html`, `about.html`, `service.html`, `project.html` |
| `portfolio_rebar_1785578377716.jpg` | 1,061.8 | `index.html`, `service.html`, `project.html`, `contact.html` |
| `vimana_logo.jpg` | 441.9 | All 6 pages (favicon, header, footer) |
| `why_us_workers_1785578428035.jpg` | 1,007.1 | `index.html`, `about.html`, `contact.html` |
| **Total** | **6.32 MB** | **0 unused local assets; 1 broken reference (`hero_worker_1785578330780.png`)** |

## 4. Hosting Compatibility Matrix (Phase 02)

| Factor | XAMPP (Local) | VS Code Live Server | Vercel (Preview) | Hostinger (Production Target) |
|---|---|---|---|---|
| **Typical URL Root** | Subdirectory `/vimana-construction/` (unless vhost configured) | Repo root `/` | Domain root `/` | Planned: domain root `/` (`public_html/`, pending final verification) |
| **Root-Relative Paths (`/src/...`)** | **Breaks** in subdirectory; works only with vhost at `/` | Works | Works | Works at domain root; breaks if placed in a subdirectory |
| **Static HTML/CSS/JS Support** | Yes (Apache) | Yes | Yes | Yes (Apache/LiteSpeed static serving) |
| **Config Files Present** | None (`.htaccess` missing) | N/A | None (`vercel.json` missing) | None (`.htaccess`, `robots.txt`, `sitemap.xml` missing) |
| **Case Sensitivity & Spaces** | Windows (case-insensitive) | Windows (case-insensitive) | Linux (**case-sensitive**) | Linux (**case-sensitive** — avoid uppercase/spaces like `Terrace Cementitious.html`) |
| **HTTPS / Security Headers** | Local HTTP | Local HTTP | Automatic HTTPS | Must be verified/configured via Hostinger SSL + `.htaccess` at deployment |
| **Contact Form Delivery** | Simulated only (`ISS-007`) | Simulated only (`ISS-007`) | No PHP runtime by default | Static only today; PHP/SMTP or external service requires separate approval (`PD-005`) |

> **Canonical & SEO URLs:** Do **not** finalize `<link rel="canonical">`, `og:url`, `sitemap.xml`, or `robots.txt` until the final production domain and deployment path are confirmed (`PD-004`, `PD-008`).

## 5. Approved Full-Stack Target & Separation Rule (Phase 03)

- **Frontend Stack (Approved):** HTML5, CSS3, Vanilla JavaScript (ES6+), Lucide Icons. Zero PHP permitted inside frontend `.html`, `.css`, `.js`, or `/components/` files.
- **Backend Stack (Approved for Future Phases):** PHP + MySQL (via PDO & prepared statements), isolated strictly inside `/backend/`.
- **API Communication:** Frontend JS calls `/backend/api/v1/*` via HTTP Fetch API (`application/json`).
- **Detailed Specifications:**
  - [FOLDER_STRUCTURE_SPECIFICATION.md](./FOLDER_STRUCTURE_SPECIFICATION.md) — Current vs. proposed target tree & file-by-file migration plan.
  - [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md) — `/components/` loading, CSS/JS organisation.
  - [BACKEND_ARCHITECTURE.md](./BACKEND_ARCHITECTURE.md) — PHP layers, API contract, security standards.
  - [DATABASE_ARCHITECTURE.md](./DATABASE_ARCHITECTURE.md) — MySQL candidate entities & security/backup rules.
  - [ENVIRONMENT_AND_PATH_STRATEGY.md](./ENVIRONMENT_AND_PATH_STRATEGY.md) — XAMPP, Live Server, Vercel & Hostinger compatibility.

## 6. Verified vs. Pending

- **Verified:** Complete file tree (29 non-doc files), asset sizes, CSS/JS mapping, load orders, 356 root-relative path references, 8 relative links, absence of `.htaccess`/`vercel.json`/`robots.txt`/`sitemap.xml`/`CNAME`, and lowercase naming of all existing on-disk files.
- **Pending:** Approval of the target folder structure, migration sequence, relative-path strategy (`PD-004`), final Hostinger domain (`PD-008`), and backend/database scope (`PD-005`, `PD-012`).

## 7. Decisions and Constraints

- Any future architectural consolidation (e.g., moving files, relative paths, or extracting `/components/`) must preserve identical rendered UI/UX.
- Do not introduce frontend frameworks (React, Vue, Angular, Bootstrap, Tailwind) or bundlers without explicit approval.
- Do not create `/backend/`, PHP files, or MySQL databases until explicitly authorised.
- Do not deploy to Hostinger during active development.
