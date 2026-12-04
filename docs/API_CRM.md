# API_CRM Contract

## Contract A: Already Documented

| Area | Method | Path | Request | Success |
|---|---|---|---|---|
| Auth | POST | `/api/register` | `{username,password,role,name,email}` | `201 User` |
| Auth | POST | `/api/login` | `{username,password}` | `200 User + session cookie` |
| Auth | GET | `/api/auth/google` | OAuth redirect | redirect |
| Auth | GET | `/api/auth/facebook` | OAuth redirect | redirect |
| Auth | POST | `/api/logout` | — | `200` |
| Auth | GET | `/api/user` | — | `200 User` |
| Auth | GET | `/api/health` | — | `200` |
| Products | GET | `/api/products` | — | `200 Product[]` |
| Products | GET | `/api/barcode/fetch-item` | query: `barcode` | `200 Product` |
| Products | POST | `/api/products` | `{name,description,price,category,stock,imageUrl}` | `201 Product` |
| Products | PATCH | `/api/products/:id` | partial | `200 Product` |
| Products | DELETE | `/api/products/:id` | — | `204` |
| Orders | GET | `/api/orders` | auth | `200 Order[]` |
| Orders | POST | `/api/orders` | `{userId,total,items:[{productId,quantity,price}],amount,phone}` | `201 {order,payment{success,message,checkoutUrl}}` |
| Orders | PATCH | `/api/orders/:id/status` | `{processing\|shipped\|delivered\|cancelled}` | `200 Order` |
| Payments | POST | `/api/callbacks/mpesa` | provider callback | backend only |
| Deliveries | GET | `/api/deliveries` | auth | `200 Delivery[]` |
| Deliveries | PATCH | `/api/deliveries/:id` | `{assignedCrewId,status,trackingInfo}` | `200 Delivery` |
| Notifications | GET | `/api/notifications` | auth, current user | `200 Notification[]` |

Live GET `/api/products` item fields: `id,name,brand,description,price,cost,category,stock,imageUrl,createdAt,barcode`.

Phone formats: `07XXXXXXXX`, `2547XXXXXXXX`, `+2547XXXXXXXX`.

Undocumented but called by the website: `POST /api/update-user`.

## Contract B: Missing Needed by CRM

| Area | Method | Path | Request | Success |
|---|---|---|---|---|
| Profile | PATCH | `/api/users/me` | `{name,email}` | updated current user |
| Staff/users | GET | `/api/users` | paginated; filters `role,q` | `{data,page,limit,total}` |
| Staff/users | GET | `/api/users/:id` | — | user |
| Staff/users | POST | `/api/users` | `{username,password,role,name,email}` | `201 User` |
| Staff/users | PATCH | `/api/users/:id` | `{role,name,email,active}` | updated user |
| Staff/users | DELETE | `/api/users/:id` | — | soft deactivation |
| Purchase orders | POST | `/api/purchase-orders` | `{supplier,items:[{productId,quantity,cost}],status?}` | `201 PurchaseOrder` |
| Purchase orders | GET | `/api/purchase-orders` | filters `supplier,status` | paginated/new shape |
| Purchase orders | GET | `/api/purchase-orders/:id` | — | PurchaseOrder |
| Purchase orders | POST | `/api/purchase-orders/:id/send` | — | status transition |
| Purchase orders | POST | `/api/purchase-orders/:id/validate` | `{receivedItems?,notes?}` | PurchaseOrder |
| Purchase orders | POST | `/api/purchase-orders/:id/complete` | `{receivedItems?,notes?}` | completed PurchaseOrder |
| Notifications | PATCH | `/api/notifications/:id/read` | — | read notification |
| Notifications | POST | `/api/notifications/read-all` | — | `{unreadCount}` |
| Deliveries | GET | `/api/deliveries/mine` | — | current crew deliveries |
| Customers | GET | `/api/customers` | paginated, search | `{data,page,limit,total}` |
| Customers | GET | `/api/customers/:id` | — | customer |
| Customers | GET | `/api/customers/:id/orders` | — | customer orders |
| Feedback | POST | `/api/feedback` | `{orderId,customerId,rating,message,type}` | `201 Feedback` |
| Feedback | GET | `/api/feedback` | filters `status,type,order`; paginated | `{data,page,limit,total}` |
| Feedback | GET | `/api/feedback/:id` | — | Feedback |
| Feedback | PATCH | `/api/feedback/:id/status` | `{status,internalNote?}` | updated Feedback |
| Invoices | POST | `/api/invoices` | `{orderId,number?,metadata?}` | `201 Invoice` |
| Invoices | GET | `/api/invoices` | filters `order,customer,date`; paginated | `{data,page,limit,total}` |
| Invoices | GET | `/api/invoices/:id` | — | Invoice |
| Invoices | GET | `/api/invoices/:id/pdf` | — | PDF |
| Reports | GET | `/api/reports/sales` | `from,to,groupBy` | aggregate |
| Reports | GET | `/api/reports/inventory` | `category,lowStock` | aggregate |
| Reports | GET | `/api/reports/deliveries` | `from,to,status,crewId` | aggregate |
