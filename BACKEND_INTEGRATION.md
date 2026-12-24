# Backend Integration Guide (Frontend Ready)

Yeh frontend **Backend-Ready** architecture par setup hai. Abhi `VITE_USE_MOCK=true` ki wajah se sab kuch demo data se chalta hai. Jab aap apna backend (Node/Express, .NET, Java Spring Boot, Django, Laravel, etc.) connect karna chahein, to sirf **3 steps** follow karein:

## Step 1: `.env` Update Karein
`frontend/.env` file mein ye change karein (reference: `.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_USE_MOCK=false
VITE_API_TIMEOUT=15000
```

Restart `npm run dev`.

## Step 2: Endpoint Paths Match Karein
Saare API URLs ek hi file mein hain:
- [`src/services/endpoints.js`](src/services/endpoints.js)

Agar backend ke route names alag hon, to sirf isi file mein update karein.

## Step 3: Expected Core Response Shapes

### Login (`POST /auth/login`)
Request:
```json
{
  "username": "admin",
  "password": "secret"
}
```
Response:
```json
{
  "token": "eyJhbGciOi...",
  "user": {
    "username": "admin",
    "displayName": "Vikash Sharma",
    "role": "Accounts Administrator"
  }
}
```
- `displayName` automatically Header, Profile Dropdown, Settings aur Offline Receipts mein show hoga.
- `token` har future request mein `Authorization: Bearer <token>` header ke roop mein auto-attach hoga (`src/services/apiClient.js`).
- `X-Campus-Name` header mein active campus auto-send hoga.
- Backend `401 Unauthorized` return karega to user automatically sign-out ho jayega.

### Students & Receipts
- `GET /masters/students` -> Array or `{ data: [...] }`
- `POST /masters/students` -> Created student object (or `{ data: {...} }`)
- `GET /transactions/receipts` -> Array or `{ data: [...] }`
- `POST /transactions/offline-receipts` -> Created receipt object (or `{ data: {...} }`)

### Other Modules (Master / Transaction / Hostel / Setup / Transport / Reports)
Use `createModuleService(category, slug)` from [`src/services/index.js`](src/services/index.js):

```js
import { createModuleService } from "../services";

const quotaApi = createModuleService("master", "quota-master");
const rows = await quotaApi.list();
await quotaApi.create(payload);
await quotaApi.update(id, payload);
await quotaApi.remove(id);
```

## Key Files
- `src/config/env.js` — Environment flags & storage keys
- `src/services/apiClient.js` — Axios instance, JWT/Campus interceptors, 401 handler, error normalizer
- `src/services/endpoints.js` — Single source of truth for REST endpoints
- `src/services/authService.js` — Login / Logout / Me service
- `src/services/portalService.js` — Student, Receipt, Institution & generic CRUD factory
- `src/services/index.js` — Barrel export
