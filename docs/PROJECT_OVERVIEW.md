# Project Overview — Vimana Construction Website

- **Document Purpose:** High-level technical and functional overview of the existing Vimana Construction website.
- **Current Project Status:** Phase 02 — Hosting Requirements & Documentation Update Complete (No code changes made).
- **Last Updated:** 2026-12-28

---

## 1. Project Summary

The repository at `c:\xampp\htdocs\vimana-construction` is a **static multi-page marketing website** built with plain HTML5, CSS3, and vanilla JavaScript. It has **no build step**, **no package manager**, **no backend server code**, and **no database**.

- **Repository Root:** `c:\xampp\htdocs\vimana-construction`
- **Git Branch:** `main` (in sync with `origin/main`)
- **Latest Commit:** `ee6d5bb` — `create privacy policy page`
- **Uncommitted Working Tree Changes (pre-existing prior to Phase 01):**
  - Deleted: `temp.css`, `temp.html`, `temp.js` (not restored or altered during Phase 01).
- **Active Pages:** 6 HTML files (`index.html` + 5 pages in `src/page/`).

## 2. Technology Stack (Verified)

| Layer | Technology | Evidence |
|---|---|---|
| Markup | HTML5 | `index.html`, `src/page/*.html` |
| Styling | Vanilla CSS3 (with CSS Custom Properties) | `src/css/*.css` (8 files, ~8,409 lines total) |
| Scripting | Vanilla JavaScript (ES6+) | `src/js/*.js` (7 files, ~1,146 lines total) |
| Icons | Lucide Icons (`@latest` via jsDelivr CDN) + inline SVGs | `<script src="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js">` |
| Fonts | Google Fonts (`Plus Jakarta Sans`, `Manrope`, `Syne`) | `<link>` tags & `@import` in `header-footer.css` |
| Maps | Google Maps Embed `<iframe>` | `src/page/contact.html` |
| Backend / API | **None** | No PHP, Node.js, Python, or API files exist |
| Database | **None** | No SQL, ORM, or config files exist |
| Package Manager / Bundler | **None** | No `package.json`, `composer.json`, or build config |
| Environment Files | **None** | No `.env` or server config files (`.htaccess`, etc.) |

## 3. Relevant Technical Findings

1. **Brand / Content Identity Mismatch:** The site mixes three different business narratives:
   - **Header/Footer/Privacy Policy:** *Vimana Construction Chemicals* / *Vimana Industrial Construction* — waterproofing experts in Mannivakkam, Tamil Nadu, India (`+91 78454 01301`, `hello@vimana.co`).
   - **Body Copy (Home, About, Services, Projects, Contact):** Heavy structural steel fabrication, conveyors, PEB buildings, silos, London/Dubai/Frankfurt global offices, *Founded in 2001*, and leftover `BULIDX` template references in JS/CSS headers and `alert()` popups.
2. **Broken Navigation Ecosystem:** Header/mobile/footer links reference 13 HTML pages that do **not** exist in the repository (`/src/page/team.html`, `/src/page/awards.html`, `/src/page/product.html`, `/src/page/Terrace Cementitious.html`, and 9 `/src/page/projects/*.html` files).
3. **Contact Form Is Simulated:** `src/js/contact.js` performs client-side validation and simulates submission with `setTimeout` — no data is sent or stored anywhere.

## 4. Verified vs. Pending Information

- **Verified:** All files, structure, dependencies, assets, and source-code behaviors listed above.
- **Pending:** Official brand positioning (waterproofing chemicals vs. heavy structural steel vs. both), authoritative contact phone numbers, real team/project/testimonial content, backend form delivery method, and final production domain/deployment path (see [PENDING_DECISIONS.md](./PENDING_DECISIONS.md)).

## 4A. Confirmed Hosting & Environments (Updated Phase 02)

| Environment | Platform | Purpose | Deployment Timing |
|---|---|---|---|
| Local Development | **XAMPP** | Local development & testing (`http://localhost/vimana-construction/` or configured vhost) | Active during development |
| Frontend Preview | **VS Code Live Server** | Rapid local static frontend preview (typically served from repo root `/`) | Active during development |
| Temporary Live Preview | **Vercel** | Shareable staging/preview deployments for review | Temporary preview only |
| **Final Production** | **Hostinger** | Final live production website hosting (domain-root deployment planned, pending final domain & path verification) | **Only after all approved phases, fixes, QA, SEO & security checks pass** |

> **Deployment Policy:** Do **not** deploy to Hostinger during development. No PHP, database, or backend technology may be introduced without separate explicit approval.

## 5. Decisions and Constraints

- Existing UI/UX, colors, typography, layouts, and animations must be preserved during future fixes.
- No frameworks, libraries, or build tools may be introduced without explicit approval.
- Do not create a `/dist/` folder.
