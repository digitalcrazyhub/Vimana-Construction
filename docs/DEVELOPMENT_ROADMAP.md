# Development Roadmap — Vimana Construction Website

- **Document Purpose:** Recommended one-task-at-a-time remediation sequence following Phase 01.
- **Current Project Status:** **PRODUCTION-READINESS AUDIT COMPLETE** — Code ready for Hostinger deployment pending final domain (`PD-008`) & `.htaccess` (`/reports/production-readiness/README.md`).
- **Last Updated:** 2026-12-29

---

> **Governance Reminder:** Execute **only one authorized task at a time**. Do not combine phases or begin coding automatically.

## Phase 01 — Project Audit, Documentation & Governance *(COMPLETE)*
- Full static source-code audit across HTML, CSS, JS, assets, SEO, security, and responsiveness.
- Created authoritative `docs/` Markdown documentation system (16 files).
- No source code modified.

## Phase 02 — Hosting Requirements & Documentation Update *(COMPLETE)*
- Confirmed **Hostinger** as final production hosting platform (domain-root target pending final verification).
- Documented **XAMPP**, **VS Code Live Server**, and **Vercel** as development/preview environments.
- Audited all 356 root-relative path references, 8 relative links, missing config files, and case-sensitivity considerations.
- Updated `PD-004` and governance deployment gates. No source code modified.

## Phase 03 — Full-Stack Architecture & Project Folder Structure *(COMPLETE — Documentation Only)*
- Documented approved stack (HTML5/CSS3/Vanilla JS/Lucide + PHP/MySQL via PDO).
- Planned strict frontend/backend separation (`/components/` pure HTML, `/backend/` PHP-only).
- Created complete file-by-file migration plan, backend/database blueprints, and environment/path strategy across XAMPP, Live Server, Vercel, and Hostinger.
- No folders created, no files moved, no source code modified.

## Phase 04a — Critical & High-Priority Defect Fixes *(IMPLEMENTED & TESTED — `VIS-002` Deferred)*
- **`VIS-001` (`ISS-001`, P0):** Resolved & live-verified (`project.html:256`).
- **`VIS-007` (P1):** Resolved & live-verified **30/30 PASS** (`header-footer.css:555` + 11 surgical section `overflow-x: clip;` rules).
- **`VIS-008` (P1):** Resolved & live-verified (`index.html:815` → `/src/assets/blog-construction-design.jpg`, Pexels `6615086`).
- **`VIS-002` (`ISS-009`, P1):** Explicitly **deferred** pending genuine ISO 9001 certificate scan (`PD-007`).

## Phase 04b — Remaining Critical & High-Priority Issues Audit *(COMPLETE — Documentation Only)*
- Audited all remaining `ISS-002`–`ISS-025`, `VIS-002`–`VIS-011`, and security hygiene; confirmed Prompt 06 regressions (`VIS-001`, `VIS-007`, `VIS-008`) remain **PASS**.
- Confirmed **163 broken internal link occurrences** live (`HTTP 404`) and documented in [phase-07-remaining-issues-audit.md](./phase-07-remaining-issues-audit.md). **No source code modified.**

## Phase 04c — Navigation & Asset Corrections *(IMPLEMENTED & TESTED — Prompt 09)*
- **`ISS-003` (P1):** Fixed all 5 subpage logos (`href="../../index.html"`, live HTTP `200`).
- **`ISS-004` (P1):** Fixed `project.html:594` (`services.html` → `service.html`, live HTTP `200`).
- **`ISS-005` (P1):** Fixed `contact.html:548` (`/src/page/product.html` → `/src/page/project.html`, live HTTP `200`).
- **`ISS-017` (P2):** Fixed `project.html:289` (`q=800` → `q=80`, live lightbox `600×397`).
- **`VIS-010` (P2):** Added favicon `<link>` to `privacy.html` (`HTTP 200`, `0` `/favicon.ico` 404).
- **`PD-014` (`workers.png`):** Owner-approved and preserved untouched across all 4 pages.

## Phase 04d — Final Folder Structure Review & Migration Planning *(COMPLETE — Planning Only)*
- Audited all 30 current non-doc files, 359 root-relative refs, 8 relative links, and 0 JS dynamic paths post-Prompt 09.
- Documented final 7-stage migration plan, component recommendation (keep `nav-footer.js` combined), and singular/plural naming check in [phase-10-final-folder-structure-and-migration-plan.md](./phase-10-final-folder-structure-and-migration-plan.md). **No folders created or files moved.**

