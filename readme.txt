# Vehicle Inventory Valuation System

Web-based Vehicle Inventory Valuation System prototype. Multi-role (Admin / Agency / Field Officer) UI for request creation, gate-pass management, data collection and reporting.

## Quick start

- Open the app in a browser: [index.html](index.html)
- No build step required — static HTML/CSS/JS prototype.
- Core scripts live in the `js/` folder (see list below).

## Project structure (important files)
- [index.html](index.html) — Landing / role selector and login UI (uses [`selectRole`](js/main.js) and [`togglePassword`](js/main.js)).
- admin/
  - [admin/create-request.html](admin/create-request.html) — Admin request creation form.
- agency/
  - [agency/gate-passes.html](agency/gate-passes.html) — Gate pass management UI.
  - [agency/edit-gate-pass.html](agency/edit-gate-pass.html)
  - [agency/renew-gate-pass.html](agency/renew-gate-pass.html)
- js/
  - [js/main.js](js/main.js) — Main app behaviors (role selection, auth UI helpers).
  - [js/admin.js](js/admin.js) — Admin utilities (contains [`logout`](js/admin.js) and admin notifications).
  - [js/gate-passes.js](js/gate-passes.js) — Gate pass functions and [`showNotification`](js/gate-passes.js) fallback.
  - [js/master-data.js](js/master-data.js)
  - [js/agencies.js](js/agencies.js)
  - [js/employees.js](js/employees.js)
  - [js/reports.js](js/reports.js)
- styles/
  - [styles/main.css](styles/main.css)
  - [styles/agency-quality-control.css](styles/agency-quality-control.css)

(See files above for more pages and components.)

## Features & workflow
- Role-based UI: choose Administrator / Valuation Agency / Field Officer on [index.html](index.html).
- Admin can create valuation requests via [admin/create-request.html](admin/create-request.html).
- Agencies manage gate passes and requests (pages under `agency/`).
- Field officers use mobile-friendly pages for data collection and photo uploads.
- Notification helper: scripts call [`showNotification`](js/gate-passes.js) which delegates to `window.VehicleValuationSystem.showNotification` when available.
- Simple logout flow implemented in [js/admin.js](js/admin.js) via [`logout`](js/admin.js) (clears storage and redirects).

## Development notes
- This is a static prototype — no backend integration. Add API calls in `js/*.js` to connect to services.
- Reuse `showNotification` pattern across modules to centralize UI notifications.
- Form validation is primarily HTML5; add JS validation for production.

## Contributing
- Update HTML/CSS/JS in place.
- Keep components modular: prefer adding new functions to `js/` and reference them from pages.

## License
- Add your preferred license file (e.g., `LICENSE`) to the repo.

If you want, I can add a CI/README badge, example test flow, or scaffold a simple Node-based dev server for local testing.