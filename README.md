# Hericule — Cultural & Heritage Tourism Platform

**Hericule** is a MERN stack platform for travelers who care about **culture, heritage, and traditional experiences** — not generic sightseeing alone. Users explore **traditional hotels**, **restaurants**, **regional cuisines**, and **historical monuments** across India. Admins curate listings; everyone else browses with search, filters, and pagination.

> **What makes it different:** It targets people who travel *for cultural immersion* (aligned with heritage-tourism use cases such as SIH problem statements). Listings are structured around place, cuisine type, monument category, and ratings — not a general booking clone.

---

## 1. Platform overview

| Layer | Technology | Why it was chosen |
|-------|------------|-------------------|
| **Frontend** | React, React Router, Context API | Reusable UI components; SPA = faster navigation, less full-page reload |
| **HTTP client** | Axios + interceptors | One place to attach JWT and handle expired sessions |
| **Backend** | Node.js, Express | Same language as React; thin REST API with middleware pipeline |
| **Database** | MongoDB + Mongoose | Flexible schema for varied listing fields; indexes on `city`, `state`, `category`, `rating` |
| **Deploy** | Vercel (client), Render (API), Atlas (DB) | Cloud-ready MERN deployment |

**Architecture:** Strict **MVC** — Models talk to MongoDB, Controllers handle decisions, Routes map URLs. The React app is the *view* users interact with; the API returns JSON. If the database changes later, mostly **models** change — routes and React stay stable.

