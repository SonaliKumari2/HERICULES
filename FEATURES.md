# Hericule — Implementation checklist

**Where to open code:** [EXPLORE.md](./EXPLORE.md)  
**Interview answers:** [INTERVIEW_QA.md](./INTERVIEW_QA.md)  
**Run locally:** [SETUP.md](./SETUP.md)

Use this file to confirm every requirement from the project spec is implemented.

- [x] MERN stack (MongoDB, Express, React, Node)
- [x] React Router, Axios, Context API
- [x] MVC folders: config, factory, models, controllers, routes, middleware, utils
- [x] Factory: getAll, getOne, createOne, updateOne, deleteOne
- [x] Hotel, Restaurant, Cuisine, Monument models
- [x] User: name, email, password, role (user | admin)
- [x] bcrypt password hashing
- [x] JWT with userId + role, 7d expiry
- [x] verifyToken middleware
- [x] restrictTo(role) middleware
- [x] Admin-only POST/PATCH/DELETE
- [x] Public GET list + GET by id
- [x] Axios request interceptor (JWT from localStorage)
- [x] Axios response interceptor (401 → login)
- [x] Indexes: Hotel (city, state, category, rating)
- [x] Indexes: Restaurant (city, cuisineType, rating)
- [x] Indexes: Monument (state, category)
- [x] Dynamic query filters (no hardcoding)
- [x] Pagination: totalResults, totalPages, currentPage, data
- [x] Regex search on name/description
- [x] Global error handler (validation, cast, duplicate, JWT)
- [x] express-validator on auth + create routes
- [x] Frontend: Home, Hotels, Restaurants, Cuisines, Monuments, Login, Register, Admin
- [x] Admin dashboard full CRUD
- [x] Protected admin route (React + API)
- [x] Seed script
- [x] .env.example
- [x] render.yaml + client/vercel.json (deployment)
