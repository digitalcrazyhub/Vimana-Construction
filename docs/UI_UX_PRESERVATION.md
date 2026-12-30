# UI/UX Preservation Baseline — Vimana Construction Website

- **Document Purpose:** Records the existing visual design tokens, typography, layout structure, and strict preservation rules so future fixes never alter the approved appearance.
- **Current Project Status:** Active & Locked — expanded with detailed UI/UX Design System documentation.
- **Last Updated:** 2026-12-28

---

## 1. Non-Negotiable Preservation Rules

1. Do **not** redesign any existing page, header, footer, hero, card, section, or button.
2. Do **not** change existing colors, typography, spacing, border radii, shadows, animations, or visual hierarchy unless explicitly instructed.
3. Do **not** remove existing sections or interactive effects.
4. Any HTML/CSS fix (e.g., fixing `<a>` inside `<button>`, fixing undefined CSS variables, fixing duplicate IDs) must result in **identical visual rendering**.

## 2. Existing Design Tokens (Verified in `src/css/header-footer.css`)

| Token | Value | Role |
|---|---|---|
| `--vm-primary` | `#2F5AA8` | Primary brand blue |
| `--vm-primary-glow` | `#4C7BD1` | Blue highlight / glow |
| `--vm-accent` | `#18A85B` | Secondary brand green |
| `--vm-accent-glow` | `#2CC873` | Green highlight / glow |
| `--vm-charcoal` | `#1A2238` | Dark neutral / headings |
| `--vm-charcoal-soft` | `#3C4666` | Secondary dark neutral |
| `--vm-muted` | `#6B7391` | Muted body text |
| `--vm-border` | `#E5E9F2` | Subtle borders & dividers |
| `--vm-bg` | `#ffffff` | Primary surface background |
| `--vm-soft` | `#F4F7FB` | Soft alternate surface |
| `--vm-radius` | `1rem` | Default corner radius |
| `--vm-gradient-brand` | `linear-gradient(135deg, #2F5AA8 0%, #3F6BC0 45%, #18A85B 100%)` | Brand gradient |
| `--vm-gradient-cta` | `linear-gradient(135deg, #1E3A78 0%, #2F5AA8 50%, #18A85B 100%)` | CTA gradient |

### Additional Legacy Palette Observed in Page HTML/CSS
- Accent orange (`#FF5E14` referenced in `index.html` inline SVGs and `bldx-btn-orange` class names — note: check rendered color in CSS before assuming orange vs blue/green theme).
- Accent green (`#18A85B` inline SVG icons on Home & About).
- Accent blue (`#2F5AA8` inline SVG icons on Services, Projects, Home Blog).

## 3. Typography (Verified)

- **Primary Body / UI Font:** `"Plus Jakarta Sans"`, `"Manrope"`, system sans-serif fallback.
- **Display Font (`index.html`):** `"Syne"` (weights 600, 700, 800).
- **Subpage Display Font:** `"Manrope"` (weights 600, 700, 800).

## 4. Layout & Interaction Characteristics to Preserve

- **Fixed Header (`#vmHeader`):** White translucent glass header (`backdrop-filter: blur(18px)`), logo height `100px`, centered nav links with 2 dropdown menus (`About Us`, `Projects`), right-aligned phone CTA pill, mobile hamburger button (`<= 991px`).
- **Dark CTA Footer (`.vm-footer`):** Watermark `VIMANA`, 4-column grid (logo/desc/socials, Quick Links, Quick Services, Contact), bottom copyright bar.
- **Subpage Hero Banner (`.pitabt-hero-section`):** Consistent across About, Services, Projects, and Contact with breadcrumb, title, and subtitle.
- **Privacy Policy Hero (`.vm-policy-hero`):** Distinct dark grid hero with animated orbs and meta glass card.
- **Motion:** Scroll-reveal animations (`fade-up`, `fade-left`, `fade-right`, `scale-in`), animated counters, button ripple effect, testimonial slider auto-play, FAQ accordion smooth `max-height` transitions, infinite logo marquee.

## 5. Verified vs. Pending

- **Verified:** All CSS token values, font families, and component layouts from source code.
- **Pending:** Visual baseline screenshots (desktop 1440px, tablet 768px, mobile 390px) have **not** been captured yet and should be recorded before making any visual-affecting edits in Phase 02+.

## 6. Detailed Design System References (Added in UI/UX Audit)

For authoritative, granular specifications extracted directly from the existing source code, consult:

- [UI_UX_DESIGN_SYSTEM.md](./UI_UX_DESIGN_SYSTEM.md) — Brand identity, full colour palette, typography, containers, radii, shadows, gradients.
- [UI_UX_COMPONENT_SPECIFICATIONS.md](./UI_UX_COMPONENT_SPECIFICATIONS.md) — Header, footer, buttons, subpage hero, cards, forms, lightboxes, sliders.
- [UI_UX_PAGE_SPECIFICATIONS.md](./UI_UX_PAGE_SPECIFICATIONS.md) — Individual section sequence and inconsistencies for all 6 pages.
- [UI_UX_RESPONSIVE_SPECIFICATIONS.md](./UI_UX_RESPONSIVE_SPECIFICATIONS.md) — All existing CSS breakpoints and responsive behaviours.
- [UI_UX_INTERACTION_AND_ANIMATION.md](./UI_UX_INTERACTION_AND_ANIMATION.md) — Transitions, `@keyframes`, and JS triggers.
- [UI_UX_REFERENCE_RULES.md](./UI_UX_REFERENCE_RULES.md) — Mandatory frontend development rules (A–H).

## 7. Decisions and Constraints

- Before changing any CSS variable flagged in `ISS-010` or fixing `floating.css` (`ISS-011`), confirm the visual result matches the intended brand palette.
- **Verified:** Prompt 06 fixes (`VIS-001`, `VIS-007`, `VIS-008`) implemented with zero visual redesign and live-verified across all 6 pages × 5 viewports (`30/30` 0px overflow, `0` console errors on fixed assets, equal `437px` blog cards). `VIS-002` explicitly deferred pending genuine ISO 9001 certificate scan (`PD-007`).
