# Testing Strategy — Vimana Construction Website

- **Document Purpose:** Defines verification methods, manual QA checklists, and the strict distinction between static analysis and runtime testing.
- **Current Project Status:** Defined in Phase 01 (**Not yet executed at runtime**).
- **Last Updated:** 2026-12-28

---

## 1. Current Testing Status

| Verification Type | Phase 01 Status | Notes |
|---|---|---|
| Static HTML/CSS/JS Inspection | **Completed** | All 6 HTML, 8 CSS, and 7 JS files inspected |
| Asset & Link Existence Audit | **Completed** | Verified against local filesystem |
| Browser Runtime & Console Check | **Not Performed** | Scheduled for Phase 02+ after explicit approval |
| Interactive Widget Testing | **Not Performed** | Accordions, sliders, filters, lightboxes, forms, mobile menu |
| Responsive Viewport Testing | **Not Performed** | Desktop, tablet, mobile visual checks |
| Cross-Browser Compatibility | **Not Performed** | Chrome, Edge, Firefox, Safari |
| Performance / Lighthouse Audit | **Not Performed** | LCP, CLS, INP baseline pending |

## 2. Mandatory Post-Fix Test Checklist (For Phase 02+)

After **any** authorized code change:

1. **Console & Network:** Zero JS runtime errors, zero 404 requests for internal CSS/JS/assets/links.
2. **Navigation:** Every header, dropdown, logo, mobile menu, and footer link resolves to an intended page or anchor.
3. **Interactive Flows:**
   - Mobile menu opens/closes via button, link click, outside click, `Escape`, and resize `> 991px`.
   - Mobile dropdown accordions expand/collapse cleanly without unintended navigation.
   - FAQ accordions expand/collapse on Home, About, and Projects.
   - Testimonial carousel dots and auto-play advance accurately on Home.
   - Project category filter buttons filter items correctly on Projects.
   - Lightboxes open the correct image and close via button, backdrop click, and `Escape` on About & Projects.
   - Contact form validates all required fields, email/phone regex, privacy checkbox, and (once integrated) submits cleanly.
   - Floating `#toTop` and back-to-top buttons appear on scroll and smoothly scroll to top.
4. **Visual Regression / UI Preservation:** Confirm side-by-side against Phase 01 baseline screenshots that colors, typography, spacing, layouts, and animations are unchanged.
5. **Responsive Checks:** Test at `1920px`, `1440px`, `1024px`, `768px`, `414px`, and `360px` with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
6. **HTML Validation:** Confirm zero duplicate IDs and valid nesting (e.g., no `<a>` inside `<button>`).

## 3. Verified vs. Pending

- **Verified:** Static test matrix completed; strategy documented.
- **Pending:** Capture pre-fix visual baseline screenshots and run the first runtime QA pass under an authorized Phase 02 task.

## 4. Decisions and Constraints

- Never report a fix or feature as "tested" unless it was actually executed and verified in a browser or automated check.
