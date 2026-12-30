# Frontend Architecture — Vimana Construction Website

- **Document Purpose:** Defines the approved frontend architecture (HTML5, CSS3, Vanilla JS ES6+, Lucide Icons) and reusable `/components/` design without PHP.
- **Status:** `Pending Approval` (Planning Only — no implementation yet).
- **Last Updated:** 2026-12-28

---

## 1. Mandatory Frontend Rules
- Pure **HTML5 / CSS3 / Vanilla JavaScript (ES6+)** + **Lucide Icons**.
- **Zero PHP** in any frontend file (`.html`, `.css`, `.js`, `/components/*.html`).
- **No frontend frameworks** (React, Vue, Angular, Bootstrap, Tailwind) without explicit approval.
- All frontend communication with the approved PHP backend uses HTTP **Fetch API** (`application/json`).

## 2. HTML & Global Component Architecture (`/components/`)
Currently `<header>` and `<footer>` markup is copy-pasted across all 6 HTML files, causing drift (`ISS-005`).

### Planned Reusable Pure-HTML Partials
- `components/header.html` — `#vmHeader` + desktop dropdowns + `#vmMenuBtn` + `#vmMobileMenu`.
- `components/footer.html` — `.vm-footer` + watermark + 4-column grid + `#vmYear` bottom bar.
- `components/inner-page-banner.html` — Optional shared `.pitabt-hero-section` (if dynamic title/breadcrumb injection is approved).
- `components/floating-actions.html` — Optional `.fab-stack` (currently `index.html` only).

### Component Loading Sequence (Future Implementation Spec)
1. Page renders placeholder containers (e.g., `<div data-component="header"></div>` and `<div data-component="footer"></div>`).
2. A lightweight `component-loader.js` uses `fetch(relativePath)` to load HTML fragments (works on HTTP servers: XAMPP, Live Server, Vercel, Hostinger; **note:** `fetch()` does not work on `file://`).
3. On error, log clearly and fail gracefully without crashing page scripts.
4. **Initialisation Order (Critical):**
   - Load shared HTML components (`await Promise.all(...)`).
   - Run header/footer initialisation (`initHeaderFooter()`: scroll effect, mobile menu toggle, accordions, `#vmYear`, active nav link highlight).
   - Call `lucide.createIcons()` **once** after component injection (fixes `ISS-021`).
   - Then run page-specific initialisation (`main.js`, `about.js`, etc.).
5. **Accessibility:** Preserve landmark roles (`<header>`, `<nav>`, `<main>`, `<footer>`), fix `<a>` inside `<button>` (`ISS-013`), and maintain focus management on mobile menu close.

## 3. CSS Architecture (`assets/css/`)
- Retain all 8 existing stylesheets to preserve UI/UX identically (do **not** merge/rewrite blindly):
  - `header-footer.css` (shared layout/tokens, loaded **first** consistently across all pages).
  - `floating.css` (FAB stack; fix undefined vars `ISS-010` and icon sizing `ISS-011`).
  - Page-specific sheets: `main.css`, `about.css`, `service.css`, `project.css`, `contact.css`, `privacy.css`.
- Remove duplicate Google Fonts `@import` from `header-footer.css:1`, `main.css:1`, and `privacy.css:1` once standardized `<link>` tags are approved (`ISS-022`).
- Extract shared `.pitabt-hero-section` rules **only** as a dedicated low-risk cleanup task (`ISS-024`).
- Keep `responsive.css` optional — do not create an empty file prematurely.

## 4. JavaScript Architecture (`assets/js/`)
- Keep page scripts separate (`main.js`, `about.js`, `service.js`, `project.js`, `contact.js`, `privacy.js`).
- `nav-footer.js` currently combines header + footer logic cleanly (~101 lines). Keep it intact unless splitting into `header.js` + `footer.js` is explicitly desired (`PD-011`).
- Future additions (only when approved):
  - `component-loader.js` — loads `/components/*.html` and dispatches initialisation event.
  - `api.js` (or endpoint helper inside `contact.js`) — Fetch API wrapper for `/backend/api/v1/*` with JSON error handling and loading states.

## 5. Verified vs. Pending
- **Verified:** Existing JS/CSS dependencies, duplicate header/footer markup, and Lucide initialisation order.
- **Pending:** Approval to introduce `/components/` loader and decision on keeping `nav-footer.js` vs splitting into `header.js` + `footer.js` (`PD-011`).
