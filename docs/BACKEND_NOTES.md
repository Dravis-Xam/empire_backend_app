# Backend Notes

## Stack
Express 5 with TypeScript, Drizzle ORM, PostgreSQL, Passport/express-session, Zod, Kopo Kopo M-PESA, and Node test runner. React/Vite source is out of scope.

## Route Inventory
- Public: `GET /api/health`; `GET /api/products`; `GET /api/barcode/fetch-item/:barcode` (implementation mismatch); OAuth redirect/callback routes.
- Auth: `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/user`, `POST /api/update-user`, OAuth Google/Facebook.
- Product mutation: `POST/PATCH/DELETE /api/products*` and barcode/bulk variants use `requireAuth` only; no role guard.
- Orders: `GET/POST /api/orders`, `PATCH /api/orders/:id/status`, `POST /api/orders/create-sale`; authenticated only, except no buyer/role filtering in list/status.
- Purchase orders: list/get/create/validate/send/complete require authentication only; status and transaction logic is partial.
- Deliveries: list/update require authentication only; no crew ownership or assignment guard.
- Notifications: list is user-scoped; no owner-scoped read endpoints yet.
- Payment callback: `POST /api/callbacks/mpesa`; signature verification is optional by environment and callback delivery logic is partially idempotent.
- Existing extras: bulk barcode fetch/create/delete, purchase-order routes, and cash sale route.

## Auth and Storage
Session cookie plus bearer JWT. Passwords use scrypt. Passport serializes/deserializes users. `DATABASE_URL` is required at startup. PostgreSQL session store is used.

## Existing Tables
users, products, orders, purchase_orders, deliveries, notifications, payments.

## Conventions
Existing list routes return arrays. New list routes should return `{data,page,limit,total}`. Money is represented by decimal/number/string values and must be documented as KES. Responses use ISO-8601 via JSON timestamps when present. Database and migrations were not executed because `DATABASE_URL` is unset.

## Phase 1 Baseline
`npm run check` passes. `npm test` starts but discovers 0 tests. Dev server and smoke tests cannot run without a confirmed local `DATABASE_URL`.

## Disposable Test Database
PGlite is installed as a dev dependency. It provides an in-memory PostgreSQL-compatible database for fast contract tests without Docker, WSL, or a Windows PostgreSQL service. Production database behavior remains on PostgreSQL.
