# Component Inventory — Vimana Construction Website

- **Document Purpose:** Catalog of all shared and page-specific UI components, scripts, and interactive states.
- **Current Project Status:** Phase 03 — Audited + Proposed `/components/` Extraction Planned (`Pending Approval`).
- **Last Updated:** 2026-12-28

---

## 1. Shared Components (Duplicated Across All 6 Pages)

| Component | HTML Location | CSS | JS | Status / Notes |
|---|---|---|---|---|
| **Fixed Header & Desktop Nav** (`#vmHeader`) | All 6 HTML files | `header-footer.css` | `nav-footer.js` | Working scroll class; 13 dropdown links are 404 (`ISS-002`); logo link broken on 5 subpages (`ISS-003`) |
| **Mobile Menu & Accordions** (`#vmMobileMenu`) | All 6 HTML files | `header-footer.css` | `nav-footer.js` | Accordion toggle JS present; invalid `<a>` inside `<button>` (`ISS-013`); links to missing `product.html` (`ISS-002`) |
| **Global Footer** (`.vm-footer`) | All 6 HTML files | `header-footer.css` | `nav-footer.js` (`#vmYear`) | Dynamic year works; Quick Services links mostly `href="#"`; `contact.html` links to `product.html` (`ISS-005`) |
| **Lucide Icon Loader** | All 6 HTML files | — | CDN + `nav-footer.js` | Called twice per page (`ISS-021`); unpinned `@latest` (`ISS-025`) |

## 2. Page-Specific Components

### Home (`index.html`)
- Hero Banner (`.bldx-hero`) — static content, placeholder `Lorem ipsum`, client avatars (`unsplash`).
- Statistics Counter Section (`.bldx-stats-section`) — `main.js` counter observer; contains `977%` & typo copy (`ISS-016`).
- About Section with Tabs (`.bldx-about-section`) — `main.js` toggles `.bldx-tab-active` only (`ISS-023`).
- Services Grid (`.bldx-services-section`) — 4 cards.
- Portfolio Grid (`.bldx-portfolio-section`) — 3 cards; `.bldx-portfolio-btn` has no click handler (`ISS-023`).
- Why Choose Us Section (`.bldx-why-us-section`) — images + 3 stat counters.
- Testimonials Carousel (`#bldx-testimonial-track`) — `main.js` slider + auto-play + dots; hardcoded `gap = 32`; duplicate `Courtney Henry` cards.
- FAQ Accordion (`.bldx-faq-section`) — `main.js` accordion toggle.
- Latest News & Blog (`.bldx-blog-section`) — 3 cards with identical titles and `href="#"`.
- Logo Carousel Marquee (`.bldx-logo-carousel-section`) — CSS marquee with inline placeholder SVG logos.
- Floating Action Stack (`.fab-stack`: `#toTop`, Call, WhatsApp) — `floating.css`; `#toTop` has no JS (`ISS-011`); Call uses fake `+911234567890` (`ISS-006`).
- Back-to-Top Button (`#bldx-back-to-top`) — `main.js` handles scroll show & smooth scroll.

### About (`src/page/about.html`)
- Subpage Hero (`.pitabt-hero-section`)
- Company Intro & Mission/Vision Cards
- Why Choose Us (4 cards)
- Stats Counter (5 counters, `about.js`)
- Journey Timeline (4 milestones: 2001–2026)
- Core Values (6 cards)
- Executive Leadership Team (4 cards, `href="#"` social links)
- Certifications & Lightbox (`.bldx-abt-cert-card`, `#bldx-abt-lightbox`) — ISO 9001 `data-img` has `.png` instead of `.jpg` (`ISS-009`); close control is `<span>` (`ISS-025`).
- Manufacturing Facility Masonry Gallery
- 5-Step Engineering Process Timeline
- Client Logo Marquee
- FAQ Accordion (`about.js`)
- CTA Section (duplicate `id="contact"`, `ISS-012`)
- Back-to-Top Button (`#bldx-abt-back-top`)

### Services (`src/page/service.html`)
- Subpage Hero (`.pitabt-hero-section`)
- Services Overview (3 cards)
- Core Services Grid (8 cards — cards 4–5 use iStock URLs, `ISS-018`)
- Why Choose Our Services (6 checklist items)
- Industries We Serve (10 cards)
- Featured Projects (3 cards)
- CTA Section (`#bldx-srv-modal-trigger` has **no** modal HTML, `ISS-008`)
- Back-to-Top Button (`#bldx-srv-back-top`)

### Projects (`src/page/project.html`)
- Subpage Hero (`.pitabt-hero-section`)
- Featured Industrial Case Studies (3 cards)
- Category Filter Bar (8 filter buttons, `project.js`)
- Projects Masonry Gallery (8 items) — Item 1 `data-img` leaks local path (`ISS-001`), Item 4 has `q=800` (`ISS-017`).
- Load More Button (`#bldx-pro-load-more` — auto-hidden when items ≤ 8)
- Deep Dive Case Study Split Section
- Project Statistics (5 counters, `project.js`)
- End-to-End Capabilities (7 cards)
- Industries Served (10 cards)
- CTA Section (`#bldx-pro-modal-trigger` scrolls to `#cta`; `services.html` link broken, `ISS-004`)
- Lightbox Modal (`#bldx-pro-lightbox`, supports `Escape` key & scroll lock)
- Back-to-Top Button (`#bldx-pro-back-top`)

### Contact (`src/page/contact.html`)
- Subpage Hero (`.pitabt-hero-section`)
- Contact Information Cards (5 cards)
- Contact Form (`#bldx-contact-form`) — client-side validation + simulated `setTimeout` submit (`ISS-007`).
- Why Contact Us (6 cards)
- Google Map Embed (`<iframe>`)
- Industries We Serve (10 cards)
- CTA Section (`tel:+914428451190` mismatch, `ISS-006`)

### Privacy Policy (`src/page/privacy.html`)
- Animated Hero (`.vm-policy-hero` with mouse-parallax orbs in `privacy.js`)
- Company Introduction Card
- 11 Numbered Policy Section Cards
- Data Usage Summary Table (accessible `<caption>` & `scope="col"`)
- Contact Action Card
- Legal Disclaimer Glass Card (dynamic year `#vm-policy-year`)

## 3. Proposed Shared `/components/` Extraction (Phase 03 — `Pending Approval`)

| Proposed Partial | Extracted From | Reused By | Duplication Eliminated |
|---|---|---|---|
| `components/header.html` | `#vmHeader` block | All 6 pages | 6 identical copies (prevents nav drift like `ISS-005`) |
| `components/footer.html` | `.vm-footer` block | All 6 pages | 6 identical copies |
| `components/inner-page-banner.html` *(optional)* | `.pitabt-hero-section` | `about`, `service`, `project`, `contact` | 4 copies (requires dynamic title/breadcrumb injection) |
| `components/floating-actions.html` *(optional)* | `.fab-stack` | `index.html` (or all pages if approved) | Single source |

> All files inside `/components/` must remain pure HTML (zero PHP). See [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md) for the planned Fetch API loading and initialisation order.

## 4. Verified vs. Pending

- **Verified:** All components inventoried directly from HTML/CSS/JS source files.
- **Pending:** Runtime verification of every interactive widget and owner approval of `/components/` extraction.

## 5. Decisions and Constraints

- No existing component should be removed without explicit approval.
