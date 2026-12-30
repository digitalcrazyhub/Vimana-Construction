# Database Architecture — Vimana Construction Website

- **Document Purpose:** High-level MySQL database planning separating confirmed needs from potential future features.
- **Status:** `Pending Approval` (Planning Only — **no database or SQL schema created yet**).
- **Last Updated:** 2026-12-28

> **Scope Guard:** Do **not** create database tables or SQL migration files until the exact data requirements are explicitly approved.

---

## 1. Confirmed vs. Potential Entities

### Confirmed Near-Term Candidate (Aligned with Existing Contact Form — `ISS-007`)
- **`contact_inquiries`** *(Pending Approval via `PD-005`)*
  - Directly mirrors the existing fields in `src/page/contact.html` (`#bldx-contact-form`):
    - `id` (PK, unsigned bigint auto-increment)
    - `full_name`, `company_name` (nullable), `email`, `phone`, `subject`, `service_required`, `message`
    - `privacy_consent` (boolean/tinyint), `status` (e.g., `new`, `reviewed`, `archived`)
    - `ip_address` (optional for rate limiting/audit, subject to privacy policy), `created_at`, `updated_at`

### Potential Future Entities *(Not Confirmed / Do Not Build Without Approval)*
- `services` (if Services page becomes DB-driven)
- `projects` & `project_categories` (if Projects gallery becomes DB-driven)
- `testimonials` (if testimonials become DB-driven)
- `blog_posts` (if News & Blog becomes DB-driven)
- `newsletter_subscribers` (if newsletter form is restored)
- `admin_users` (only if an Admin dashboard is explicitly approved)

## 2. Design & Relationship Guidelines
- **Engine & Charset:** `InnoDB` with `utf8mb4` / `utf8mb4_unicode_ci`.
- **Keys:** Explicit primary keys (`id`) on every table; foreign keys with defined `ON DELETE` rules for any relational tables (e.g., `projects.category_id → project_categories.id`).
- **Timestamps:** Consistent `created_at` / `updated_at` (`TIMESTAMP` or `DATETIME` in UTC).
- **Indexes:** Index frequently queried columns (`status`, `created_at`, `email`).

## 3. Data Validation, Security & Privacy
- Validate lengths, required fields, email format, and phone format server-side in PHP before insert.
- Use PDO prepared statements exclusively (zero raw SQL interpolation).
- Store DB credentials only in non-committed backend config; use least-privilege MySQL user (no `root` in production).
- **Privacy Alignment:** Document retention period (`7 Years` / `5 Years` per `privacy.html` data usage table) and support deletion requests.

## 4. Backup Considerations (Production — Hostinger)
- Schedule periodic automated MySQL backups via Hostinger control panel (`hPanel`) before final production launch.
- Never commit database dumps containing real user inquiries to Git.

## 5. Verified vs. Pending
- **Verified:** No database currently exists; candidate `contact_inquiries` fields match `#bldx-contact-form` verbatim.
- **Pending:** Owner decision on whether contact inquiries should be persisted in MySQL, emailed, or both (`PD-005`), and whether any dynamic CMS/admin tables are required (`PD-012`).
