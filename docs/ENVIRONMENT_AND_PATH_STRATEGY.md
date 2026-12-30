# Environment and Path Strategy — Vimana Construction Website

- **Document Purpose:** Defines path resolution, API URLs, and runtime compatibility across XAMPP, VS Code Live Server, Vercel, and Hostinger.
- **Status:** `Pending Approval` (Decision needed on path convention under `PD-004`).
- **Last Updated:** 2026-12-28

---

## 1. Environment Matrix

| Aspect | XAMPP (Local Dev) | VS Code Live Server | Vercel (Temp Preview) | Hostinger (Final Prod) |
|---|---|---|---|---|
| **URL Root** | `http://localhost/vimana-construction/` *(subdirectory unless vhost)* | `http://127.0.0.1:5500/` *(root)* | `https://<app>.vercel.app/` *(root)* | Planned: `https://<domain>/` (`public_html/`, pending verification) |
| **PHP Runtime** | **Yes** | No | No (static preview) | **Yes** |
| **MySQL** | **Yes** (MariaDB/MySQL) | No | No | **Yes** |
| **Case-Sensitive FS** | No (Windows) | No (Windows) | **Yes** (Linux) | **Yes** (Linux) |
| **Root-Relative `/assets/...`** | **Breaks** in subdirectory | Works | Works | Works at domain root |
| **Relative `./assets/...`** | **Works everywhere** | **Works everywhere** | **Works everywhere** | **Works everywhere** |

## 2. Current Path Audit (Verified — Not Yet Modified)
- **356 root-relative references** (`/src/...`, `/index.html`):
  - 352 in HTML (`index.html`: 67, `about.html`: 62, `service.html`: 61, `project.html`: 57, `contact.html`: 55, `privacy.html`: 50).
  - 4 in CSS `url()` (`about.css:283`, `contact.css:281`, `project.css:252`, `service.css:244`).
- **8 relative HTML links:** `href="index.html"` on all 6 pages (breaks on 5 subpages), `href="services.html"` (`project.html`, 404), `href="about.html"` (`service.html`, valid).
- **1 local Windows path:** `src/page/project.html:213` (`ISS-001`).

## 3. Recommended Consistent Path Strategy (`Pending Approval`)
Because the **target folder structure places all 6 HTML pages at the project root** (`index.html`, `about.html`, `service.html`, `project.html`, `contact.html`, `privacy.html`):

1. **HTML Pages (all at root):** Use clean relative paths (`assets/css/main.css`, `assets/js/main.js`, `assets/images/logo/vimana_logo.jpg`, `components/header.html`, `about.html`). **Works identically on XAMPP subdirectory, XAMPP vhost, Live Server, Vercel, and Hostinger!**
2. **CSS Files (inside `assets/css/`):** Use relative paths (`url("../images/banners/about_site_1785578360375.jpg")`).
3. **Component Files (`components/*.html`):** Because all HTML pages sit at root, links inside `header.html` / `footer.html` stay simple root-level relative paths (`index.html`, `about.html`, `assets/images/logo/vimana_logo.jpg`). *(If nested pages are added later under `projects/`, compute a `data-base` prefix in `component-loader.js`.)*
4. **Backend API Endpoints:** Centralize `API_BASE_URL` in one config constant (e.g., `backend/api/v1` relative to root) so XAMPP subdirectory, vhost, and Hostinger domain root all resolve seamlessly without hardcoding `localhost`.
5. **File Naming:** Strict **lowercase kebab-case** (`terrace-cementitious.html`, no spaces, no uppercase) for Hostinger/Vercel Linux compatibility.
6. **Canonical & SEO URLs:** Leave unpopulated until the final Hostinger domain is confirmed (`PD-008`).

## 4. Production Deployment Directory Notes (Hostinger)
- Upload frontend root files, `assets/`, `components/`, and `backend/` into `public_html/` (or approved document root).
- Keep `docs/`, `.git/`, and local dev files out of public production access (or block via `.htaccess`).
- Configure `backend/.htaccess` to protect `config/`, `models/`, `controllers/`, `services/`, `middleware/`, and `helpers/`.

## 5. Verified vs. Pending
- **Verified:** Exact counts of root-relative/relative paths and runtime differences across all 4 environments.
- **Pending:** Owner confirmation on adopting relative paths with root-level HTML pages (`PD-004`) and final production domain (`PD-008`).
