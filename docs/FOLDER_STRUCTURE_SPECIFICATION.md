# Folder Structure Specification — Vimana Construction Website

- **Document Purpose:** Complete inventory of existing files, evaluation of the proposed target folder structure, directory responsibilities, and file-by-file migration plan.
- **Status:** `Pending Approval` (Planning Only — no folders created, no files moved).
- **Last Updated:** 2026-12-28

> **Strict Rule:** Do **not** create these folders, move files, or delete anything until an explicit migration instruction is approved.

---

## 1. Current Project Structure (Verified)

29 tracked/existing non-doc files (`index.html`, `README.md`, 5 HTML, 8 CSS, 7 JS, 7 JPEG assets). Pre-existing uncommitted deletions: `temp.css`, `temp.html`, `temp.js`.

```text
vimana-construction/
├── index.html
├── README.md
├── docs/                          # 22 Markdown docs (+5 added in Phase 03)
└── src/
    ├── assets/                    # 7 local JPEGs (6.32 MB)
    ├── css/                       # 8 stylesheets
    ├── js/                        # 7 vanilla JS scripts
    └── page/                      # 5 inner HTML pages
```

## 2. Proposed Target Folder Structure (Evaluated — `Pending Approval`)

Every directory below is evaluated against **actual** current needs to avoid empty/unnecessary folders:

```text
vimana-construction/
├── index.html
├── about.html                     # Moved from src/page/about.html
├── service.html                   # Moved from src/page/service.html
├── project.html                   # Moved from src/page/project.html
├── contact.html                   # Moved from src/page/contact.html
├── privacy.html                   # Moved from src/page/privacy.html
│
├── assets/
│   ├── css/                       # Moved from src/css/ (keep existing files)
│   │   ├── main.css
│   │   ├── header-footer.css
│   │   ├── floating.css           # NOTE: Retained (currently missing from proposal draft!)
│   │   ├── about.css
│   │   ├── service.css
│   │   ├── project.css
│   │   ├── contact.css
│   │   └── privacy.css            # responsive.css deferred until actually needed
│   ├── js/                        # Moved from src/js/
│   │   ├── main.js
│   │   ├── nav-footer.js          # Retain or split into header.js + footer.js later
│   │   ├── about.js
│   │   ├── service.js
│   │   ├── project.js
│   │   ├── contact.js
│   │   └── privacy.js             # Add component-loader.js ONLY when /components/ migration is approved
│   └── images/
│       ├── logo/                  # vimana_logo.jpg
│       ├── banners/               # workers.png, about_site_1785578360375.jpg
│       └── projects/              # portfolio_*.jpg, why_us_workers_*.jpg
│       # NOTE: Do NOT create empty services/, team/, other/, or fonts/ until assets exist
│
├── components/                    # Pure HTML partials (NO PHP) — create when Phase approved
│   ├── header.html                # Extracted from 6 duplicated <header> blocks
│   ├── footer.html                # Extracted from 6 duplicated <footer> blocks
│   ├── inner-page-banner.html     # Optional: shared .pitabt-hero-section (4 pages)
│   └── floating-actions.html      # Optional: .fab-stack (index.html)
│   # NOTE: Only create global-cta.html / breadcrumb.html if actually reused
│
├── backend/                       # Create ONLY when PHP backend task is approved
│   ├── config/                    # database.php, app.php (credentials excluded from git)
│   ├── api/v1/                    # Versioned JSON endpoints (e.g., contact.php)
│   ├── controllers/
│   ├── models/
│   ├── services/                  # e.g., mail service
│   ├── middleware/                # validation / CSRF / rate limiting
│   ├── helpers/
│   └── README.md
│   # NOTE: Do NOT create uploads/ until file-upload requirements exist
│
├── docs/
├── .gitignore                     # Proposed (to exclude secrets/.env/local configs)
└── README.md
```

## 3. Complete File-by-File Inventory & Migration Plan