📐 **Full architecture diagrams:** [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 2. Four resource modules (Factory Design Pattern)

The app has **four modules:** Hotels, Restaurants, Cuisines, Monuments.

**Problem before factory:** Separate controllers for each module meant the same CRUD logic (pagination, filters, errors) was copied **four times**. A bug in `deleteOne` required **four fixes**.

**Solution:** A **Factory** (creational pattern) — a generic function that takes a **Mongoose model** and returns specialized handlers:

```javascript
exports.deleteOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return next(new AppError('Resource not found', 404));
    res.status(204).json({ status: 'success', data: null });
  });

// Per module — only the model changes:
exports.deleteHotel = factory.deleteOne(Hotel);
exports.deleteMonument = factory.deleteOne(Monument);
```

**Why it’s called a “factory”:** It *produces* five CRUD functions from one template, like a factory line.

| Metric | Without factory | With factory |
|--------|-----------------|--------------|
| CRUD functions | 4 modules × 5 = **20** | **5** shared + thin wiring |
| Duplicate logic removed | — | ~**75%** less repeated controller code |

**Adding a new resource:** Create model + 5 one-liners in controller + routes — no copy-paste of `getAll` / pagination / filter logic.

**Trade-off:** Custom per-resource logic is harder; for identical CRUD across modules, factory is the right fit.

**Factory vs Singleton:** Factory creates *new handler closures* per model. Singleton (e.g. one DB connection in `config/db.js`) ensures *one shared instance* app-wide.

📁 **Explore:** `factory/handlerFactory.js` → `controllers/*Controller.js` → `routes/*Routes.js`

---

## 3. Security — Authentication & Authorization

### Authentication — “Who are you?”

1. User **registers** → password hashed with **bcrypt** (12 rounds) before MongoDB save.  
2. User **logs in** → server compares hash with `comparePassword` → issues **JWT**.  
3. Frontend stores token in **localStorage**; Axios **request interceptor** adds `Authorization: Bearer <token>` on every call — no manual headers in components.

**Why bcrypt, not MD5/SHA256?**  
MD5/SHA256 are fast — bad for passwords (brute-force friendly). **bcrypt** is intentionally slow and **salts** automatically, so leaked DB hashes are costly to crack.

**Why JWT?**  
**Stateless** auth — `userId` and `role` live in the token payload; server does not need a session store. Structure: **header** + **payload** + **signature** (verified with `JWT_SECRET`). Expiry: **7 days** (`JWT_EXPIRES_IN`).

### Authorization — “What can you access?” (RBAC)

| Role | Permissions |
|------|-------------|
| **user** | View all listings (GET) |
| **admin** | View + **create, update, delete** listings |

**Flow:** `verifyToken` decodes JWT → loads user → `req.user`. Then `restrictTo('admin')` checks `req.user.role` before POST/PATCH/DELETE.

```javascript
router.delete('/:id', verifyToken, restrictTo('admin'), ctrl.deleteHotel);
```

**JWT storage (frontend):** **localStorage** — simple for SPAs. **Known risk:** XSS can read localStorage. **Mitigation for v2:** `httpOnly` cookies (not accessible from JavaScript). **XSS** = injected script runs in another user’s browser and can steal tokens.

📁 **Explore:** `models/User.js` → `controllers/authController.js` → `utils/signToken.js` → `middleware/verifyToken.js` → `middleware/restrictTo.js` → `client/src/services/api.js` → `client/src/context/AuthContext.jsx`

---

## 4. Axios interceptors

**Request interceptor:** Reads `hericule_token` from localStorage → sets `Authorization` header automatically.

**Response interceptor:** On **401** (invalid/expired token) → clears token + user → redirects to `/login`. User must log in again (no silent refresh token in v1).

This removes redundant `headers: { Authorization: ... }` from every API call.

📁 **Explore:** `client/src/services/api.js` → `client/src/services/resources.js`

---

## 5. MongoDB & performance

**Why MongoDB over SQL here:** Flexible documents for different listing shapes; easy to add fields per resource type.

**Indexes** (`schema.index()`): avoid full collection scans on common filters.

| Model | Indexed fields |
|-------|----------------|
| Hotel | `city`, `state`, `category`, `rating` |
| Restaurant | `city`, `cuisineType`, `rating` |
| Monument | `state`, `category` |
| Cuisine | `state`, `city` |

📁 **Explore:** `models/Hotel.js`, `Restaurant.js`, `Monument.js`, `Cuisine.js`

---

## 6. Dynamic filtering, search & pagination

**Dynamic filtering:** Query params become a MongoDB filter object — not hardcoded per route.

```
GET /api/hotels?city=Delhi&rating=4
GET /api/restaurants?cuisineType=Coastal&city=Mumbai
```

**Search:** `?search=fort` → case-insensitive regex on `name` and `description` (and other schema fields when present).

**Pagination:** Skip/limit (simpler than cursor-based; sufficient for this scale).

```
GET /api/hotels?page=2&limit=10
```

Response includes `totalResults`, `totalPages`, `currentPage`, `data`.

📁 **Explore:** `factory/handlerFactory.js` (`buildFilter`, `getAll`)

---

## 7. Centralized error handling

One **error-handling middleware** at the end of the Express stack normalizes:

- Mongoose **validation** errors  
- Invalid **ObjectId** (`CastError`)  
- **Duplicate key** (11000)  
- **JWT** invalid / expired  

Consistent JSON: `{ status, message }`.

📁 **Explore:** `middleware/errorHandler.js` → `utils/AppError.js` → `utils/catchAsync.js`

---

## 8. Frontend features

| Page | Purpose |
|------|---------|
| Home | Landing & navigation |
| Hotels / Restaurants / Cuisines / Monuments | Public browse + search/filter/pagination |
| Login / Register | Auth |
| Admin Dashboard | Full CRUD (admin-only route) |

**Protected routes:** `ProtectedRoute` — login required; `adminOnly` for `/admin`.

📁 **Explore:** `client/src/pages/` → `client/src/components/ListingPage.jsx` → `client/src/pages/Admin.jsx`

---

## 9. Deployment architecture

| Component | Host |
|-----------|------|
| React SPA | **Vercel** |
| Express API | **Render** (Web Service, `npm start`) |
| MongoDB | **Atlas** (connection string in `MONGO_URI`) |

Environment variables (`JWT_SECRET`, `MONGO_URI`, `CLIENT_URL`, `VITE_API_URL`) live on the host — **never** committed to Git.

📁 **Explore:** `render.yaml`, `client/vercel.json`, `.env.example`

---

## 10. Scalability (future)

Current stack is production-structured for portfolio/interview scale. To scale further:

- **Load balancers** + multiple API instances  
- **Redis** cache for hot listing queries  
- **CDN** for static images  
- **httpOnly cookies** + refresh tokens for auth hardening  

---

## 11. Interview quick map

| Topic | Start here |
|-------|------------|
| Factory pattern | `factory/handlerFactory.js` |
| RBAC | `middleware/restrictTo.js` + any `routes/*Routes.js` |
| JWT | `utils/signToken.js` + `middleware/verifyToken.js` |
| bcrypt | `models/User.js` |
| Axios interceptors | `client/src/services/api.js` |
| Pagination / filters | `factory/handlerFactory.js` |
| Admin CRUD UI | `client/src/pages/Admin.jsx` |
| Seed data | `scripts/seed.js` |

**Interview presentation (start here):** [INTERVIEW_PRESENTATION.md](./INTERVIEW_PRESENTATION.md) — problem statement, summaries, pitches, how to explain in interviews.  
**Architecture (diagrams):** [ARCHITECTURE.md](./ARCHITECTURE.md) — system diagrams, data flows, MVC, security, deployment.  
**Full directory guide:** [EXPLORE.md](./EXPLORE.md) — which folder to open per feature.  
**Interview presentation:** [INTERVIEW_PRESENTATION.md](./INTERVIEW_PRESENTATION.md) — problem statement, elevator pitches, interview flow.  
**Interview Q&A:** [INTERVIEW_QA.md](./INTERVIEW_QA.md) — JWT, RBAC, factory, bcrypt, pagination, etc.  
**Code walkthrough (file map):** [code_walkthrough.md](./code_walkthrough.md) — which files to open per feature.  
**Read-aloud script:** [code_read_aloud.md](./code_read_aloud.md) — what to say while screen-sharing code.  
**Run locally:** [SETUP.md](./SETUP.md) — short setup only.

---

## Demo accounts (after seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hericule.com | admin123 |
| User | user@hericule.com | user123 |

---

MIT License — built for learning, portfolios, and technical interviews.
