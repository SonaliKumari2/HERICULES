# Hericule — Code Walkthrough (Interview File Map)

Use this document to know **which file to open** when explaining a feature, and **what order** to follow.

---

## Quick navigation by topic

| Topic | Open these files (in order) | Time |
|-------|----------------------------|------|
| **Architecture overview (start here)** | `ARCHITECTURE.md` (diagrams) → `server.js` | 5 min |
| **What is Hericule?** | `README.md` → `client/src/pages/Home.jsx` | 2 min |
| **MVC architecture** | `server.js` → `routes/index.js` → `controllers/` → `models/` → `client/src/App.jsx` | 5 min |
| **Factory Design Pattern** | `factory/handlerFactory.js` → `controllers/hotelController.js` → compare with `restaurantController.js` | 8 min |
| **Authentication (JWT + bcrypt)** | `models/User.js` → `controllers/authController.js` → `utils/signToken.js` → `middleware/verifyToken.js` | 10 min |
| **Authorization (RBAC)** | `middleware/restrictTo.js` → `routes/hotelRoutes.js` → `client/src/components/ProtectedRoute.jsx` → `client/src/pages/Admin.jsx` | 8 min |
| **Axios interceptors** | `client/src/services/api.js` → `client/src/context/AuthContext.jsx` → `client/src/services/resources.js` | 5 min |
| **Dynamic filtering & pagination** | `factory/handlerFactory.js` (`buildFilter`, `getAll`) → `client/src/components/ListingPage.jsx` | 5 min |
| **Centralized errors** | `utils/catchAsync.js` → `utils/AppError.js` → `middleware/errorHandler.js` → `server.js` (last middleware) | 4 min |
| **MongoDB indexes** | `models/Hotel.js` (repeat pattern in Restaurant, Monument, Cuisine) | 3 min |
| **Admin CRUD UI** | `client/src/pages/Admin.jsx` → `routes/hotelRoutes.js` (DELETE line) | 5 min |
| **Deployment** | `README.md` §9 → `.env.example` → `render.yaml` → `client/vercel.json` | 3 min |

---

## Recommended demo flow (15–20 minutes)

### 1. Platform intro (2 min)
- **File:** `README.md` (sections 1–2)
- **Say:** Hericule targets cultural/heritage travelers — hotels, restaurants, cuisines, monuments. MERN stack, MVC, four identical CRUD modules.

### 2. Factory pattern — the hardest part (8 min)
- **Start:** `factory/handlerFactory.js`
  - Show `getAll`, `getOne`, `createOne`, `updateOne`, `deleteOne`
  - Explain `buildFilter` (dynamic filtering from query params)
  - Explain skip/limit pagination
- **Then:** `controllers/hotelController.js`
  - Point out: only 5 one-liners — `factory.getAll(Hotel)`, etc.
- **Compare:** `controllers/monumentController.js` — same pattern, different model
- **Then:** `routes/hotelRoutes.js`
  - GET is public; POST/PATCH/DELETE need `verifyToken` + `restrictTo('admin')`

**Key numbers for interview:**
- 4 modules × 5 CRUD ops = 20 functions without factory
- With factory = 5 shared + thin wiring → **~75% less duplicated code**
- New module = create model + 5 one-liners + routes

### 3. Security — auth then authz (8 min)
- **Authentication chain:**
  1. `models/User.js` — bcrypt pre-save, `comparePassword`, `select: false` on password
  2. `controllers/authController.js` — register/login → `signToken`
  3. `utils/signToken.js` — JWT payload: `{ userId, role }`, expires 7d
  4. `middleware/verifyToken.js` — Bearer token → `req.user`
- **Authorization chain:**
  1. `middleware/restrictTo.js` — checks `req.user.role`
  2. `routes/hotelRoutes.js` line with `restrictTo('admin')` on DELETE
  3. `client/src/components/ProtectedRoute.jsx` — frontend mirror for `/admin`
  4. `client/src/pages/Admin.jsx` — only admins see CRUD UI

**RBAC table:**
| Role | Can do |
|------|--------|
| user | View listings (GET) |
| admin | View + create, update, **delete** listings |

### 4. Axios interceptors (3 min)
- **File:** `client/src/services/api.js`
- Request: reads `hericule_token` from localStorage → `Authorization: Bearer ...`
- Response: 401 → clear storage → redirect `/login`
- **File:** `client/src/services/resources.js` — all API calls use `api` (no manual headers)

### 5. Live demo commands
```bash
npm run seed          # admin@hericule.com / admin123
npm run dev           # backend :5000
npm run client        # frontend :5173
```
- Browse `/hotels` as guest (GET works)
- Login as user → no Admin link, cannot delete
- Login as admin → `/admin` → create/edit/delete

---

## File tree with purpose

```
FirstProject/
├── server.js                 # Express entry, middleware order, error handler last
├── config/db.js              # MongoDB singleton connection
├── factory/
│   └── handlerFactory.js     # ★ Factory pattern — shared CRUD
├── models/
│   ├── User.js               # bcrypt, role enum
│   ├── Hotel.js              # indexes for filters
│   ├── Restaurant.js
│   ├── Cuisine.js
│   └── Monument.js
├── controllers/
│   ├── authController.js     # register, login, getMe
│   ├── hotelController.js    # factory wiring only
│   └── ... (restaurant, cuisine, monument)
├── middleware/
│   ├── verifyToken.js        # JWT authentication
│   ├── restrictTo.js         # RBAC authorization
│   ├── errorHandler.js       # centralized errors
│   └── validators/           # express-validator rules
├── routes/
│   ├── index.js              # mounts /auth, /hotels, etc.
│   └── hotelRoutes.js        # RBAC on write routes
├── utils/
│   ├── signToken.js          # JWT creation
│   ├── catchAsync.js         # async error wrapper
│   └── AppError.js           # operational errors
├── scripts/
│   ├── seed.js               # demo data
│   └── verify.js             # module smoke test
└── client/src/
    ├── services/
    │   ├── api.js            # ★ Axios interceptors
    │   └── resources.js      # API helpers per module
    ├── context/AuthContext.jsx # login state + localStorage
    ├── components/
    │   ├── ListingPage.jsx   # reusable browse UI
    │   └── ProtectedRoute.jsx
    └── pages/
        ├── Admin.jsx         # admin CRUD
        └── Hotels.jsx        # thin wrapper → ListingPage
```

---

## Factory vs Singleton (interview one-liner)

| Pattern | Where in Hericule | Creates |
|---------|-------------------|---------|
| **Factory** | `factory/handlerFactory.js` | New handler set per Mongoose model |
| **Singleton** | `config/db.js` | One MongoDB connection for entire app |

---

## Related docs

- **[code_read_aloud.md](./code_read_aloud.md)** — exact sentences to say while screen-sharing each file
- **[README.md](./README.md)** — architecture, features, deployment
- **[INTERVIEW_QA.md](./INTERVIEW_QA.md)** — Q&A cheat sheet
