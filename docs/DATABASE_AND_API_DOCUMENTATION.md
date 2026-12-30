# Database and API Documentation — Vimana Construction Website

- **Document Purpose:** Documents backend architecture, API endpoints, database connections, and server-side processing.
- **Current Project Status:** **Not Applicable (N/A) — Static Frontend Only.**
- **Last Updated:** 2026-12-28

---

## 1. Status Summary

| Category | Status | Reason / Evidence |
|---|---|---|
| Backend Runtime / Framework | **N/A** | No `.php`, `.js` (Node/Express), `.py`, or server files exist in the repository. |
| Database Connection / Schema | **N/A** | No database configuration, SQL scripts, migrations, or ORM files exist. |
| API Endpoints | **N/A** | No REST/GraphQL endpoints or `fetch()`/`XMLHttpRequest` calls exist in `src/js/*.js`. |
| Authentication & Authorization | **N/A** | No login, session, admin panel, or protected routes exist. |
| Server-Side Form Processing | **Missing (Gap)** | `src/page/contact.html` contains `#bldx-contact-form`, but `src/js/contact.js` (lines 183–194) simulates submission using `setTimeout` instead of sending data to a server. |
| Environment Configuration | **N/A** | No `.env`, `config.php`, or deployment config files exist. |

## 2. Client-Side Form Inventory (Relevant to Future Backend Work)

| Form | File | Fields | Current Behavior |
|---|---|---|---|
| Contact / Quotation Form (`#bldx-contact-form`) | `src/page/contact.html:234` | `fullName`*, `company`, `email`*, `phone`*, `subject`*, `service`*, `message`*, `agree`* | Client-side regex/required validation (`src/js/contact.js`), followed by fake `setTimeout` reset + success banner (`ISS-007`). |
| Proposal Request Modal Form (`#bldx-srv-quote-form`) | Referenced in `src/js/service.js:157` | Unknown (HTML absent) | Modal HTML does not exist in `service.html` (`ISS-008`). |
| Newsletter Form (`#bldx-abt-news-form`) | Referenced in `src/js/about.js:191` | Unknown (HTML absent) | Form HTML does not exist in `about.html`; JS handler only triggers `alert('...BULIDX updates!')` (`ISS-015`, `ISS-023`). |

## 3. Verified vs. Pending

- **Verified:** Zero backend/database/API artifacts exist in the current repository.
- **Pending:** Owner decision on how contact inquiries should be processed in production (e.g., PHP mail handler on XAMPP/Apache, third-party form endpoint, or SMTP API — see `PD-005` in [PENDING_DECISIONS.md](./PENDING_DECISIONS.md)).

## 4. Decisions and Constraints

- Do not add backend files, database schemas, or external form providers without explicit approval and requirements.
- If a backend endpoint is later approved, server-side validation, sanitization, CSRF protection, rate limiting, and error handling must be documented here before implementation.
