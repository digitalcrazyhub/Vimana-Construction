# UI/UX Component Specifications — Vimana Construction Website

- **Document Purpose:** Detailed specification of all reusable and repeated UI components based on existing HTML/CSS source code.
- **Current Project Status:** Source-code verified (**runtime rendering not performed**).
- **Last Updated:** 2026-12-28

---

## 1. Header (`#vmHeader` — `src/css/header-footer.css`)
- **Positioning:** `position: fixed; top: 0; left: 0; width: 100%; z-index: 999`.
- **Surface:** `background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(18px); box-shadow: 0 8px 25px rgba(0,0,0,.08)`.
- **Scrolled State (`.vm-scrolled`, toggled at `scrollY > 40`):** Upgrades shadow to `var(--vm-shadow-card-hover)`.
- **Inner Layout (`.vm-nav-wrapper`):** `max-width: 1200px`, `padding: 18px 20px`, flex row `space-between`, centered vertically.
- **Logo (`.vm-logo-img`):** `height: 100px; width: auto`.
- **Desktop Navigation (`.vm-nav-links .nav-item`):** Horizontal flex row, `gap: 35px`, `font-weight: 600`, colour `#000000`, hover `var(--vm-primary)`.
- **Dropdowns (`.vm-dropdown-menu`):** Appears on `:hover` / `:focus-within`, `min-width: 260px` (`560px` 2-column grid for `.vm-dropdown-menu--wide`), `border: 1px solid var(--vm-border)`, `border-radius: var(--vm-radius)`, `padding: 10px`, `z-index: 1000`. Caret rotates `180deg`.
- **Right CTA (`.vm-nav-right a`):** Pill button (`.vm-btn-primary`), phone icon + `+91 78454 01301`, `gap: 10px`.
- **Mobile Trigger (`.vm-menu-btn`):** Shown at `<= 991px`, `54px × 54px` circle, background `#1c2e4e`, hover `var(--vm-accent)`, white icon.
- **Mobile Menu (`.vm-mobile-menu`):** Accordion submenus toggled by `.vm-mobile-toggle` (`.vm-open-sub`). *Known HTML issue:* `<a>` nested inside `<button>` (`ISS-013`).

## 2. Footer (`.vm-footer` — `src/css/header-footer.css`)
- **Grid Structure (`.vm-footer-grid`):** `grid-template-columns: 1.2fr 0.5fr 1.6fr 1.2fr` (4 columns: Brand/Socials, Quick Links, Quick Services, Contact). Responsive collapse at `<= 1024px` / `<= 768px` (`1fr`).
- **Watermark:** `.bldx-cta-watermark` displays oversized `VIMANA` background text inside `.bldx-footer-cta-wrapper`.
- **Logo Container:** White background card (`#fff`) holding `vimana_logo.jpg`.
- **Social Links:** Facebook & Instagram inline SVG icons with hover `background: var(--vm-accent)`.
- **Bottom Bar:** Dynamic year (`#vmYear`) + `Privacy`, `Terms`, `Sitemap` links.

## 3. Buttons
- **Shared Primary Pill (`.vm-btn-primary`):** `background: var(--vm-primary)`, `color: #ffffff`, `padding: 13px 24px`, `border-radius: 50px`, `font-weight: 600`, hover `var(--vm-accent)`, `transition: background 0.3s ease`.
- **Page Primary / Orange-Named CTA (`.bldx-btn-orange`, `.bldx-abt-btn-orange`, `.bldx-srv-btn-primary`, `.bldx-pro-btn-primary`, `.bldx-contact-btn-primary`):** Uses primary brand blue/green hover tokens and ripple effect (`*-ripple`).
- **Outline Buttons:** Transparent/light-bordered secondary CTAs on dark CTA banners (e.g., `contact.html`, `project.html`, `service.html`, `about.html`).
- **Floating Action Stack (`.fab-stack` — `floating.css`, `index.html` only):** Fixed `bottom: 90px; right: 30px; z-index: 40; gap: .75rem`. Three `50px × 50px` circular buttons (`#toTop`, Call with pulse ring, WhatsApp). *Known issues:* undefined tokens & `.fab i { width: 50px; height: 50px }` (`ISS-010`, `ISS-011`).
- **Back-to-Top Buttons:** Each of `index.html`, `about.html`, `service.html`, `project.html` has its own page-prefixed fixed scroll-to-top button (`&uarr;`), shown when `scrollY > 400`.

## 4. Subpage Hero Banner (`.pitabt-hero-section`)
- Duplicated verbatim in `about.css`, `contact.css`, `project.css`, and `service.css`.
- Uses `/src/assets/about_site_1785578360375.jpg` background with subtle zoom animation (`@keyframes pitabtZoom`) + `--bldx-gradient` dark blue/green overlay.
- Contains semantic `<nav aria-label="Breadcrumb navigation">`, single `<h1>` (`.pitabt-title`), and lead paragraph (`.pitabt-description`).
- **Exception:** `privacy.html` uses its own distinct dark animated grid hero (`.vm-policy-hero`) with floating blurred orbs and a glass metadata card.

## 5. Cards, Forms, Lightboxes & Sliders
- **Cards:** White surface (`#FFFFFF`), `--bldx-border-light` (`#E2E8F0`), `--bldx-radius-md` (`12px`) or `--bldx-radius-lg` (`20px`), `--bldx-shadow-sm` upgrading to `--bldx-shadow-md`/`lg` on hover.
- **Section Heading Tag:** Uppercase small eyebrow label + decorative horizontal accent line(s) paired with `<h2>` section title (`.bldx-tag`, `.bldx-abt-tag`, `.bldx-srv-tag`, `.bldx-pro-tag`, `.bldx-contact-tag`).
- **Contact Form (`#bldx-contact-form`):** Floating-label inputs (`.bldx-contact-field`), 2-column rows on desktop, inline error messages (`.bldx-contact-error-msg`), custom checkbox for Privacy Policy, full-width/inline submit button, green success banner (`.bldx-contact-form-success`).
- **Lightboxes:**
  - `about.html` (`#bldx-abt-lightbox`): Centered image modal with `<span>` close icon (no `Escape` key handler).
  - `project.html` (`#bldx-pro-lightbox`): Centered image modal with `<button>` close icon, `Escape` key close, and body scroll lock.
- **FAQ Accordions:** Smooth `max-height` expand/collapse with single-open accordion behavior across Home, About, and Projects.
- **Testimonial Slider (`index.html`):** Horizontal flex track translated via `translateX`, pagination dots, hover pause, 5s auto-advance.

## 6. Verified vs. Pending
- **Verified:** All component classes, dimensions, states, and differences across pages verified from CSS/HTML/JS source.
- **Pending:** Live rendered verification of hover states, dropdown clipping, and FAB overlap on mobile.
