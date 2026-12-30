# Project Governance — Vimana Construction Website

- **Document Purpose:** Mandatory development rules, change-control workflow, and approval gates for all future work on the Vimana Construction website.
- **Current Project Status:** Active & Mandatory (updated with Global Project Documentation Governance).
- **Last Updated:** 2026-12-28

---

## 1. Strict Development Rules

All contributors and AI agents must obey these rules across every phase:

1. Preserve the existing website UI/UX and visual design completely.
2. Do not redesign any existing page or component.
3. Do not change existing colours, typography, spacing, layouts, animations, or visual elements without explicit approval.
4. Do not delete existing sections or functionality.
5. Do not modify, rename, move, or overwrite existing source code files during audit/documentation phases.
6. Do not install, update, or remove dependencies.
7. Do not introduce new frameworks, libraries, or technologies.
8. Do not create unnecessary files or folders.
9. Do not create a `/dist/` folder.
10. Never assume how a feature works — inspect the actual source code.
11. Identify problems before proposing corrections.
12. Never begin coding without an explicit future implementation instruction.

## 2. Mandatory 10-Step Global Documentation & Development Workflow

Every task across the entire project lifecycle (UI/UX, new/existing pages, sections, components, HTML, CSS, JS, approved backend, SEO, performance, security, testing, and deployment) must follow this exact sequence:

- **Step 1:** Read existing documentation (`docs/README.md`, `docs/PROJECT_GOVERNANCE.md`, relevant technical & UI/UX docs, related issue records, `PENDING_DECISIONS.md`, and latest `CHANGELOG.md`).
- **Step 2:** Understand the requested change.
- **Step 3:** Identify all affected Markdown documents.
- **Step 4:** Update the relevant Markdown files side-by-side with the new requirement (update only relevant documents; keep cross-references and index consistent).
- **Step 5:** Identify conflicts, missing information, and decisions requiring approval.
- **Step 6:** Obtain approval where necessary.
- **Step 7:** Implement **only** the specifically authorised task.
- **Step 8:** Test the implementation.
- **Step 9:** Update documentation with the actual implementation and verification results (preserve existing UI/UX).
- **Step 10:** Update [CHANGELOG.md](./CHANGELOG.md) and wait for the next instruction.

> **Single Source of Truth & Conflict Management:** All approved requirements, architecture decisions, design specs, technical rules, and testing standards live in `docs/`. If two or more Markdown files conflict, do **not** arbitrarily choose one: identify the conflict, check whether an explicitly approved newer decision resolves it, otherwise ask for clarification, and update all affected documents together after approval. A newer unapproved assumption must never override an older approved requirement.

## 2A. Standard Status Vocabulary

Use only these accurate statuses across project documentation:
- `Proposed` · `Pending Approval` · `Approved` · `In Progress` · `Implemented` · `Tested` · `Rejected` · `Superseded`

Never mark an issue as fixed or tested without concrete evidence. No individual Markdown file should be treated as an isolated reference — all relevant documents must remain synchronised.

## 3. One-Task-At-A-Time Execution Policy

- Never execute the entire development roadmap in a single session.
- Never combine multiple future phases into one implementation.
- Work only on the currently authorised task.
- After completing each task, report the results and wait for the next instruction.
- Do not automatically proceed to the next task.
- Do not start coding merely because an audit identifies a problem.

## 4. Priority Classification Standard

| Priority | Definition | Example |
|---|---|---|
| **P0 – Critical** | Security risks, data loss, or major application failure | Hardcoded local machine path leaking user path & breaking image; unauthenticated/exposed secrets |
| **P1 – High** | Major functionality failure | Non-functional forms, broken navigation links (404s), wrong phone numbers, broken modals/buttons |
| **P2 – Medium** | Partial functionality or compatibility problems | Undefined CSS variables, duplicate IDs, invalid HTML nesting, JS edge-case errors, placeholder copy |
| **P3 – Low** | Minor coding, SEO, or performance improvements | Missing canonical/OG/schema tags, unoptimized images, duplicate font/script calls, code cleanup |

## 5. Issue Traceability Standard

Every logged issue in [BUGS_AND_ISSUES.md](./BUGS_AND_ISSUES.md) must carry:
- Unique ID (`ISS-XXX`)
- File path and line/function reference
- Problem description & concrete evidence
- Potential impact
- Recommended correction
- Priority (`P0`–`P3`)
- Dependencies or approvals required

## 6. Environment & Final Deployment Governance (Added Phase 02)

- **Development & Preview Environments:**
  - **XAMPP** — local development and testing.
  - **VS Code Live Server** — frontend preview.
  - **Vercel** — temporary live preview only.
- **Final Production Hosting:** **Hostinger** (planned domain-root deployment, subject to final domain and deployment-path verification).
- **Mandatory Deployment Gate:** Final deployment to Hostinger is permitted **only after** all of the following are completed and approved:
  1. All approved requirements completed.
  2. All identified coding issues corrected.
  3. All missing functionality addressed.
  4. Responsive testing completed.
  5. Functional testing completed.
  6. SEO requirements completed (after domain confirmation).
  7. Security checks completed.
  8. Final production verification explicitly approved by the owner.
- **Strict Rules:** Do not deploy to Hostinger during development. Do not introduce PHP, databases, or other backend technologies unless separately approved. Do not finalize canonical or production SEO URLs until the domain is confirmed.

## 7. Verified vs. Pending

- **Verified:** Governance rules, workflow, classification standards, and hosting/deployment gates are documented and active.
- **Pending:** Owner sign-off on Phase 02 documentation and authorization for the next implementation task.

## 8. Decisions and Constraints

- This document overrides ad-hoc coding decisions. Changes to governance itself require explicit owner approval.