## Phase 04 — Folder Restructuring & Path Migration *(In Progress — Stage 3 Complete)*
- **Stage 1 (Architecture Approval):** **COMPLETED** (`PD-004`, `PD-011` approved).
- **Stage 2 (Create Empty Destination Folders & `.gitignore`):** **COMPLETED (Prompt 11)** — [phase-11-destination-folders-creation.md](./phase-11-destination-folders-creation.md).
- **Stage 3 (Controlled File Migration):** **COMPLETED (Prompt 12)** — 28/28 files moved (5 HTML, 8 CSS, 7 JS, 8 images) with 100% SHA-256 match; empty `src/` dirs retained; paths **not** updated yet — [phase-12-controlled-file-migration.md](./phase-12-controlled-file-migration.md).
- **Stage 4A (Path Audit & Correction Plan):** **COMPLETED (Prompt 13)** — 571 references audited across 21 files; exact **207 outdated migration paths** identified (198 HTML root-relative + 5 `../../index.html` + 4 CSS `url()`), reconciled 1:1 with Prompt 10's 359 total — [phase-13-path-reference-audit-and-correction-plan.md](./phase-13-path-reference-audit-and-correction-plan.md).
- **Stage 4B (Path Correction Implementation):** **COMPLETED (Prompt 14)** — All **207/207** exact path corrections applied (128 HTML nav + 75 HTML resources + 4 CSS `url()`); **0 unexpected `/src/` refs** (157 excluded `ISS-002`+`ISS-009` untouched); **6/6 root pages live-verified PASS** (`HTTP 200`, `0` console errors, `0` failed local req, `0px` overflow at `1440` & `390`) — [phase-14-path-correction-implementation.md](./phase-14-path-correction-implementation.md).
- **Stage 5A (Shared Component Extraction Audit):** **COMPLETED (Prompt 15A)** — Confirmed 6/6 headers identical, 5/6 footers identical (1-char `Project`/`Projects` diff on `contact.html`), all 71 CSS rules isolated in `header-footer.css`, all active JS deps isolated in `nav-footer.js`; documented async `component-loader.js` & `privacy.html` canary strategy — [phase-15a-shared-component-extraction-audit.md](./phase-15a-shared-component-extraction-audit.md).
- **Stage 5B (`privacy.html` Canary):** **COMPLETED (Prompt 15B)** — Created `components/{header,footer}.html` & `assets/js/component-loader.js`, refactored `assets/js/nav-footer.js` (`initNavFooter()` with duplicate-init guard + backward-compat auto-init), migrated `privacy.html` only. **All live Chrome checks PASS** (`0` console errors, `0px` overflow, icons/year/mobile menu/failure path verified, untouched `index.html` backward-compat PASS) — [phase-15b-privacy-canary-implementation.md](./phase-15b-privacy-canary-implementation.md).
- **Stage 5C (Rollout to Remaining 5 Pages):** **COMPLETED (Prompt 15C)** — Migrated `index`, `about`, `service`, `project`, `contact` to `#header-placeholder` / `#footer-placeholder` + `assets/js/component-loader.js`. **All 6/6 pages live-verified PASS** (`0` console errors, `0` failed local req, `0px` overflow, `6/3` Lucide SVGs, single-init mobile menu/accordions, all page-specific interactions PASS) — [phase-15c-shared-component-rollout.md](./phase-15c-shared-component-rollout.md).
- **Stage 6A (Comprehensive Full Website QA Audit):** **COMPLETED (Prompt 16)** — **36/36 viewports PASS (`0px` overflow)**, `0` console errors, `0` failed local req, `0` security sinks; live-confirmed `about.html` `id="contact"` ×2, `2` `<a>` inside `<button>` in shared `header.html`, heading skips (`QA-001`), `about.html` missing `<main>`, `7.45 MB` image weight, and `contact.html` 169-char meta description — [phase-16a-comprehensive-website-qa-audit.md](./phase-16a-comprehensive-website-qa-audit.md).
- **Stage 6B (HTML, Accessibility & JS Quick-Fixes):** **COMPLETED (Prompt 17)** — Resolved & live-verified `ISS-012`, `ISS-013`, `ISS-014`, `ISS-015`, `ISS-025` (`<main>` + Lucide `1.96.0` pin; `about.html` lightbox `<span>` close deferred), and `QA-001` (`0` heading skips). **36/36 viewports PASS (`0px` overflow)**, `0` console errors, `0` failed local req — [phase-16b-html-accessibility-quick-fixes.md](./phase-16b-html-accessibility-quick-fixes.md).
- **Stage 6C (Performance & Asset Optimization Audit):** **COMPLETED (Prompt 18 — Audit Only)** — Inventoried all 8 images (`7.45 MB`), 8 CSS (`176.2 KB`), 8 JS (`46.5 KB`), image loading attributes, third-party URLs, and prioritized `PERF-001`–`PERF-012`. Lighthouse unavailable locally; live `evaluate_script` timed out on permission prompt — [phase-18-performance-asset-optimization-audit.md](./phase-18-performance-asset-optimization-audit.md).
- **Stage 6D (Performance Optimization & Code Cleanup):** **COMPLETED & LIVE-VERIFIED (Prompt 19)** — Cut delivered image payload `7.45 MB → ~1.38 MB` (`-81.5%`, incl. `workers.webp` `80.2 KB` `-95.9%` inside `<picture>`), completed `PERF-001`–`005`, `cache: "default"`, `#header-placeholder` height reservation, fixed 4 undefined CSS vars (`floating.css`, `service.css`), and cleaned `main.js` comment. **36/36 viewports PASS**, `0` console errors, `0` failed local req, all interactions PASS.
- **Phase 05 (`ISS-002` Missing Pages & Navigation):** **TESTED & RESOLVED (Prompt 20 & 24)** — **19/19 pages live-verified PASS** (`0` `/src/page/` refs, `0` broken `.html` links, `0` dup IDs, `0` heading skips, `0` failed local req, `0px` overflow).

