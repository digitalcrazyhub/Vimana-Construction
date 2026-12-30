# UI/UX Responsive Specifications — Vimana Construction Website

- **Document Purpose:** Documents all existing CSS media query breakpoints and responsive transformations across desktop, tablet, and mobile.
- **Current Project Status:** **Static Source-Code Audit Only** (No live browser viewport testing performed yet).
- **Last Updated:** 2026-12-28

> **Do Not Invent Breakpoints:** All breakpoints listed below are extracted directly from the existing CSS files.

---

## 1. Existing Breakpoint Inventory

| Stylesheet | Min-Width (Large / 4K) | Max-Width (Desktop → Mobile) |
|---|---|---|
| `header-footer.css` | — | `1200px`, `1024px`, `991px`, `768px`, `480px` |
| `main.css` | `2048px` | `1024px`, `768px` |
| `about.css` | `1400px`, `2048px` | `1199px`, `1024px`, `991px`, `768px`, `767px` |
| `service.css` | `1400px`, `2048px` | `1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px`, `480px` |
| `project.css` | `1400px`, `2048px` | `1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px` |
| `contact.css` | `1400px`, `2048px` | `1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px`, `480px` |
| `privacy.css` | `1600px`, `2560px` | `1200px`, `992px`, `768px`, `576px`, `375px` |
| `floating.css` | — | **None** |

## 2. Responsive Behaviour (Verified from Source)

### Header & Navigation (`header-footer.css` + `nav-footer.js`)
- **Desktop (`> 991px`):** Horizontal nav links (`gap: 35px`), hover/focus-within dropdowns, right-aligned phone pill CTA, hamburger button hidden.
- **Tablet/Mobile (`<= 991px`):** Hamburger button (`.vm-menu-btn`) appears; `.vm-mobile-menu` toggles via `.vm-open`; dropdowns convert into click-to-toggle accordions (`.vm-mobile-dropdown.vm-open-sub`).
- **Auto-Close on Resize:** `nav-footer.js` closes `.vm-mobile-menu` automatically when `window.innerWidth > 991`.

### Footer (`header-footer.css`)
- **Desktop:** 4 columns (`1.2fr 0.5fr 1.6fr 1.2fr`).
- **Tablet (`<= 1024px`):** Reflows grid columns (2-column layout behavior in CSS).
- **Mobile (`<= 768px` / `<= 480px`):** Single-column stacked layout (`grid-template-columns: 1fr`).

### Floating Action Stack (`floating.css` — `index.html`)
- Fixed at `bottom: 90px; right: 30px;` across **all** viewport sizes (no mobile media query). Must be runtime-tested on narrow screens (`360px`–`414px`) for overlap.

### Tables & Containers
- `privacy.html` data usage table sits inside `.vm-policy-table-wrap` (`role="region" tabindex="0"`) for horizontal scrolling on narrow viewports.
- 4K screens (`>= 2048px`) expand `--bldx-container-max` from `1320px` to `1800px` (`privacy.css` expands at `1600px` and `2560px`).

## 3. Existing Inconsistencies
- Mixed thresholds: `991px` vs `992px`, `767px` vs `768px`, and `1199px` vs `1200px` across files (`ISS-024`).
- `main.css` lacks `480px` / `576px` mobile fine-tuning rules present in `service.css`, `contact.css`, and `privacy.css`.
- `floating.css` has zero responsive rules.

## 4. Verified vs. Pending
- **Verified:** All `@media` breakpoints and responsive CSS/JS logic from source files.
- **Verified (Live Chrome Browser Testing — Prompt 06 Post-Fix):**
  - **30/30 PASS — 0px horizontal overflow** across all 6 pages × all 5 viewports:
    - `1440×900`: `1425 / 1440` (all 6 pages)
    - `1920×1080`: `1905 / 1920` (all 6 pages)
    - `768×1024`: `768 / 768` (all 6 pages; was `784` on 5 pages)
    - `390×844`: `390 / 390` (all 6 pages; was `439`)
    - `375×812`: `375 / 375` (all 6 pages; was `432–438`)
  - Fix applied (`VIS-007`): `.bldx-footer-cta-wrapper { overflow: hidden; }` (`header-footer.css:555`) + surgical `overflow-x: clip;` on the 11 verified overflowing sections (`main.css`, `about.css`, `service.css`, `project.css`, `contact.css`). No global `overflow-x: hidden`.
  - `privacy.html` data table horizontal scroll verified **PASS** at `390×844`.
  - `index.html` mobile menu open & accordion toggle verified **PASS** at `390×844`.