| Current Path | Type | Purpose / Referenced By | Proposed Destination | Action | Path Updates Needed | Risk |
|---|---|---|---|---|---|---|
| `index.html` | HTML | Home page | `index.html` | Retain | Update internal asset/page links (`src/` → `assets/`, `/src/page/*.html` → `*.html`) | Medium |
| `src/page/about.html` | HTML | About page | `about.html` | Move | Update CSS/JS/img paths & logo `href` | Medium |
| `src/page/service.html` | HTML | Services page | `service.html` | Move | Same + `about.html` stays `about.html` | Medium |
| `src/page/project.html` | HTML | Projects page | `project.html` | Move | Same + fix `services.html` (`ISS-004`) + fix `data-img` (`ISS-001`) | High |
| `src/page/contact.html` | HTML | Contact page | `contact.html` | Move | Same + fix `product.html` (`ISS-005`) | Medium |
| `src/page/privacy.html` | HTML | Privacy Policy | `privacy.html` | Move | Update CSS/JS/img paths & logo `href` | Medium |
| `src/css/main.css` | CSS | Home styles (`index.html`) | `assets/css/main.css` | Move | Update `<link>` in `index.html` | Low |
| `src/css/header-footer.css` | CSS | Shared header/footer (all 6) | `assets/css/header-footer.css` | Move | Update `<link>` in all 6 HTML pages | Medium |
| `src/css/floating.css` | CSS | FAB stack (`index.html`) | `assets/css/floating.css` | Retain & Move | Update `<link>` in `index.html` | Low |
| `src/css/about.css` | CSS | About styles (`about.html`) | `assets/css/about.css` | Move | Update `<link>` + `url(...)` line 283 | Low |
| `src/css/service.css` | CSS | Services styles (`service.html`) | `assets/css/service.css` | Move | Update `<link>` + `url(...)` line 244 | Low |
| `src/css/project.css` | CSS | Projects styles (`project.html`) | `assets/css/project.css` | Move | Update `<link>` + `url(...)` line 252 | Low |
| `src/css/contact.css` | CSS | Contact styles (`contact.html`) | `assets/css/contact.css` | Move | Update `<link>` + `url(...)` line 281 | Low |
| `src/css/privacy.css` | CSS | Privacy styles (`privacy.html`) | `assets/css/privacy.css` | Move | Update `<link>` in `privacy.html` | Low |
| `src/js/main.js` | JS | Home interactions | `assets/js/main.js` | Move | Update `<script>` in `index.html` | Low |
| `src/js/nav-footer.js` | JS | Header/mobile/year/Lucide (all 6) | `assets/js/nav-footer.js` (review split) | Move / Review | Update `<script>` in all 6 HTML pages | Medium |
| `src/js/about.js` | JS | About interactions | `assets/js/about.js` | Move | Update `<script>` in `about.html` | Low |
| `src/js/service.js` | JS | Services interactions | `assets/js/service.js` | Move | Update `<script>` in `service.html` | Low |
| `src/js/project.js` | JS | Projects filter/lightbox | `assets/js/project.js` | Move | Update `<script>` in `project.html` | Low |
| `src/js/contact.js` | JS | Contact form validation | `assets/js/contact.js` | Move | Update `<script>` in `contact.html` | Low |
| `src/js/privacy.js` | JS | Privacy animations/year | `assets/js/privacy.js` | Move | Update `<script>` in `privacy.html` | Low |
| `src/assets/vimana_logo.jpg` | JPG | Logo/favicon (all 6) | `assets/images/logo/vimana_logo.jpg` | Move | Update all 6 HTML pages | Medium |
| `src/assets/workers.png` | JPG | Hero/CTA (`index`, `about`, `service`, `project`) | `assets/images/banners/workers.png` | Move | Update HTML refs + fix `.png` (`ISS-009`) | Low |
| `src/assets/about_site_1785578360375.jpg` | JPG | Subpage hero bg + About/Home/Service | `assets/images/banners/about_site_1785578360375.jpg` | Move | Update HTML + 4 CSS `url(...)` rules | Medium |
| `src/assets/portfolio_bridge_1785578411745.jpg` | JPG | Portfolio/About/Service/Project | `assets/images/projects/portfolio_bridge_1785578411745.jpg` | Move | Update HTML refs | Low |
| `src/assets/portfolio_concrete_1785578395065.jpg` | JPG | Portfolio/About/Service/Project | `assets/images/projects/portfolio_concrete_1785578395065.jpg` | Move | Update HTML refs | Low |
| `src/assets/portfolio_rebar_1785578377716.jpg` | JPG | Portfolio/Service/Project/Contact | `assets/images/projects/portfolio_rebar_1785578377716.jpg` | Move | Update HTML refs + `ISS-001` | Low |
| `src/assets/why_us_workers_1785578428035.jpg` | JPG | Why Us/About/Contact | `assets/images/projects/why_us_workers_1785578428035.jpg` | Move | Update HTML refs | Low |
| `README.md` | MD | Repo root readme | `README.md` | Retain | None | Low |

## 4. Migration Rules & Testing Requirements
- Execute migration **incrementally**, one authorised task at a time (e.g., move images → update CSS/HTML → verify; move CSS/JS → verify; move pages → verify; extract components → verify).
- Do **not** delete original files until the new paths pass 0-404 network checks across XAMPP, Live Server, and Vercel preview.
- Record every move in [CHANGELOG.md](./CHANGELOG.md).
