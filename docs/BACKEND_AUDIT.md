# Backend Audit

| Endpoint | Method | Needed by | Exists? | Status | Auth + role guard correct? | Notes |
|---|---|---:|---|---|---|---|
| `/api/register` | POST | web/CRM/mobile | Yes | NEEDS-CHANGE | Role escalation: no | Input can set role; registration must force client |
| `/api/login` | POST | web/CRM/mobile | Yes | OK | Yes | Additive response includes extra fields; password hashing needs verification |
| `/api/auth/google` | GET | web/CRM/mobile | Yes | OK | OAuth redirect | Production callback configuration should be verified |
| `/api/auth/facebook` | GET | web/CRM/mobile | Yes | OK | OAuth redirect | Production callback configuration should be verified |
| `/api/logout` | POST | web/CRM/mobile | Yes | OK | Session auth | No role required |
| `/api/user` | GET | web/CRM/mobile | Yes | OK | Auth | Legacy current-user read; add `/api/users/me` |
| `/api/health` | GET | web/CRM/mobile | Yes | OK | Public | Returns plain text string |
| `/api/products` | GET | web/CRM/mobile | Yes | NEEDS-CHANGE | Missing staff/client split | Exposes `cost` publicly |
| `/api/barcode/fetch-item` | GET | CRM/mobile | No exact contract | NEEDS-CHANGE | No auth/role; wrong route shape | Implemented as `/api/barcode/fetch-item/:barcode`, not query param |
| `/api/products` | POST | CRM/mobile | Yes | NEEDS-CHANGE | Auth only, no role | Brand/cost/barcode not fully validated; product domain gaps |
| `/api/products/:id` | PATCH | CRM/mobile | Yes | NEEDS-CHANGE | Auth only, no role | Partial body not validated |
| `/api/products/:id` | DELETE | CRM/mobile | Yes | NEEDS-CHANGE | Auth only, no role | REST path exists; undocumented bulk delete also remains |
| `/api/orders` | GET | web/CRM/mobile | Yes | NEEDS-CHANGE | Auth only; ownership missing | All authenticated users receive all orders |
| `/api/orders` | POST | web/CRM/mobile | Yes | NEEDS-CHANGE | Auth only | Totals/prices/stock are not transactionally recomputed |
| `/api/orders/:id/status` | PATCH | CRM | Yes | NEEDS-CHANGE | Auth only, no role/state machine | No transition/ownership/role enforcement |
| `/api/callbacks/mpesa` | POST | backend | Yes | NEEDS-CHANGE | Signature optional; partial idempotency | Must enforce production signature, amount/order match, and atomic delivery |
| `/api/deliveries` | GET | CRM/mobile | Yes | NEEDS-CHANGE | Auth only | Missing ownership/role filtering |
| `/api/deliveries/:id` | PATCH | CRM/mobile | Yes | NEEDS-CHANGE | Auth only | Crew can update others; no role or assignment check |
| `/api/notifications` | GET | web/CRM/mobile | Yes | OK | Owner-scoped | Plain array |
| `/api/update-user` | POST | web | Yes | NEEDS-CHANGE | Auth only | Reconcile with `/api/users/me`; whitelist name/email |
| `/api/users/me` | PATCH | web/CRM/mobile | No | MISSING | Required | Additive replacement for update alias |
| `/api/users` | GET | CRM | No | MISSING | Admin only required | Paginated/filterable staff list |
| `/api/users/:id` | GET | CRM | No | MISSING | Admin only required | Staff detail |
| `/api/users` | POST | CRM | No | MISSING | Admin only required | Staff creation; password hashing |
| `/api/users/:id` | PATCH | CRM | No | MISSING | Admin only required | Role/name/email/active; last-admin protection |
| `/api/users/:id` | DELETE | CRM | No | MISSING | Admin only required | Soft deactivation |
| `/api/orders/:id` | GET | web/CRM/mobile | No | MISSING | Buyer own/staff all | Payment status polling |
| `/api/purchase-orders` | POST | CRM | Yes | NEEDS-CHANGE | Missing role guard/status shape | Existing shape differs from proposed contract |
| `/api/purchase-orders` | GET | CRM | Yes | NEEDS-CHANGE | Missing role guard/pagination | Existing array |
| `/api/purchase-orders/:id` | GET | CRM | Yes | NEEDS-CHANGE | Missing role guard | Existing shape |
| `/api/purchase-orders/:id/send` | POST | CRM | Yes | NEEDS-CHANGE | Missing role guard/state machine | Stored status only |
| `/api/purchase-orders/:id/validate` | POST | CRM | Yes | NEEDS-CHANGE | Missing role guard/state machine | Partial implementation |
| `/api/purchase-orders/:id/complete` | POST | CRM | Yes | NEEDS-CHANGE | Missing role guard/idempotency/state | Transaction and repeated-complete behavior need tests |
| `/api/notifications/:id/read` | PATCH | web/CRM/mobile | No | MISSING | Owner-scoped required | — |
| `/api/notifications/read-all` | POST | web/CRM/mobile | No | MISSING | Owner-scoped required | — |
| `/api/deliveries/mine` | GET | CRM/mobile | No | MISSING | Crew own required | Server-side filter alternative also accepted |
| `/api/customers` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Ask whether to build |
| `/api/customers/:id` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Ask whether to build |
| `/api/customers/:id/orders` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Ask whether to build |
| `/api/feedback` | POST | web | No | MISSING | Buyer own order required | — |
| `/api/feedback` | GET | CRM | No | MISSING | Staff only | — |
| `/api/feedback/:id` | GET | CRM | No | MISSING | Staff only | — |
| `/api/feedback/:id/status` | PATCH | CRM | No | MISSING | customer_care/admin | — |
| `/api/invoices` | POST | CRM | No | MISSING | Staff only | Questions remain |
| `/api/invoices` | GET | CRM | No | MISSING | Staff/owner split | — |
| `/api/invoices/:id` | GET | CRM | No | MISSING | Staff/owner split | — |
| `/api/invoices/:id/pdf` | GET | CRM/web | No | MISSING | Staff/owner split | PDF dependency decision required |
| `/api/reports/sales` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Lowest priority |
| `/api/reports/inventory` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Lowest priority |
| `/api/reports/deliveries` | GET | CRM | No | MISSING/OPTIONAL | Staff only | Lowest priority |

## Availability Counts
- OK: 8
- NEEDS-CHANGE: 15
- MISSING: 19
- UNDOCUMENTED: bulk routes and cash-sale extras

## Security Findings
1. CRITICAL: Public `GET /api/products` exposes purchase `cost`.
2. CRITICAL: `GET /api/orders` exposes every order to every authenticated user.
3. CRITICAL: Registration accepts supplied role and can create staff accounts.
4. CRITICAL: M-PESA callback signature verification is off unless explicitly enabled.
5. HIGH: Legacy update and current-user paths lack strict name/email-only whitelist and password-change rules.
6. HIGH: Product, order-status, purchase-order, delivery, and staff mutations lack centralized role guards.
7. HIGH: Delivery update trusts caller assignment and permits crew updates to unrelated deliveries.
8. MEDIUM: Callback, order creation, and notification flows lack atomic idempotency in several paths.
9. MEDIUM: No login/register/order/feedback rate limiting dependency or middleware is visible.
10. MEDIUM: CORS allowlist is configured, but security headers and a central permissions map are absent.
