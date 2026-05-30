# Hericule — Code Read Aloud Script

> **Before you open code:** read [INTERVIEW_PRESENTATION.md](./INTERVIEW_PRESENTATION.md) for problem statement, summary, and elevator pitches.

Read this **while sharing your screen** file-by-file. Each section has **what to say** and **what to point at**.

---

## Opening (30 seconds)

> "This is **Hericule** — a cultural and heritage tourism platform. Users explore traditional hotels, restaurants, regional cuisines, and monuments. It's built with React on the frontend, Node.js and Express on the backend, and MongoDB for storage. The backend follows MVC, and I used a **Factory Design Pattern** so four resource modules share one CRUD implementation instead of duplicating code four times."

---

## 1. `factory/handlerFactory.js` — Factory Design Pattern

**Open:** `factory/handlerFactory.js`

> "This is the core of the Factory pattern. Before this, I had separate controllers for hotels, restaurants, cuisines, and monuments — same getAll, getOne, create, update, delete logic copied four times. If delete had a bug, I had to fix it in four places."

**Point at `exports.getAll`:**

> "The factory takes a **Mongoose model** as input and returns a handler function. Here, `getAll` builds a dynamic filter from query parameters — city, rating, search — instead of hardcoding separate routes."

**Point at `buildFilter`:**

> "Dynamic filtering means the client sends `?city=Delhi&rating=4` and the backend builds `{ city: 'Delhi', rating: 4 }` automatically."

**Point at skip/limit:**

> "Pagination uses skip and limit. The frontend sends page and limit; the backend calculates skip as `(page - 1) * limit`. Cursor-based pagination is more efficient at huge scale, but skip/limit is enough here."

**Point at `exports.deleteOne`:**

> "Delete checks if the document exists — 404 if not — then returns 204. This one function serves hotels, restaurants, cuisines, and monuments."

**Interview numbers:**

> "Four modules times five CRUD operations equals twenty functions without the factory. With the factory, five shared functions plus one-liner wiring per module — that's about **seventy-five percent** less duplicated controller code."

**Why 'factory'?**

> "It's called a factory because it **produces** specialized CRUD handlers from a generic template — like a factory line where only the model name changes."

---

## 2. `controllers/hotelController.js` — Wiring the factory

**Open:** `controllers/hotelController.js`

> "This entire controller is just wiring. I pass the Hotel model into each factory function. Adding a new resource module means creating the model and five lines like this — no copy-paste of pagination or error handling."

**Open:** `controllers/monumentController.js` side-by-side

> "Monument is identical except the model is Monument. That's the whole point — logic stays in one place."

---

## 3. `routes/hotelRoutes.js` — RBAC on routes

**Open:** `routes/hotelRoutes.js`

> "GET routes are **public** — anyone can browse listings. POST, PATCH, and DELETE require two middlewares: first `verifyToken` for authentication — who are you — then `restrictTo('admin')` for authorization — what can you access."

**Point at DELETE line:**

> "Only admins can remove listings. Regular users get 403 Forbidden, not 401, because they're logged in but not allowed."

---

## 4. `models/User.js` — bcrypt password hashing

**Open:** `models/User.js`

> "When a user registers, the password never goes to MongoDB as plain text. A pre-save hook hashes it with **bcrypt** at twelve rounds."

**Why not MD5 or SHA256?**

> "MD5 and SHA256 are fast — attackers can brute-force billions of guesses per second. Bcrypt is **intentionally slow** and adds **salting** automatically, so even a database leak doesn't expose passwords directly."

**Point at `select: false`:**

> "Password is excluded from queries by default. Login explicitly selects it with `.select('+password')`."

---

## 5. `controllers/authController.js` + `utils/signToken.js` — JWT

**Open:** `controllers/authController.js`

> "Register creates a user with role `user`. Login compares the password hash, then calls `signToken` and sends the JWT to the client."

**Open:** `utils/signToken.js`

> "JWT has three parts: header, payload, and signature. The payload embeds `userId` and **role** for RBAC. Expiry is seven days."

**Why JWT?**

> "JWT is **stateless** — the server doesn't store sessions. Each request carries identity in the Authorization header. That's why Axios interceptors matter — they attach the token automatically."

