# Backend Architecture — Vimana Construction Website

- **Document Purpose:** Architectural specification for the future **PHP + MySQL** backend inside `/backend/`, strictly separated from the frontend.
- **Status:** `Pending Approval` (Planning Only — **no PHP files or endpoints created yet**).
- **Last Updated:** 2026-12-28

> **Strict Separation Rule:** All PHP files, database configs, server-side logic, and credentials must live exclusively inside `/backend/`. Zero PHP code is permitted inside frontend `.html`, `.css`, `.js`, or `/components/` files.

---

## 1. Current Status
- No backend code exists today (see [DATABASE_AND_API_DOCUMENTATION.md](./DATABASE_AND_API_DOCUMENTATION.md)).
- The only active form (`#bldx-contact-form` in `contact.html`) is currently simulated client-side (`ISS-007`).

## 2. Planned Directory Responsibilities (`/backend/`)

Create subdirectories **only** when their corresponding feature is approved:

| Directory | Responsibility | Initial Need |
|---|---|---|
| `backend/config/` | `database.php` (PDO MySQL connection factory), `app.php` (env settings, CORS, mail settings, timezone) | **Required for Phase 05** |
| `backend/api/v1/` | Versioned JSON HTTP endpoints (e.g., `contact.php`, `health.php`) | **Required for Phase 05** |
| `backend/controllers/` | Parse requests, invoke validation/middleware, call models/services, return structured JSON | **Required for Phase 05** |
| `backend/models/` | All MySQL queries via **PDO prepared statements** only | **Required for Phase 05** |
| `backend/services/` | Reusable business logic (e.g., email notification via SMTP / PHPMailer if approved) | **Required when email enabled** |
| `backend/middleware/` | Request method check, rate limiting, CSRF/origin check, future auth guard | **Required for Phase 05** |
| `backend/helpers/` | Input sanitisation, validation helpers, uniform JSON response helper | **Required for Phase 05** |
| `backend/uploads/` | File upload storage (non-executable) | *Defer until uploads are approved* |
| `backend/README.md` | Backend setup & env var instructions | Create with `/backend/` |

## 3. API & Response Contract (Planned)
- **Format:** JSON (`Content-Type: application/json; charset=utf-8`).
- **Base Path:** `/backend/api/v1/` (configurable per environment).
- **Consistent Response Envelope:**
  - Success: `{ "success": true, "message": "...", "data": { ... } }`
  - Error: `{ "success": false, "message": "...", "errors": { "field": "reason" } }`
- **HTTP Status Codes:** `200`/`201` (success), `400`/`422` (validation error), `405` (method not allowed), `429` (rate limit), `500` (generic server error — never expose stack traces or SQL errors).

## 4. Database Access & Security Standards
- **PDO Only:** Use `PDO` with `ERRMODE_EXCEPTION`, `DEFAULT_FETCH_MODE => FETCH_ASSOC`, and `EMULATE_PREPARES => false`.
- **Prepared Statements:** 100% parameterised queries; never concatenate user input into SQL.
- **Credentials & Config:** Store DB host/name/user/pass and SMTP secrets in environment config outside git (`.gitignore`). Never hardcode secrets in frontend or committed backend files.
- **Directory Protection:** Add `/backend/.htaccess` on Apache/Hostinger to block direct web access to `config/`, `controllers/`, `models/`, `services/`, `middleware/`, `helpers/` (allowing only `api/v1/`).
- **Input Validation & Output Encoding:** Server-side validation matching/exceeding client rules; encode outputs safely (`htmlspecialchars` for any HTML emails).
- **Spam/Abuse Protection:** Honeypot field and/or basic IP rate limiting; CORS restricted to allowed origins in production.

## 5. Hosting Runtime Note
- **XAMPP:** Supports PHP + MySQL natively.
- **Hostinger:** Supports PHP + MySQL natively.
- **VS Code Live Server / Vercel (Static):** Do **not** execute PHP. Frontend preview deploys must handle unavailable PHP APIs gracefully (show clear feedback rather than silent failure).

## 6. Verified vs. Pending
- **Verified:** Zero PHP/backend files currently exist; architecture designed to match approved PHP + MySQL stack.
- **Pending:** Approval of backend scope (`PD-005` — DB storage vs. email vs. both; admin panel scope if any).
