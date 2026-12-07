# ShopLedger

A Node.js point-of-sale (POS), inventory, Khata credit ledger, and GST billing application with a browser frontend, REST API endpoints, printable HTML invoices, and JSON-file persistence (`data/db.json`), built during the **GeeksforGeeks × OpenAI Build with Codex** event.

## Event Context

- **Event:** GeeksforGeeks × OpenAI — Build with Codex
- **Credential:** Co-branded certificate from GeeksforGeeks and OpenAI upon project completion/submission, alongside participation in the GeeksforGeeks build contest
- **Focus:** Hands-on backend and full-stack retail billing, inventory tracking, Khata credit ledger handling, GST calculation consistency, and verification tests using OpenAI Codex.

## Features

- **Product & Coupon Catalog (`/api/products`, `/api/coupons`)**: Search and filter items by category, SKU, or HSN code, inspect stock vs. reserved/sellable quantities, and view active coupons.
- **Order & Inventory Workflow (`/api/orders`)**: Create orders, verify stock availability, apply coupons (`SAVE10` and other active codes), reserve stock, handle cash or registered **Khata** credit billing, cancel orders, and log audit events.
- **Live Pricing Preview & Reporting (`/api/reports/dashboard`, `/api/reports/gst-reconciliation`, `/api/pricing/preview`, `/api/admin/export`)**: Preview cart totals and coupon validity, review dashboard summaries and audit logs, run GST reconciliation, and export store data with an admin key.
- **Printable HTML Invoice (`/orders/:id/invoice`)**: Render a browser-viewable HTML invoice for a specific order ID.
- **Frontend UI (`public/`)**: Static HTML (`public/index.html`), styles (`public/css/style.css`), and client logic (`public/js/app.js`) served alongside the API.

## Project Structure

```text
ShopLedger-main/
├── config.js              # Server port, shop details, and admin key configuration
├── server.js              # Express app setup, routes, invoice view, and server startup
├── package.json           # Project metadata, scripts, and dependencies
├── data/
│   └── db.json            # JSON data store (products, orders, customers, audit log)
├── docs/
│   └── architecture.svg   # Architecture diagram
├── lib/
│   ├── coupons.js         # Coupon normalization, validation, and discount rules
│   ├── dates.js           # Date helpers
│   ├── inventory.js       # Stock lookup, availability checks, and reservation logic
│   ├── invoice.js         # Invoice calculation and HTML invoice rendering
│   ├── ledger.js          # Customer lookup and Khata credit ledger operations
│   ├── orders.js          # Order listing, retrieval, creation, and cancellation
│   ├── pricing.js         # Subtotals, discounts, GST/line calculations, and totals
│   ├── reports.js         # Dashboard summary and GST reconciliation logic
│   └── store.js           # Reading/writing data/db.json and appending audit logs
├── public/
│   ├── index.html         # Web UI entry page
│   ├── css/style.css      # UI styles
│   └── js/app.js          # Frontend interaction logic
├── routes/
│   ├── customers.js       # Customer / Khata routes
│   ├── orders.js          # Order management routes
│   ├── products.js        # Product and coupon routes
│   └── reports.js         # Dashboard, GST report, pricing preview, and export routes
└── test/
    └── invoice.test.js    # Node test runner tests comparing invoice and checkout figures
