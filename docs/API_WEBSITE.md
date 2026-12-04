# API_WEBSITE Contract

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
