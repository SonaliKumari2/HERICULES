# Hericule — Interview Q&A (aligned with codebase)

Quick answers with file references. See [EXPLORE.md](./EXPLORE.md) for paths.

---

### 1. What is Hericule?

Cultural and heritage tourism platform. Users explore traditional **hotels**, **restaurants**, **cuisines**, and **monuments**. Targets travelers interested in cultural experiences (heritage / SIH-style use cases). Stack: React + Node/Express + MongoDB.

---

### 2. What problem did you face before the Factory pattern?

Separate controllers for monuments, hotels, restaurants, cuisines — same CRUD duplicated. Fixing pagination or delete logic meant changing **4 files**. Cumbersome and error-prone.

**After:** `factory/handlerFactory.js` + one-line wiring per model in `controllers/*Controller.js`.

---

### 3. How does a new resource module work after the factory?

1. Create Mongoose model  
2. Five exports: `factory.getAll(Model)`, `getOne`, `createOne`, `updateOne`, `deleteOne`  
3. Add routes with same RBAC as `routes/hotelRoutes.js`

Not literally one line, but **no duplicated CRUD logic**.

**Math:** 4 modules × 5 functions = 20 → 5 shared factory functions + thin wiring → ~**75%** reduction in repeated controller code.

---

### 4. What is JWT and how does it work?

**JSON Web Token** = header + payload + signature.

1. User logs in with email/password  
2. Server verifies → signs token with `JWT_SECRET` (`utils/signToken.js`)  
3. Client stores token (`localStorage`)  
4. Each request: `Authorization: Bearer <token>`  
5. `middleware/verifyToken.js` validates signature and expiry  

**Stateless** — no server session table; identity is in the token.

---

### 5. How is RBAC implemented? How does the backend know admin?

Role is in JWT payload (`userId`, `role`) and on `req.user` after `verifyToken`.  
`restrictTo('admin')` blocks non-admins on POST/PATCH/DELETE.

```javascript
router.delete('/:id', verifyToken, restrictTo('admin'), ctrl.deleteHotel);
```

---

### 6. localStorage vs httpOnly cookie?

**Chosen:** `localStorage` — simple for React SPA.  
**Risk:** XSS can read tokens.  
**v2:** httpOnly cookies (JS cannot access).  
**XSS:** malicious script on page steals localStorage; httpOnly cookies are not exposed to JS.

---

### 7. Why bcrypt, not MD5/SHA256?

bcrypt is **slow by design** + **salting** → harder brute-force. MD5/SHA256 are fast hashes, unsuitable for passwords.  
Flow: hash on register (`models/User.js`) → compare on login → JWT for subsequent requests → Axios adds token (`client/src/services/api.js`).

---

### 8. Why MongoDB over SQL?

Flexible schema for varied listing fields; document model fits tourism entities. **Indexes** on `city`, `category`, `rating`, etc. avoid full collection scans — faster filtered queries.

---

### 9. How is pagination implemented?

**Skip/limit** (not cursor-based — simpler for this project).  
Frontend sends `page` and `limit`; backend: `skip = (page - 1) * limit`.  
Implemented in `factory/handlerFactory.js` → `getAll`.

---

### 10. What is dynamic filtering?

Build MongoDB `filter` from `req.query` instead of hardcoding:

```
GET /api/hotels?city=Delhi&rating=4
```

Logic: `buildFilter()` in `factory/handlerFactory.js`.

---

### 11. Centralized error handling?

`middleware/errorHandler.js` registered **last** in `server.js`. Handles validation, CastError, duplicate key, JWT errors → consistent JSON.

---

### 12. Token expiry?

JWT expires in **7 days** (`JWT_EXPIRES_IN`). After expiry, API returns **401**; Axios interceptor clears `hericule_token` and redirects to login (re-login, not silent refresh in v1).

---

### 13. Hardest part?

Factory pattern — designing one generic `getAll` with pagination, dynamic filters, and search that works for all four models.

---

### 14. Factory vs Singleton?

| Pattern | Purpose in Hericule |
|---------|---------------------|
| **Factory** | Produces CRUD handlers per Model (`handlerFactory.js`) |
| **Singleton** | One DB connection (`config/db.js`) |

Factory = many specialized products from one template. Singleton = one shared instance.

---

### 15. How to scale?

Load balancers, Redis cache for hot queries, CDN for images, horizontal API replicas. Auth hardening: httpOnly cookies + refresh tokens.

---

### 16. Why is it called a "factory"?

It **manufactures** five CRUD functions from a single template when you pass a Model:

```javascript
exports.deleteHotel = factory.deleteOne(Hotel);
exports.deleteMonument = factory.deleteOne(Monument);
```

---

### Axios interceptors (bonus)

- **Request:** token from localStorage → header (no redundancy in components)  
- **Response:** 401 → clear storage → `/login`  

File: `client/src/services/api.js`