## Phase 05 — Navigation, Contact Numbers & Broken CTAs *(Proposed)*
- `ISS-002` (P1): Resolve the 13 missing internal HTML page links (create pages or hide/redirect links per `PD-002`).
- `ISS-006` (P1): **COMPLETED (Prompt 21)** — Standardized `Vimana Planners & Construction`, `tel:+919087756407`, `mailto:vimanaconstructions@gmail.com`, and full address across all 19 HTML pages, shared components, and `privacy.js` (`0` old details remaining).
- `ISS-008` (P1): **COMPLETED (Prompt 23)** — Restored `#bldx-srv-quote-modal` on `service.html`, validated fields, redirected via `URLSearchParams` to `contact.html`, and safely prefilled `contact.js` for WhatsApp/Email submission.

## Phase 06 — PHP + MySQL Backend & Contact Form Integration *(Proposed — `Pending Approval`)*
- Create `/backend/` structure per [BACKEND_ARCHITECTURE.md](./BACKEND_ARCHITECTURE.md) and approved schema per [DATABASE_ARCHITECTURE.md](./DATABASE_ARCHITECTURE.md) (`PD-005`, `PD-012`).
- `ISS-007` (P1): Client-side **completed (Prompt 22)** — validated WhatsApp (`wa.me/919087756407`) + Email (`mailto:vimanaconstructions@gmail.com`) dispatch with honest status feedback and preserved form data. Future PHP/MySQL `/backend/` integration hook left ready.

## Phase 07 — Brand Content Alignment & Asset Licensing *(Proposed)*
- `ISS-015` (P2): Remove leftover `BULIDX` strings in JS `alert()` messages and headers.
- `ISS-016` (P2): Replace placeholder `Lorem ipsum`, typos, and conflicting copy with approved Vimana copy (`PD-001`).
- `ISS-018` (P2): **RESOLVED** — Replaced both signed `media.istockphoto.com` URLs on `service.html` with verified local assets. Enhanced all 10 waterproofing/repair detail pages with Common Problems, Key Benefits, and prefilled `contact.html?service=...` CTAs.

## Phase 08 — CSS, JS & HTML Quality Fixes *(Proposed)*
- `ISS-010` (P2): Resolve 4 undefined CSS variables (`floating.css`, `service.css`).
- `ISS-011` (P2): Wire `#toTop` button and verify `.fab i` sizing in `floating.css`.
- `ISS-012` (P2): Fix duplicate `id="contact"` in `src/page/about.html`.
- `ISS-013` (P2): Fix invalid `<a>` inside `<button>` in mobile menu across all 6 pages.
- `ISS-014` (P2): Guard `totalSlides > 0` in `src/js/service.js`.
- `ISS-023` (P3): Clean up dead selectors and decide behavior for About tabs / Portfolio buttons (`PD-009`).
- `ISS-025` (P3): Add `<main>` on `index.html`, keyboard-accessible lightbox close on `about.html`, pin Lucide CDN version.

## Phase 09 — SEO, Performance, QA & Hostinger Deployment Gate *(Proposed)*
- `ISS-019` (P3): **IMPLEMENTED (Prompt 25)** — Unique titles/descriptions, OG/Twitter tags, valid JSON-LD (`HomeAndConstructionBusiness` / `Service`), `robots.txt`, and 19-page `sitemap.xml` prepared for final Hostinger domain (`PD-008`).
- `ISS-020` (P3): Optimize/compress the 6.32 MB `src/assets/` images.
- `ISS-021` & `ISS-022` (P3): Deduplicate `lucide.createIcons()` and Google Fonts loading (3 CSS `@import` files); add missing favicon on `privacy.html`.
- Full responsive, functional, SEO, and security verification across XAMPP, Live Server, and Vercel preview.
- **Final Hostinger Production Deployment:** Only after all gate criteria in [PROJECT_GOVERNANCE.md](./PROJECT_GOVERNANCE.md) are passed and explicitly approved.

## Verified vs. Pending

- **Verified:** Roadmap aligns 1:1 with all 25 issues in [BUGS_AND_ISSUES.md](./BUGS_AND_ISSUES.md) and reflects confirmed Hostinger deployment gates.
- **Pending:** Owner approval of next phase and resolution of remaining open decisions (`PD-001`–`PD-010`) in [PENDING_DECISIONS.md](./PENDING_DECISIONS.md).
