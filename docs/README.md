# Vimana Construction Website — Documentation Index

- **Document Purpose:** Central index and navigation hub for all authoritative project documentation.
- **Current Project Status:** Prompt 19 (Stage 6D — Batch 1 `PERF-001`–`PERF-005`) Implemented; Live Browser Regression Blocked (Permission Timeout).
- **Last Updated:** 2026-12-29

---

## Documentation Directory

| # | Document | Purpose | Status |
|---|---|---|---|
| 1 | [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) | Executive summary, brand identity, technology stack, pages, and scope | Verified (source inspection) |
| 2 | [PROJECT_GOVERNANCE.md](./PROJECT_GOVERNANCE.md) | Mandatory 8-step workflow, strict rules, one-task-at-a-time execution | Active / Mandatory |
| 3 | [PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md) | Directory structure, page/CSS/JS mapping, shared layout & assets | Verified (source inspection) |
| 4 | [SOURCE_CODE_AUDIT.md](./SOURCE_CODE_AUDIT.md) | Detailed audit of HTML, CSS, JavaScript, backend, and assets | Verified (static analysis) |
| 5 | [BUGS_AND_ISSUES.md](./BUGS_AND_ISSUES.md) | Master issue register (P0–P3) with IDs, evidence, impact, and fixes | Verified (static analysis) |
| 6 | [UI_UX_PRESERVATION.md](./UI_UX_PRESERVATION.md) | Baseline visual tokens, typography, layout & preservation rules | Active / Locked |
| 7 | [COMPONENT_INVENTORY.md](./COMPONENT_INVENTORY.md) | Inventory of shared and page-specific components & interactive widgets | Verified (source inspection) |
| 8 | [DATABASE_AND_API_DOCUMENTATION.md](./DATABASE_AND_API_DOCUMENTATION.md) | Backend, database, and API status (currently N/A — static frontend) | N/A (documented) |
| 9 | [SEO_AND_PERFORMANCE_AUDIT.md](./SEO_AND_PERFORMANCE_AUDIT.md) | Meta tags, canonicals, sitemap/robots, Core Web Vitals & asset weight | Verified (static analysis) |
| 10 | [RESPONSIVE_AND_COMPATIBILITY.md](./RESPONSIVE_AND_COMPATIBILITY.md) | Breakpoints, mobile menu behavior, and browser compatibility notes | Static only (runtime pending) |
| 11 | [SECURITY_AUDIT.md](./SECURITY_AUDIT.md) | External links, CDN dependencies, form handling, privacy & hardening | Verified (static analysis) |
| 12 | [TESTING_STRATEGY.md](./TESTING_STRATEGY.md) | Verification approach, checklists, and distinction of static vs runtime | Defined (not yet executed) |
| 13 | [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | Prioritized, phase-by-phase remediation sequence (awaiting approval) | Proposed (not started) |
| 14 | [CHANGELOG.md](./CHANGELOG.md) | Chronological record of project audits, docs, and approved changes | Active |
| 15 | [PENDING_DECISIONS.md](./PENDING_DECISIONS.md) | Open questions, content conflicts, and decisions requiring owner approval | Awaiting approval |
| 16 | [UI_UX_DESIGN_SYSTEM.md](./UI_UX_DESIGN_SYSTEM.md) | Actual colour palette, typography, layout/spacing, borders & shadows | Verified (static CSS) |
| 17 | [UI_UX_COMPONENT_SPECIFICATIONS.md](./UI_UX_COMPONENT_SPECIFICATIONS.md) | Header, footer, buttons, cards, forms, modals, sliders & banners | Verified (static source) |
| 18 | [UI_UX_PAGE_SPECIFICATIONS.md](./UI_UX_PAGE_SPECIFICATIONS.md) | Independent page-by-page layout & section sequence audit (all 6 pages) | Verified (static source) |
| 19 | [UI_UX_RESPONSIVE_SPECIFICATIONS.md](./UI_UX_RESPONSIVE_SPECIFICATIONS.md) | Existing breakpoints and responsive component behaviour | Static only (runtime pending) |
| 20 | [UI_UX_INTERACTION_AND_ANIMATION.md](./UI_UX_INTERACTION_AND_ANIMATION.md) | Transitions, `@keyframes` inventory, and JS interaction matrix | Static only (runtime pending) |
| 21 | [UI_UX_REFERENCE_RULES.md](./UI_UX_REFERENCE_RULES.md) | Mandatory frontend design-system rules (aligned to global 10-step workflow) | Active / Mandatory |
| 22 | [FOLDER_STRUCTURE_SPECIFICATION.md](./FOLDER_STRUCTURE_SPECIFICATION.md) | Existing inventory, proposed target structure & file-by-file migration plan | Pending Approval |
| 23 | [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md) | Pure-HTML `/components/` architecture, Fetch loader, CSS & JS organisation | Pending Approval |
| 24 | [BACKEND_ARCHITECTURE.md](./BACKEND_ARCHITECTURE.md) | Isolated PHP `/backend/` layers, JSON API contract, PDO & security rules | Pending Approval |
| 25 | [DATABASE_ARCHITECTURE.md](./DATABASE_ARCHITECTURE.md) | MySQL candidate entities, relationships, security & backup guidelines | Pending Approval |
| 26 | [ENVIRONMENT_AND_PATH_STRATEGY.md](./ENVIRONMENT_AND_PATH_STRATEGY.md) | Relative-path strategy & XAMPP / Live Server / Vercel / Hostinger matrix | Pending Approval |
| 27 | [ui-ux-baseline/README.md](./ui-ux-baseline/README.md) | Baseline folder, MCP write limitation & subagent artifact paths | Tested (Partial Write) |
| 28 | [ui-ux-baseline/verification-report.md](./ui-ux-baseline/verification-report.md) | Live browser-verified Prompt 04 report & `VIS-001`–`VIS-011` register | Tested |
| 29 | [phase-04a-defect-correction-plan.md](./phase-04a-defect-correction-plan.md) | Root-cause analysis & verified results for `VIS-001`, `VIS-007`, `VIS-008` (`VIS-002` deferred) | Tested |
| 30 | [phase-07-remaining-issues-audit.md](./phase-07-remaining-issues-audit.md) | Fresh audit of remaining P1–P3 issues, 163 live 404 links & security scan | Tested |
| 31 | [phase-08-navigation-and-asset-correction-plan.md](./phase-08-navigation-and-asset-correction-plan.md) | Verified plan & Prompt 09 live-tested results for `ISS-003`, `ISS-004`, `ISS-005`, `ISS-017`, `VIS-010` | Tested |
| 32 | [phase-10-final-folder-structure-and-migration-plan.md](./phase-10-final-folder-structure-and-migration-plan.md) | Complete 30-file mapping, 359-path audit & 7-stage migration plan | Approved |
| 33 | [phase-11-destination-folders-creation.md](./phase-11-destination-folders-creation.md) | Stage 2: 9 approved empty folders + minimal `.gitignore` created | Implemented |
| 34 | [phase-12-controlled-file-migration.md](./phase-12-controlled-file-migration.md) | Stage 3: 28/28 files moved with SHA-256 verification (paths pending Stage 4) | Implemented |
| 35 | [phase-13-path-reference-audit-and-correction-plan.md](./phase-13-path-reference-audit-and-correction-plan.md) | Stage 4A: 571 refs audited; exact 207-path Stage 4B correction inventory | Tested |
| 36 | [phase-14-path-correction-implementation.md](./phase-14-path-correction-implementation.md) | Stage 4B: 207/207 path updates applied & 6/6 root pages live-verified PASS | Tested |
| 37 | [phase-15a-shared-component-extraction-audit.md](./phase-15a-shared-component-extraction-audit.md) | Stage 5A: 6-page header/footer diff, CSS/JS deps & `component-loader.js` plan | Tested |
| 38 | [phase-15b-privacy-canary-implementation.md](./phase-15b-privacy-canary-implementation.md) | Stage 5B: `privacy.html` shared component canary & live verification PASS | Tested |
| 39 | [phase-15c-shared-component-rollout.md](./phase-15c-shared-component-rollout.md) | Stage 5C: All 6 pages migrated to shared header/footer & live-verified PASS | Tested |
| 40 | [phase-16a-comprehensive-website-qa-audit.md](./phase-16a-comprehensive-website-qa-audit.md) | Stage 6A: 36-viewport QA, SEO, a11y, perf & security audit (`QA-001` added) | Tested |
| 41 | [phase-16b-html-accessibility-quick-fixes.md](./phase-16b-html-accessibility-quick-fixes.md) | Stage 6B: `ISS-012`–`015`, `ISS-025`, `QA-001` & Lucide `1.96.0` pin live-verified | Tested |
| 42 | [phase-18-performance-asset-optimization-audit.md](./phase-18-performance-asset-optimization-audit.md) | Stage 6C: Performance, image (`7.45 MB`), CSS/JS & `PERF-001`–`012` audit | Tested |
| 43 | [phase-19-batch-1-safe-performance-optimization.md](./phase-19-batch-1-safe-performance-optimization.md) | Stage 6D: Batch 1 `PERF-001`–`005` implemented (live regression blocked) | Implemented |

## Verification Basis

- **Source-Code Verified:** All file paths, line numbers, selectors, broken links, asset sizes, missing files, duplicate IDs, and JS logic findings were inspected directly from `c:\xampp\htdocs\vimana-construction` on 2026-12-28.
- **Runtime Verification Status:** **Not performed in Phase 01.** Browser rendering, console errors, interactive flows, mobile viewport rendering, and Lighthouse scores have not yet been runtime-tested.

## Constraints & Governance Reminder

- Do **not** modify source code without an explicit future implementation instruction.
- Follow the mandatory 10-step Global Documentation & Development Workflow in [PROJECT_GOVERNANCE.md](./PROJECT_GOVERNANCE.md) for every future task.
- Treat the entire `docs/` directory as one synchronised single source of truth — update all relevant documents side-by-side when any change or decision is approved.
- Treat [BUGS_AND_ISSUES.md](./BUGS_AND_ISSUES.md) and [PENDING_DECISIONS.md](./PENDING_DECISIONS.md) alongside the UI/UX docs before planning any future task.
