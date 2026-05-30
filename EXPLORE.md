# Hericule — Where to explore each feature

Use this map when preparing for interviews or code walkthroughs. Open the paths in order top → bottom for a full flow.

---

## Platform & MVC entry

| What | Path | Notes |
|------|------|--------|
| API bootstrap | `server.js` | CORS, JSON, mounts `/api`, global error handler last |
| Route aggregator | `routes/index.js` | `/auth`, `/hotels`, `/restaurants`, `/cuisines`, `/monuments` |
| DB connection (singleton) | `config/db.js` | One Mongo connection for the app |
| React entry | `client/src/main.jsx` → `client/src/App.jsx` | Routes for all pages |

---

## 1. Hericule — Cultural tourism (four modules)

| Module | Model | Controller | Routes | Frontend page |
|--------|-------|------------|--------|---------------|
| Hotels | `models/Hotel.js` | `controllers/hotelController.js` | `routes/hotelRoutes.js` | `client/src/pages/Hotels.jsx` |
| Restaurants | `models/Restaurant.js` | `controllers/restaurantController.js` | `routes/restaurantRoutes.js` | `client/src/pages/Restaurants.jsx` |
| Cuisines | `models/Cuisine.js` | `controllers/cuisineController.js` | `routes/cuisineRoutes.js` | `client/src/pages/Cuisines.jsx` |
| Monuments | `models/Monument.js` | `controllers/monumentController.js` | `routes/monumentRoutes.js` | `client/src/pages/Monuments.jsx` |

**Shared listing UI (search, filter, pagination):**  
`client/src/components/ListingPage.jsx`  
**API helpers:** `client/src/services/resources.js`

**Sample data:** `scripts/seed.js`

---

## 2. Factory Design Pattern (~75% less duplicate CRUD)

| Step | Path |
|------|------|
| Generic CRUD + filters + pagination + search | `factory/handlerFactory.js` |
| Wire model → handlers (5 lines per module) | `controllers/hotelController.js` (same pattern for restaurant, cuisine, monument) |
| Public GET vs admin POST/PATCH/DELETE | `routes/hotelRoutes.js` (repeat pattern in other `*Routes.js`) |

**Interview talking points in file:** comments at top of `handlerFactory.js` and each `*Controller.js`.

---

## 3. Security — Authentication

| Step | Path |
|------|------|
| Password hashing (bcrypt) | `models/User.js` — `pre('save')` + `comparePassword` |
| Register / login | `controllers/authController.js` |
| JWT sign (`userId`, `role`, 7d) | `utils/signToken.js` |
| Auth routes | `routes/authRoutes.js` |
| Input validation | `middleware/validators/authValidators.js` |
| Frontend login state | `client/src/context/AuthContext.jsx` |
| Login / Register UI | `client/src/pages/Login.jsx`, `Register.jsx` |

---

## 4. Security — Authorization (RBAC)

| Step | Path |
|------|------|
| Verify JWT → `req.user` | `middleware/verifyToken.js` |
| Check role (`admin`) | `middleware/restrictTo.js` |
| Example protected route | `routes/hotelRoutes.js` — `verifyToken`, `restrictTo('admin')` on write ops |
| Admin-only React route | `client/src/components/ProtectedRoute.jsx` + `client/src/pages/Admin.jsx` |
| Navbar admin link | `client/src/components/Navbar.jsx` |

---

## 5. Axios interceptors

| Step | Path |
|------|------|
| Central instance + interceptors | `client/src/services/api.js` |
| Resource API calls (no manual auth headers) | `client/src/services/resources.js` |

**Token key:** `hericule_token` in `localStorage`.

---

## 6. MongoDB indexes & performance

| Model | Path |
|-------|------|
| Hotel indexes | `models/Hotel.js` |
| Restaurant indexes | `models/Restaurant.js` |
| Monument indexes | `models/Monument.js` |
| Cuisine indexes | `models/Cuisine.js` |

---

## 7. Dynamic filtering, search, pagination

| Feature | Path |
|---------|------|
| `buildFilter`, regex search, skip/limit | `factory/handlerFactory.js` |
| Try in browser | Any listing page + query bar in `ListingPage.jsx` |

**Example API calls:**

- `/api/hotels?city=Delhi&rating=4`
- `/api/hotels?page=2&limit=10&search=palace`

---

## 8. Centralized error handling

| Piece | Path |
|-------|------|
| Global handler (last middleware) | `middleware/errorHandler.js` |
| Custom operational errors | `utils/AppError.js` |
| Async wrapper (no try/catch in every controller) | `utils/catchAsync.js` |
| 404 for unknown routes | `middleware/notFound.js` |

---

## 9. Input validation

| Area | Path |
|------|------|
| Auth validators | `middleware/validators/authValidators.js` |
| Resource create rules | `middleware/validators/resourceValidators.js` |
| Run validators | `middleware/validate.js` |

---

## 10. Admin dashboard (full CRUD)

| Piece | Path |
|-------|------|
| Admin UI | `client/src/pages/Admin.jsx` |
| Protected route in router | `client/src/App.jsx` |

---

## 11. Deployment

| Piece | Path |
|-------|------|
| Render API blueprint | `render.yaml` |
| Vercel SPA config | `client/vercel.json` |
| Env template | `.env.example`, `client/.env.example` |

---

## 12. Verify & scripts

| Command | File |
|---------|------|
| `npm run seed` | `scripts/seed.js` |
| `npm run verify` | `scripts/verify.js` |
| `install.bat` | `install.bat` |
| npm scripts | `package.json` |

---

## Suggested interview walk order (15 min)

1. `README.md` — elevator pitch  
2. `factory/handlerFactory.js` + `controllers/hotelController.js` — factory pattern  
3. `routes/hotelRoutes.js` — RBAC on one route  
4. `models/User.js` + `utils/signToken.js` — bcrypt + JWT  
5. `client/src/services/api.js` — interceptors  
6. `client/src/pages/Admin.jsx` — end-to-end admin flow  
