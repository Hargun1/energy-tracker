# Energy Hub — Decentralized Rural Microgrid (Frontend)

A frontend-only demo and dashboard for a decentralized rural microgrid. This workspace contains a single-page HTML/CSS/JS application that demonstrates monitoring, community wallets, QR-based wallet sharing, and admin exports — all implemented client-side with no backend.

*Quick start (no build):*
- Open index.html in your browser (double-click or serve with a static server).
- Recommended: modern Chromium-based browser or recent Firefox for best SVG/Canvas support.

*Primary Features*
- Dashboard with real-time simulated telemetry (solar generation, battery SOC, household loads).
- Community wallet UI:
  - Wallet balance, owner/household info, and rank.
  - QR code for any household (select via Show QR for dropdown). QR payload is JSON: {"id":"hh-xxx","household":"Name","owner":"Owner"}.
  - Transfer credits between households (client-side only).
- Admin & Technician portal:
  - Work Orders Kanban and photo verification gallery.
  - Client-side export buttons: CSV (energy production, system uptime) and PDF (carbon summary, maintenance log) using jsPDF and Blob downloads.
- Photo Verification Gallery uses images/*.svg placeholders (replace with real photos easily).

*Files of interest*
- index.html — main UI markup and navigation views (Dashboard, Community, Analytics, Admin).
- style.css — application styles, including the photo gallery rules.
- app.js — main application logic:
  - App state (appData), initialization (startApp()), telemetry simulation, charts (Chart.js), QR generation (qrcodejs), client-side export helpers (jsPDF).
  - generateWalletQRCode(householdId) produces the 120×120 QR in #walletQR.
  - requireAdminAuth() is a frontend-only prompt for Admin view (password: admin123 by default).
- images/ — contains three SVG placeholder images added: panel-array.svg, battery-bank.svg, inverter.svg.

*Third-party libraries (loaded from CDN)*
- Chart.js — charts and sparklines.
- qrcodejs — QR generation.
- jsPDF — PDF export.

*Notes & Developer Tips*
- No backend or server-side security is included. Everything (including admin gate) is client-side only and should not be used for sensitive production workflows.
- To replace placeholder gallery images: put your jpg/png/svg files into images/ and update the src attributes in the Photo Verification section of index.html or simply keep the filenames.
- To modify the QR payload format: edit generateWalletQRCode() in app.js.
- To remove the frontend admin prompt altogether: remove or modify requireAdminAuth() in app.js. For secure admin access, add a backend and replace the prompt with proper authentication.
- The previous login overlay was removed as requested — the app starts immediately on page load.

*How to test exports*
- Open the Admin view and click the export buttons. CSVs are generated using a Blob; PDFs via jsPDF.
- If PDF export fails, ensure jspdf is loaded (check console).

*Troubleshooting*
- If charts or QR do not render: confirm CDN scripts load (network tab) and that app.js runs after them (scripts included in index.html in correct order).
- If images don't appear, confirm paths: images/<filename> relative to index.html.

*Suggestions / Next steps*
- Add a lightbox to preview photos full-screen.
- Replace the frontend requireAdminAuth() with a proper backend-authenticated admin flow.
- Add unit tests and linting if you plan to extend the app.
- Bundle assets and vendor libs for offline/packaged usage.

If you'd like, I can:
- Replace the SVG placeholders with provided real photos.
- Add click-to-enlarge (lightbox) for the photo gallery.
- Remove the frontend admin prompt or implement a basic modal-based admin password input.

---
Generated on 2025-11-13 — hand-crafted README for energy-hub-v2.