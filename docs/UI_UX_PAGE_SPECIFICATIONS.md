# UI/UX Page Specifications — Vimana Construction Website

- **Document Purpose:** Independent page-by-page layout and visual structure audit for all 6 existing HTML pages.
- **Current Project Status:** Source-code verified (**live browser rendering not performed**).
- **Last Updated:** 2026-12-28

> **Preservation Rule:** Do **not** force all pages into identical layouts. Each page's existing section order and visual design remain the baseline.

---

## 1. Home (`index.html` — `main.css`, `header-footer.css`, `floating.css`)
- **Purpose:** Primary brand landing page & lead generation hub.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Hero Banner (`.bldx-hero`, full-bleed worker photo + dark overlay + headline + description + CTA + client avatar stack)
  3. Statistics Counter (`.bldx-stats-section`, 3-column numbered cards)
  4. About Section (`.bldx-about-section`, intro header + `25+` experience box + interactive tabs + photo)
  5. Services Section (`.bldx-services-section`, split 2×2 service cards + right banner photo)
  6. Portfolio Section (`.bldx-portfolio-section`, 3-column image cards with circular arrow buttons)
  7. Why Choose Us (`.bldx-why-us-section`, 3-column grid: image/features, center photo, right vertical stats card)
  8. Testimonials Carousel (`.bldx-testimonials-section`, horizontal slider + dots)
  9. FAQ Accordion (`.bldx-faq-section`, 4 items, #2 expanded by default)
  10. Latest News & Blog (`.bldx-blog-section`, 3-column article cards)
  11. Logo Carousel Marquee (`.bldx-logo-carousel-section`, infinite scrolling inline SVGs)
  12. Global Footer (`.vm-footer`) + Floating Action Stack (`.fab-stack`) + Back-to-Top (`#bldx-back-to-top`)
- **Key Inconsistencies:** `Lorem ipsum`/placeholder stats (`50503+`, `977%`), inline `#FF5E14` SVGs vs blue/green theme, fake Call FAB number (`+911234567890`), lacks `<main>` wrapper.

## 2. About Us (`src/page/about.html` — `about.css`, `header-footer.css`)
- **Purpose:** Company story, leadership, certifications, facility, and methodology.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Subpage Hero (`.pitabt-hero-section` with breadcrumb)
  3. Company Introduction + Mission/Vision Cards + `25+` floating badge
  4. Why Choose Us (4-column grid)
  5. Stats Counter Banner (5 metrics)
  6. Journey Timeline (alternating left/right milestones: 2001, 2008, 2015, 2026)
  7. Core Values (6 numbered cards)
  8. Executive Leadership Team (4 portrait cards with hover social links)
  9. Certifications & Awards (3 cards triggering `#bldx-abt-lightbox`)
  10. Manufacturing Facility Masonry Gallery (4 image tiles)
  11. 5-Step Engineering Process Timeline
  12. Client Logo Marquee (text-based)
  13. FAQ Accordion (3 items, #1 open by default)
  14. Dark Image-Backed CTA Section (duplicate `id="contact"`)
  15. Global Footer (`.vm-footer`) + Lightbox + Back-to-Top
- **Key Inconsistencies:** Defines `--bldx-abt-font-display: 'Syne'` without loading `Syne`; neon green `--bldx-abt-primary-light`/`--bldx-abt-shadow-green`; broken ISO 9001 `.png` lightbox path.

## 3. Services (`src/page/service.html` — `service.css`, `header-footer.css`)
- **Purpose:** Service overview, capabilities, sectors, and proposal CTA.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Subpage Hero (`.pitabt-hero-section` with breadcrumb)
  3. Services Overview (3 image-topped cards)
  4. Core Services Grid (8 detailed cards)
  5. Why Choose Our Services (split 6-item checklist + photo with `25+` badge)
  6. Industries We Serve (10 icon cards)
  7. Featured Projects (3 cards)
  8. Dark Image-Backed CTA Section (`#bldx-srv-modal-trigger`, missing modal HTML)
  9. Global Footer (`.vm-footer`) + Back-to-Top
- **Key Inconsistencies:** Undefined `--bldx-primary-white` in `service.css:951`; cards 4–5 use hotlinked `media.istockphoto.com` images; hero says waterproofing while cards describe steel/conveyors.

## 4. Projects (`src/page/project.html` — `header-footer.css`, `project.css`)
- **Purpose:** Portfolio showcase, category filtering, and case study deep dive.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Subpage Hero (`.pitabt-hero-section` with breadcrumb)
  3. Featured Industrial Case Studies (3 cards)
  4. Category Filter Bar (8 filter buttons)
  5. Filterable Projects Gallery (8 masonry items + Load More button)
  6. Deep Dive Case Study Split Layout (`Mega Coal Handling Terminal 4`)
  7. Project Statistics Banner (5 metrics)
  8. End-to-End Capabilities (7 icon cards)
  9. Industries Served (10 emoji cards)
  10. Dark Image-Backed CTA Section (`services.html` broken link)
  11. Global Footer (`.vm-footer`) + Lightbox (`#bldx-pro-lightbox`) + Back-to-Top
- **Key Inconsistencies:** Item 1 `data-img` has hardcoded Windows path (`ISS-001`); Item 4 has `q=800` (`ISS-017`).

## 5. Contact (`src/page/contact.html` — `header-footer.css`, `contact.css`)
- **Purpose:** Contact info, quotation form, office map, and CTA.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Subpage Hero (`.pitabt-hero-section` with breadcrumb)
  3. Contact Information Cards (5 cards)
  4. Two-Column Contact Form (`#bldx-contact-form`) + Image & Floating Feature Card
  5. Why Contact Us (6 checkmark cards)
  6. Google Maps Embed (`<iframe>`) + Floating Office Address Card
  7. Industries We Serve (10 emoji cards)
  8. Dark Image-Backed CTA Section (`tel:+914428451190` mismatch)
  9. Global Footer (`.vm-footer`, footer "Project" links to `product.html`)
- **Key Inconsistencies:** Form submission simulated; conflicting phone number in CTA.

## 6. Privacy Policy (`src/page/privacy.html` — `header-footer.css`, `privacy.css`)
- **Purpose:** Legal privacy policy, data usage table, and disclaimer.
- **Section Sequence:**
  1. Fixed Header (`#vmHeader`)
  2. Animated Dark Grid Hero (`.vm-policy-hero` + floating orbs + glass meta card)
  3. Company Introduction Card (abstract SVG V-mark logo placeholder + address/socials)
  4. 11 Numbered Policy Section Cards (`01`–`11`)
  5. Data Usage Summary Table (scrollable `role="region" tabindex="0"`)
  6. Contact Action Card (Call Now / Email Us)
  7. Legal Disclaimer Glass Card (dynamic year `#vm-policy-year`)
  8. Global Footer (`.vm-footer`)
- **Key Inconsistencies:** No favicon `<link>`, no breadcrumb, distinct hero design from other subpages, styles bare `body` selector.

## 7. Verified vs. Pending
- **Verified:** Exact section order, layouts, and visual inconsistencies verified from HTML/CSS source.
- **Pending:** Side-by-side live browser visual inspection of all 6 pages.
