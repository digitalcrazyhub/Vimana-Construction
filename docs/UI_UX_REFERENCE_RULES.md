# UI/UX Reference Rules — Vimana Construction Website

- **Document Purpose:** Mandatory frontend development rules ensuring every future change adheres strictly to the documented Vimana Construction design system.
- **Current Project Status:** Active & Mandatory.
- **Last Updated:** 2026-12-28

---

## Mandatory Frontend Rules

### A. Existing Page Corrections
Any update to an existing page must follow the documented design system in [UI_UX_DESIGN_SYSTEM.md](./UI_UX_DESIGN_SYSTEM.md) and [UI_UX_COMPONENT_SPECIFICATIONS.md](./UI_UX_COMPONENT_SPECIFICATIONS.md).

### B. New Pages
New pages must follow the existing brand identity, typography, colours, layout language, components, and responsive behaviour.
- Use the most relevant existing page in [UI_UX_PAGE_SPECIFICATIONS.md](./UI_UX_PAGE_SPECIFICATIONS.md) as the visual reference.
- Do **not** create an independent design system.

### C. New Sections
Any newly requested section must follow the existing section design language, spacing, typography, colour palette, and component patterns (e.g., eyebrow tag + horizontal line, `<h2>` title, `--bldx-bg-light` / `#FFFFFF` alternating surfaces).

### D. New Elements
New buttons, cards, forms, icons, banners, and other UI elements must reuse existing component specifications and CSS tokens.

### E. Section Removal
Remove sections **only** when explicitly instructed. Do not independently remove or restructure existing content.

### F. Visual Corrections
All frontend bug fixes must preserve the documented design system. A technical correction (such as fixing `<a>` inside `<button>`, undefined CSS variables, or duplicate IDs) must **never** become an opportunity for an unsolicited redesign.

### G. Design Conflicts
If a new requirement conflicts with the documented design system, **stop and ask for approval**. Do not independently invent a replacement.

### H. Documentation First (Global 10-Step Workflow)
Every frontend modification must follow the mandatory 10-step Global Documentation & Development Workflow in [PROJECT_GOVERNANCE.md](./PROJECT_GOVERNANCE.md) (read all relevant docs → understand → identify affected docs → update docs side-by-side → flag conflicts/decisions → obtain approval → implement only the authorised task → test → update docs with actual results → update [CHANGELOG.md](./CHANGELOG.md) and wait).

---

## Verified vs. Pending
- **Verified:** Rules established and aligned with [PROJECT_GOVERNANCE.md](./PROJECT_GOVERNANCE.md).
- **Pending:** Owner confirmation of open design decisions (e.g., legacy `#FF5E14` / neon green tokens, `Syne` vs `Manrope` display font, and `privacy.html` vs `.pitabt-hero-section` hero consistency).
