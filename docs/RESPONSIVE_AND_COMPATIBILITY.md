# Responsive and Compatibility Audit — Vimana Construction Website

- **Document Purpose:** Documents CSS responsive breakpoints, mobile navigation architecture, and compatibility observations.
- **Current Project Status:** Phase 01 — **Static Analysis Only** (No live desktop/tablet/mobile browser testing performed yet).
- **Last Updated:** 2026-12-28

---

## 1. Breakpoints Used Across Stylesheets (Verified)

| Stylesheet | Breakpoints Present |
|---|---|
| `header-footer.css` | `max-width: 1200px`, `1024px`, `991px`, `768px`, `480px` |
| `main.css` | `min-width: 2048px`; `max-width: 1024px`, `768px` |
| `about.css` | `min-width: 2048px`, `1400px`; `max-width: 1199px`, `1024px`, `991px`, `768px`, `767px` |
| `service.css` | `min-width: 2048px`, `1400px`; `max-width: 1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px`, `480px` |
| `project.css` | `min-width: 2048px`, `1400px`; `max-width: 1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px` |
| `contact.css` | `min-width: 2048px`, `1400px`; `max-width: 1200px`, `1199px`, `1024px`, `991px`, `768px`, `767px`, `480px` |
| `privacy.css` | `min-width: 2560px`, `1600px`; `max-width: 1200px`, `992px`, `768px`, `576px`, `375px` |
| `floating.css` | **None** |

## 2. Static Responsive & Compatibility Risks

1. **Inconsistent Breakpoint Thresholds (`ISS-024`):** Stylesheets mix `991px` vs `992px`, `767px` vs `768px`, and `1199px` vs `1200px`. At exact boundary viewports (e.g., `768px` or `992px`), rules may activate inconsistently.
2. **Mobile Menu Accordions (`ISS-013`):** Nested `<a href>` inside `<button class="vm-mobile-toggle">` behaves inconsistently on mobile touch devices and screen readers (tapping the label navigates instead of toggling, or toggles and navigates simultaneously).
3. **Mobile Menu Resize Handling (Verified Good):** `nav-footer.js` closes the mobile menu automatically when `window.innerWidth > 991`, on outside click, and on `Escape`.
4. **Hardcoded Carousel Gap (`main.js:169`):** `const gap = 32;` may cause slight slide misalignment on mobile viewports if CSS gap changes at smaller breakpoints; also lacks a `resize` handler to recalculate `translateX`.
5. **Floating Action Stack (`floating.css`):** Fixed at `bottom: 90px; right: 30px;` with no mobile breakpoint adjustments — may overlap footer links or content on narrow mobile screens (requires runtime verification).
6. **Accessible Table Scroll (`privacy.html:806`):** Data usage table is properly wrapped in a scrollable `role="region" tabindex="0"` container.
7. **Browser Feature Dependencies:** Uses CSS `backdrop-filter`, CSS Grid, CSS Custom Properties, `IntersectionObserver`, and ES6 optional chaining (`?.`). Supported by all modern evergreen browsers; `privacy.js` includes a fallback when `IntersectionObserver` is absent, while `main.js`, `about.js`, `service.js`, `project.js`, and `contact.js` do not.

## 3. Verified vs. Pending

- **Verified:** All `@media` breakpoints, JS event handling, and HTML container structures from source code.
- **Pending (Requires Runtime Testing):**
  - Desktop (`1920×1080`, `1440×900`, `1280×720`) layout & overflow check.
  - Tablet (`1024×768`, `768×1024`) layout & nav dropdown check.
  - Mobile (`414×896`, `390×844`, `360×800`) menu, accordion, carousel, FAB overlap, and horizontal overflow check.
  - Cross-browser verification (Chrome, Edge, Firefox, Safari).

## 4. Decisions and Constraints

- Do not claim responsive pass/fail until runtime viewport tests are executed and recorded.