---

## 6. `middleware/verifyToken.js` — Authentication middleware

**Open:** `middleware/verifyToken.js`

> "Every protected request sends `Bearer <token>`. This middleware verifies the signature with JWT_SECRET, loads the user from MongoDB, and sets `req.user` for downstream code."

---

## 7. `middleware/restrictTo.js` — Authorization middleware

**Open:** `middleware/restrictTo.js`

> "This is Role-Based Access Control. After authentication, we check if `req.user.role` is in the allowed roles — usually `admin` for write operations. If not, 403 Access Denied."

---

## 8. `client/src/services/api.js` — Axios interceptors

**Open:** `client/src/services/api.js`

> "Instead of manually adding Authorization headers on every fetch, I configured Axios interceptors once."

**Point at request interceptor:**

> "Before each request, it reads `hericule_token` from **localStorage** and sets the Bearer header."

**Point at response interceptor:**

> "On **401** — invalid or expired token — it clears localStorage and redirects to login. That's how token expiry is handled globally."

**localStorage vs httpOnly cookie:**

> "I used localStorage because it's simpler for SPAs. The trade-off is **XSS** — Cross-Site Scripting — where injected JavaScript can read localStorage. In v2 I'd use **httpOnly cookies** that JavaScript cannot access."

---

## 9. `client/src/context/AuthContext.jsx` — Frontend auth state

**Open:** `client/src/context/AuthContext.jsx`

> "After login, token and user are stored in localStorage. On app load, if a token exists, we call GET `/auth/me` to refresh user data from the server. The token attachment itself happens in the Axios interceptor, not here."

---

## 10. `client/src/components/ProtectedRoute.jsx` + `Admin.jsx`

**Open:** `ProtectedRoute.jsx`

> "Frontend authorization mirrors the backend. `/admin` requires login and `role === 'admin'`. Non-admins are redirected home."

**Open:** `Admin.jsx`

> "Admins get full CRUD on all four modules through the same resources API. Delete calls the protected DELETE route — backend still enforces admin even if someone bypasses the UI."

---

## 11. `client/src/components/ListingPage.jsx` — Reusable browse UI

**Open:** `ListingPage.jsx`

> "Hotels, Restaurants, Cuisines, and Monuments pages all reuse this component. Each passes its API helper and filter fields. Filters debounce and hit the factory's dynamic filter on the backend."

---

## 12. `middleware/errorHandler.js` — Centralized errors

**Open:** `middleware/errorHandler.js` then `server.js`

> "This middleware is registered **last** in server.js. Any error passed to `next(err)` — validation, CastError, duplicate key, JWT expired — becomes consistent JSON. Controllers use `catchAsync` so async errors reach here automatically."

---

## 13. `models/Hotel.js` — MongoDB indexes

**Open:** `models/Hotel.js`

> "Indexes on city, state, category, and rating avoid full collection scans when users filter. MongoDB's flexible schema fits varied listing fields better than rigid SQL tables for this use case."

---

## 14. Factory vs Singleton (if asked)

> "**Factory** in `handlerFactory.js` creates a new set of handlers every time you pass a model. **Singleton** in `config/db.js` creates one MongoDB connection shared by the whole app."

---

## 15. Scalability (if asked)

> "For scale I'd add Redis caching for hot listing queries, a load balancer for multiple API instances, and a CDN for images. Auth hardening would move tokens to httpOnly cookies with refresh tokens."

---

## 16. Deployment (if asked)

> "Frontend on Vercel, backend on Render as a web service with `npm start`, MongoDB on Atlas via connection string. Secrets like JWT_SECRET and MONGO_URI are environment variables — never committed to Git."

---

## Closing (30 seconds)

> "The hardest part was designing the factory so pagination, filtering, and error handling stay generic while still supporting search across different schema fields. Security is layered: bcrypt at rest, JWT in transit via interceptors, verifyToken for authentication, restrictTo for authorization, and the backend always has the final say on delete operations."

---

## Demo credentials (after `npm run seed`)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hericule.com | admin123 |
| User | user@hericule.com | user123 |
