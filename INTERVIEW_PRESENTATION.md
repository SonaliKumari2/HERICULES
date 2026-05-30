# Hericule — Interview Presentation Guide

**Purpose of this document:** Use this when an interviewer asks you to *introduce the project*, *describe the problem statement*, *summarize what you built*, or *walk them through it*. It gives you **ready-to-speak answers** in short, medium, and detailed form.

**Companion docs:**
| When you need… | Open |
|----------------|------|
| Architecture diagrams | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Which file to open while coding | [code_walkthrough.md](./code_walkthrough.md) |
| Exact lines to read on screen | [code_read_aloud.md](./code_read_aloud.md) |
| Technical Q&A (JWT, factory, etc.) | [INTERVIEW_QA.md](./INTERVIEW_QA.md) |
| **Question types & what to expect** | [INTERVIEW_PRESENTATION.md](./INTERVIEW_PRESENTATION.md) **Part 7** |

---

## Part 1 — The Problem (Context)

### What is the real-world problem?

India has rich cultural heritage — heritage hotels, regional cuisines, historical monuments, traditional restaurants — but this information is **scattered** across generic travel sites, blogs, and social media. Travelers who specifically want **cultural immersion** (not just “top 10 tourist spots”) struggle to:

- Find **authentic** heritage stays and local food in one place  
- Filter by **region, cuisine type, monument category**, and ratings  
- Trust that listings are **curated** and up to date  

Generic platforms (MakeMyTrip, Google Maps, TripAdvisor) focus on bookings and reviews for **mass tourism**, not on **culture-first** discovery.

### Formal problem statement (use this when they ask directly)

> **Problem statement:**  
> There is no dedicated digital platform that helps culture-focused travelers **discover, explore, and browse** traditional hotels, regional restaurants, local cuisines, and historical monuments in a structured way — with search, filters, and trusted admin-curated content — while keeping the system **secure** (only authorized admins can add or remove listings).

**One-line version:**

> Culture-oriented tourists lack a single platform to explore heritage hotels, cuisines, restaurants, and monuments with proper filtering and admin-managed listings.

**SIH / hackathon angle (if relevant):**

> This aligns with Smart India Hackathon–style heritage tourism problems: promoting cultural experiences, preserving visibility of local heritage, and giving travelers a focused tool instead of generic travel aggregators.

---

## Part 2 — How to Answer: “Describe the problem statement”

### Short answer (20 seconds)

> “Travelers interested in cultural experiences don’t have one place to discover heritage hotels, regional food, and monuments with proper filters. Information is fragmented. Hericule solves that by centralizing four modules — hotels, restaurants, cuisines, monuments — with search, pagination, and admin-curated listings.”

### Medium answer (45 seconds)

> “The problem is **discovery and curation** for heritage tourism. People who travel for culture — not just sightseeing — need structured listings by city, state, category, and rating. Existing apps are booking-first or too generic.  
>  
> We built **Hericule**: a MERN platform where **users browse** listings freely, and **admins manage** content through secure CRUD. The backend uses a Factory pattern so four similar modules don’t duplicate code, and JWT + role-based access ensures only admins can create or delete listings.”

### Detailed answer (90 seconds — use if they want depth)

> “**Context:** India’s heritage tourism market is huge, but digital tools treat culture as a side feature, not the main product.  
>  
> **Problem:** Culture-focused travelers cannot easily find authentic hotels, regional cuisines, traditional restaurants, and monuments in one unified, filterable catalog. Content quality also needs **admin control** — random users shouldn’t add or delete official listings.  
>  
> **Constraints we cared about:**  
> - Same CRUD logic for four resource types → risk of duplicated, buggy code  
> - Security → authentication (who you are) and authorization (what you can do)  
> - Performance → filtering by city/state without scanning the whole database  
>  
> **Outcome:** Hericule — browse for everyone, manage for admins only, built on React, Node/Express, MongoDB, with Factory pattern, JWT, and Axios interceptors.”

---

## Part 3 — Project Summary (What You Built)

### One-paragraph summary

**Hericule** is a cultural and heritage tourism web application. Users explore **hotels**, **restaurants**, **cuisines**, and **monuments** with dynamic filters, search, and pagination. **Admins** log in to create, update, and delete listings; regular users and guests can only view. The stack is **React** (frontend SPA), **Node.js + Express** (REST API, MVC), and **MongoDB** (flexible schemas + indexes). Key engineering decisions: **Factory Design Pattern** for shared CRUD (~75% less duplicated controller code), **JWT + bcrypt** for auth, **RBAC** so only admins mutate data, and **Axios interceptors** to attach tokens on every request automatically.

### Bullet summary (for “give me an overview”)

| Area | What you did |
|------|----------------|
| **Domain** | Heritage tourism — 4 modules: Hotels, Restaurants, Cuisines, Monuments |
| **Users** | Guest/User (read) · Admin (full CRUD) |
| **Frontend** | React SPA, reusable `ListingPage`, Admin dashboard, protected routes |
| **Backend** | Express REST API, MVC, centralized error handling |
| **Pattern** | Factory pattern — one `handlerFactory` → four thin controllers |
| **Security** | bcrypt passwords, JWT, `verifyToken` + `restrictTo('admin')` |
| **Frontend HTTP** | Axios interceptors — auto Bearer token, 401 → logout |
| **Data** | MongoDB with indexes on city, state, category, rating |
| **Deploy** | Vercel (client), Render (API), MongoDB Atlas |

### Numbers to remember (impresses interviewers)

| Metric | Value |
|--------|-------|
| Resource modules | 4 |
| CRUD ops per module | 5 |
| Without factory | 4 × 5 = **20** duplicated handlers |
| With factory | **5** shared + thin wiring |
| Code reduction | ~**75%** less repeated controller logic |
| JWT expiry | 7 days (configurable) |
| bcrypt rounds | 12 |

---

## Part 4 — Elevator Pitches (Memorize One)

### 30-second pitch

> “I built **Hericule**, a heritage tourism platform on the MERN stack. Users explore hotels, restaurants, cuisines, and monuments with filters and pagination. Admins curate listings through a secure dashboard. I used the **Factory pattern** to avoid duplicating CRUD across four modules, and **JWT with role-based access** so only admins can add or delete content.”

### 1-minute pitch

> “**Problem:** Culture-focused travelers don’t have one trusted place to discover heritage stays, regional food, and monuments.  
>  
> **Solution:** Hericule — a React frontend and Express API with MongoDB. Four listing types share one factory-based CRUD layer, which cut duplicated backend code by about seventy-five percent.  
>  
> **Security:** Passwords hashed with bcrypt; login returns a JWT; Axios interceptors attach the token automatically; middleware enforces admin-only writes.  
>  
> **Result:** Public browse experience for users, full CRUD for admins, deployed on Vercel, Render, and Atlas.”

### 2-minute pitch (project presentation opening)

> “Good morning. I’ll walk you through **Hericule** — a cultural and heritage tourism platform.  
>  
> **The problem:** People who travel for cultural immersion — heritage hotels, local cuisines, historical sites — struggle with fragmented information on generic travel apps that prioritize bookings over culture.  
>  
> **Our approach:** A dedicated MERN application with four modules — hotels, restaurants, cuisines, monuments. Anyone can browse with search and filters; only admins can manage listings.  
>  
> **Architecture:** MVC on the backend — models for MongoDB, thin controllers wired to a **Factory pattern** so pagination, filtering, and delete logic live in one file instead of four.  
>  
> **Security:** Authentication answers ‘who are you’ — bcrypt + JWT. Authorization answers ‘what can you access’ — role-based middleware; delete routes require admin. On the frontend, Axios interceptors add the JWT to every request so we don’t repeat header logic.  
>  
> **Why this stack:** React for reusable UI and SPA navigation; Node for one language across the stack; MongoDB for flexible listing schemas and indexes on city and category for fast queries.  
>  
> I can show the architecture diagram, then walk through the factory and auth flow in code if you’d like.”

---

## Part 5 — How to Explain It in an Interview (Step-by-Step)

Follow this **order** unless the interviewer jumps to a specific topic.

### Step 0 — Before they ask (opening)

1. State the **problem** in one sentence  
2. Name the **product** (Hericule) and **stack** (MERN)  
3. Offer: “I can go high-level or dive into code — what would you prefer?”

### Step 1 — Problem → Solution bridge (1–2 min)

```
Problem (fragmented cultural tourism info)
    ↓
Requirements (browse + filter + admin CRUD + security)
    ↓
Solution (Hericule — 4 modules, RBAC, Factory pattern)
```

**Say:** “We needed read access for everyone and write access only for admins, with the same list/detail/create/update/delete behavior for four entity types — that’s what drove the Factory pattern.”

### Step 2 — Architecture (2–3 min)

Open **[ARCHITECTURE.md](./ARCHITECTURE.md)** or draw on whiteboard:

1. Browser → React → Axios → Express → MongoDB  
2. MVC: React = View, routes + controllers = Controller, Mongoose models = Model  
3. Middleware chain: `verifyToken` → `restrictTo('admin')` on DELETE/POST/PATCH  

### Step 3 — Deep dive they usually ask (pick based on question)

| If they ask… | Go to… |
|--------------|--------|
| Design patterns | `factory/handlerFactory.js` → [code_read_aloud.md §1](./code_read_aloud.md) |
| Security | `User.js` → `authController.js` → `verifyToken.js` → `restrictTo.js` |
| Frontend auth | `api.js` interceptors → `AuthContext.jsx` |
| Scalability | Indexes in models, pagination, future Redis/CDN (README §10) |
| Your contribution | Factory refactor, auth flow, interceptors, admin UI |

### Step 4 — Demo (if allowed, 3–5 min)

1. Home page → browse hotels with city filter  
2. Login as **user** → no Admin link, cannot delete  
3. Login as **admin** → `/admin` → create or delete a listing  
4. Optional: show Network tab — `Authorization: Bearer` header on requests  

**Demo accounts (after `npm run seed`):**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hericule.com | admin123 |
| User | user@hericule.com | user123 |

### Step 5 — Closing (30 seconds)

> “To summarize: Hericule solves cultural tourism discovery with four curated modules, Factory-based CRUD for maintainability, and layered security with JWT and admin-only writes. The hardest part was keeping the factory generic enough for filters and pagination while still supporting all four schemas. Happy to answer questions or show any file.”

---

## Part 6 — Common Opening Questions (Verbatim Answers)

### “Tell me about your project.”

Use the **1-minute pitch** from Part 4, then pause for questions.

### “What was the problem statement?”

Use the **medium answer** from Part 2.

### “Why did you choose this problem?”

> “Heritage tourism is underserved by generic apps. I wanted a portfolio project that combines real domain value with solid backend patterns — CRUD at scale, auth, and clean architecture — not just a todo app.”

### “What is unique about Hericule?”

> “It’s **culture-first**, not booking-first. Four heritage-specific modules in one app, admin-curated listings, and engineering choices like Factory pattern and RBAC that mirror how you’d structure a production tourism API.”

### “What was the hardest part?”

> “The **Factory Design Pattern** — making one generic CRUD layer handle dynamic filters, search, pagination, and 404 handling for four different Mongoose models without over-engineering custom logic per module.”

### “What would you improve next?”

> “Move JWT from localStorage to **httpOnly cookies** to reduce XSS risk, add **refresh tokens**, **Redis** cache for hot listing queries, and image upload via CDN instead of URL strings.”

### “What did you learn?”

> “How creational patterns reduce duplication in real APIs, the difference between authentication and authorization, and why cross-cutting concerns like token attachment belong in Axios interceptors, not in every component.”

---

## Part 7 — Types of Questions Interviewers May Ask You

Interviewers rarely ask random questions. They usually follow **categories**. Use this section to **predict what comes next** and know **where to answer from**.

**Legend:**
- 📁 = file to open if they want code proof  
- 📄 = answer in [INTERVIEW_QA.md](./INTERVIEW_QA.md)  
- 🗣️ = ready script in this doc (Parts 2, 4, 6)

---

### Overview — 10 question categories

| # | Category | What they are testing | Likelihood |
|---|----------|----------------------|------------|
| A | **Project & problem** | Do you understand *why* you built it? | Very high |
| B | **Architecture & MVC** | Can you explain system structure? | Very high |
| C | **Design patterns** | Factory, Singleton — do you know trade-offs? | High |
| D | **Security (auth + authz)** | JWT, bcrypt, RBAC — core backend skill | Very high |
| E | **Frontend & HTTP** | React, Axios interceptors, protected routes | High |
| F | **Database & performance** | MongoDB, indexes, filters, pagination | Medium–High |
| G | **API & backend logic** | CRUD, errors, validation, middleware order | Medium |
| H | **Deployment & environment** | Vercel, Render, Atlas, env vars | Medium |
| I | **Behavioral & process** | Your role, challenges, learnings, AI use | High |
| J | **Improvements & trade-offs** | What you’d fix, scale, security gaps | High |

---

### Category A — Project & problem statement

**Why they ask:** To see if you built a real product or copied a tutorial.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| What is Hericule? | Culture-first tourism — 4 modules | 🗣️ Part 4 · 📄 Q1 |
| Describe the problem statement | Fragmented heritage info, need curation | 🗣️ Part 2 |
| Who are the users? | Guest/user (browse), admin (CRUD) | Part 3 table |
| What makes it unique? | Not booking-first; heritage-focused | 🗣️ Part 6 |
| Why this problem / SIH angle? | Underserved cultural travelers | Part 1 |
| What are the 4 modules? | Hotels, restaurants, cuisines, monuments | Part 3 |
| What can a normal user do vs admin? | User: GET only · Admin: POST/PATCH/DELETE | 📄 Q5 · 📁 `routes/hotelRoutes.js` |

**How to answer:** Problem → users → solution → one tech highlight. Never start with “I used React.”

---

### Category B — Architecture & MVC

**Why they ask:** To check if you understand layering, not just file names.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| Explain your architecture | MERN + MVC | [ARCHITECTURE.md](./ARCHITECTURE.md) §1–2 |
| What is MVC in your project? | React=View, routes/controllers=Controller, models=Model | 🗣️ Part 5 Step 2 |
| Why MERN / monolithic? | One language (JS), flexible MongoDB schema | Part 3 · README §1 |
| Why React SPA? | Reusable components, less page reload | README §1 |
| Request flow from browser to DB? | Axios → Express → middleware → factory → Mongoose | ARCHITECTURE.md §4, §6 |
| Middleware order in Express? | CORS → JSON → routes → notFound → errorHandler | 📁 `server.js` · ARCHITECTURE.md §6 |
| What if you change database? | Mostly models change; routes/React stable | 🗣️ Part 4 (2-min pitch) |

**How to answer:** Draw or open ARCHITECTURE.md diagram first, then one code file as proof.

---

### Category C — Design patterns (Factory & Singleton)

**Why they ask:** Factory pattern is your **hardest / most distinctive** topic — expect depth here.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| What design pattern did you use? | Factory (creational) | 📁 `factory/handlerFactory.js` |
| Why Factory pattern? | 4 modules, same CRUD → avoid duplication | 📄 Q2 · 🗣️ Part 6 “hardest part” |
| Problem before Factory? | 4 controllers, fix bugs 4 times | 📄 Q2 |
| How add a new resource module? | Model + 5 factory lines + routes | 📄 Q3 |
| 75% code reduction — explain | 20 handlers → 5 shared + wiring | Part 3 numbers |
| Why called “factory”? | Produces CRUD handlers from one template | 📄 Q16 |
| Factory vs Singleton? | Factory: new handlers per model · Singleton: one DB connection | 📄 Q14 · 📁 `config/db.js` |
| Disadvantage of Factory? | Hard when custom per-resource logic needed | README §2 trade-off |
| Show deleteOne implementation | Generic Model → findByIdAndDelete | 📁 `handlerFactory.js` · code_read_aloud §1 |

**How to answer:** State problem (duplication) → show factory file → show thin `hotelController.js` → give 75% number.

---

### Category D — Security (authentication & authorization)

**Why they ask:** Separates candidates who “added login” vs who understand security layers.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| How does authentication work? | Register → bcrypt hash → login → JWT | 📁 `User.js`, `authController.js` |
| Authentication vs authorization? | Who are you? vs What can you access? | 🗣️ Part 4 · ARCHITECTURE.md §4 |
| What is JWT? How does it work? | header + payload + signature, stateless | 📄 Q4 · 📁 `signToken.js` |
| What is in JWT payload? | userId, role, expiry | 📁 `utils/signToken.js` |
| How implement RBAC? | verifyToken → restrictTo('admin') | 📄 Q5 · 📁 `restrictTo.js` |
| Why bcrypt not MD5/SHA256? | Slow + salted → anti brute-force | 📄 Q7 · 📁 `User.js` |
| Where store JWT on frontend? | localStorage — simple but XSS risk | 📄 Q6 |
| What is XSS? | Injected JS reads localStorage | 📄 Q6 |
| Why httpOnly cookie better? | JS cannot access cookie | 📄 Q6 · 🗣️ Part 6 improvements |
| Token expiry handling? | 7 days; 401 → interceptor clears token | 📄 Q12 · 📁 `api.js` |
| Can user delete a listing? | No — only admin on DELETE route | 📁 `hotelRoutes.js` |
| 401 vs 403? | 401 = not authenticated · 403 = authenticated but forbidden | 📁 `verifyToken.js`, `restrictTo.js` |

**How to answer:** Always say **auth first, authz second**. Walk login → token → middleware chain on DELETE.

---

### Category E — Frontend & HTTP (React, Axios)

**Why they ask:** To see if frontend and backend security connect.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| Why Axios interceptors? | Auto attach JWT; no repeated headers | 📄 bonus · 📁 `api.js` |
| What does request interceptor do? | Read token from localStorage → Bearer header | code_read_aloud §8 |
| What does response interceptor do? | 401 → clear storage → redirect login | 📁 `api.js` |
| How protect /admin route? | ProtectedRoute + adminOnly | 📁 `ProtectedRoute.jsx` |
| Reusable listing UI? | ListingPage used by 4 module pages | 📁 `ListingPage.jsx` |
| Auth state management? | Context API + localStorage | 📁 `AuthContext.jsx` |
| Why not attach token in every component? | DRY — cross-cutting concern in one place | 🗣️ Part 6 learnings |

**How to answer:** Open `api.js` → show interceptors → show one page that calls `resources.js` without manual headers.

---

### Category F — Database & performance

**Why they ask:** MongoDB choice and indexes show you think about queries, not just CRUD.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| Why MongoDB over SQL? | Flexible schema for varied listings | 📄 Q8 |
| What indexes did you add? | city, state, category, rating per model | 📁 `models/Hotel.js` |
| Why indexes? | Faster filters — avoid full collection scan | README §5 |
| What is dynamic filtering? | Query params → MongoDB filter object | 📄 Q10 · 📁 `buildFilter` |
| How pagination works? | skip/limit; page & limit from frontend | 📄 Q9 |
| Skip/limit vs cursor pagination? | Skip simpler; cursor better at huge scale | code_read_aloud §1 |
| Example filter URL? | `/api/hotels?city=Delhi&rating=4` | README §6 |

**How to answer:** Give one example URL → explain filter object → mention indexes on those fields.

---

### Category G — API & backend logic

**Why they ask:** Tests practical Express/Mongoose knowledge.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| REST endpoints for hotels? | GET public; POST/PATCH/DELETE admin | 📁 `hotelRoutes.js` |
| Centralized error handling? | errorHandler last in server.js | 📄 Q11 · 📁 `errorHandler.js` |
| What is catchAsync? | Wraps async handlers → next(err) | 📁 `utils/catchAsync.js` |
| Validation on create? | express-validator + validate middleware | 📁 `validators/resourceValidators.js` |
| What if document not found on delete? | 404 via AppError | 📁 `handlerFactory.js` deleteOne |
| GET vs POST vs PATCH vs DELETE? | Read vs create vs partial update vs remove | Standard REST |

**How to answer:** Pick one route file and explain method + middleware stack per HTTP verb.

---

### Category H — Deployment & environment

**Why they ask:** Shows the project is deployable, not localhost-only.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| Where is frontend deployed? | Vercel | README §9 · ARCHITECTURE.md §9 |
| Where is backend deployed? | Render (web service, npm start) | README §9 |
| Where is database? | MongoDB Atlas | README §9 |
| Environment variables? | JWT_SECRET, MONGO_URI, CLIENT_URL, VITE_API_URL | 📁 `.env.example` |
| Why env vars not in Git? | Secrets must not be committed | README §9 |
| How frontend talks to backend in prod? | VITE_API_URL points to Render API | 📁 `client/.env.example` |

**How to answer:** Name three hosts (Vercel, Render, Atlas) + say secrets live in host dashboard, not repo.

---

### Category I — Behavioral & process (about YOU)

**Why they ask:** To assess ownership, honesty, and how you work.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| What was the hardest part? | Factory pattern — generic CRUD for 4 models | 🗣️ Part 6 · 📄 Q13 |
| What did you learn? | Patterns, auth vs authz, interceptors | 🗣️ Part 6 |
| What was your role? | Full-stack (adjust if team project) | Be honest |
| Did you use AI? | Boilerplate CRUD → refactored to factory; auth you understood | See below |
| Timeline / how long? | State your real timeline | Be honest |
| One bug you fixed? | e.g. authController syntax, isAdmin in context | Your experience |
| Why should we hire you based on this project? | Problem-solving + patterns + security | Combine Part 3 + 6 |

**If they ask about AI (be honest):**

> “I used AI for initial boilerplate — separate CRUD controllers — then **refactored** into the Factory pattern myself because duplication was hard to maintain. Critical parts like authentication flow, RBAC middleware, and interceptor behavior I implemented and tested so I can explain every line.”

---

### Category J — Improvements, scale & trade-offs

**Why they ask:** Strong candidates know limits of v1.

| Example question | Quick pointer | Where to answer |
|------------------|---------------|-----------------|
| What would you improve? | httpOnly cookies, refresh tokens, Redis, CDN | 🗣️ Part 6 · 📄 Q15 |
| How to scale? | Load balancer, Redis cache, CDN, more API instances | 📄 Q15 |
| Is localStorage production-ready? | Works for demo; XSS risk — cookies in v2 | 📄 Q6 |
| Refresh token? | Not in v1 — re-login on 401 | 📄 Q12 |
| Image handling? | URL strings now; CDN + upload later | Improvements |
| Rate limiting / CORS? | CORS in server.js; rate limit = future | 📁 `server.js` |
| When is Factory over-engineering? | When modules need very different logic | README §2 |

**How to answer:** Acknowledge one weakness honestly → give a concrete v2 fix.

---

### Category K — Tricky / follow-up questions (be ready)

These often come **after** your initial answer — interviewers probe depth.

| Tricky question | What they want | Strong answer angle |
|-----------------|----------------|---------------------|
| “Is JWT in localStorage secure?” | Security awareness | “Acceptable for learning; production → httpOnly + HTTPS + CSP” |
| “Can user change role in JWT?” | Signature understanding | “Payload can be read but not forged without JWT_SECRET” |
| “Why not sessions instead of JWT?” | Trade-off knowledge | “JWT = stateless, scales horizontally; sessions need store” |
| “What if admin token is stolen?” | Real-world thinking | “Short expiry, refresh rotation, HTTPS, httpOnly in v2” |
| “Why not one controller file?” | Architecture judgment | “Factory keeps routes thin; logic centralized but modules separable” |
| “Duplicate filter logic on frontend?” | Critical thinking | “ListingPage is shared; backend filter is single buildFilter” |
| “How test admin delete?” | Practical knowledge | “Seed admin user; login; DELETE with Bearer token” |
| “What happens if MongoDB is down?” | Error handling | “connectDB fails; errorHandler for runtime errors” |

---

### Question flow — what usually comes in order

Typical **15-minute** interview sequence:

```
1. Tell me about your project          → Category A
2. Problem statement?                  → Category A
3. Architecture / MVC?                 → Category B
4. Hardest part / Factory pattern?     → Category C
5. How does login & admin work?        → Category D
6. Axios interceptors?                 → Category E
7. MongoDB / pagination / filters?     → Category F
8. What would you improve?             → Category J
9. What did you learn?                 → Category I
```

Use this to **steer back** if you drift:  
> “That relates to security — I can also show the middleware chain on DELETE if helpful.”

---

### Preparation checklist (night before)

- [ ] Memorize **30-second pitch** (Part 4)  
- [ ] Memorize **problem statement** — medium answer (Part 2)  
- [ ] Know **4 modules** and **user vs admin** permissions  
- [ ] Know **75%** factory math (20 → 5 functions)  
- [ ] Explain **auth vs authz** in one sentence each  
- [ ] Open tabs ready: `handlerFactory.js`, `hotelRoutes.js`, `api.js`, `ARCHITECTURE.md`  
- [ ] Run `npm run seed` — demo accounts working  
- [ ] Skim [INTERVIEW_QA.md](./INTERVIEW_QA.md) all 16 questions  

---

## Part 8 — Problem vs Solution (Side-by-Side Slide)

Use this as a mental slide when explaining:

| Before (Problem) | After (Hericule) |
|------------------|------------------|
| Cultural info scattered online | Single platform, 4 modules |
| No role-based content control | Admin CRUD, user/guest read-only |
| Repeated CRUD code per module | Factory pattern, fix once |
| Manual token on every API call | Axios interceptors |
| Plain-text password risk | bcrypt hashing |
| Slow unfiltered DB queries | MongoDB indexes + dynamic filters |

---

## Part 9 — What Makes You Sound Prepared

**Do:**
- Start with **problem**, then **solution**, then **tech**  
- Use numbers (4 modules, 75% reduction, 20 → 5 functions)  
- Separate **authentication** vs **authorization** clearly  
- Offer to show architecture diagram or code  

**Don’t:**
- Jump straight into “I used React and MongoDB” without stating the problem  
- Say “we” if you built it alone — say “I” unless it was a team project  
- Claim booking/payment features that don’t exist  
- Read code line-by-line unless they ask — narrate intent first  

---

## Part 10 — Quick Reference Card (Print or Pin)

```
HERICULE — Cultural & Heritage Tourism Platform

PROBLEM:  No unified, filterable platform for heritage hotels,
          cuisines, restaurants & monuments + admin curation.

SOLUTION: MERN app — browse (all) · CRUD (admin only)

STACK:    React | Express | MongoDB | JWT | Axios interceptors

PATTERN:  Factory (4 modules → 1 handlerFactory) ≈ 75% less duplication

SECURITY: bcrypt → JWT → verifyToken → restrictTo('admin')

UNIQUE:   Culture-first discovery, not generic booking clone

DOCS:     ARCHITECTURE.md | code_walkthrough.md | code_read_aloud.md
```

---

## Part 11 — Suggested Interview Timeline (15 min total)

| Time | Activity |
|------|----------|
| 0:00–1:00 | Problem statement + 30-sec pitch |
| 1:00–3:00 | Solution summary + architecture diagram |
| 3:00–8:00 | Code: Factory + RBAC + interceptors |
| 8:00–12:00 | Live demo or Q&A |
| 12:00–15:00 | Improvements, learnings, closing summary |

---

*You’ve got the problem, the pitch, the question map, and the walkthrough — use Part 2 for “describe the problem,” Part 4 for “introduce your project,” Part 7 for “what questions to expect,” and Part 5 for the full interview flow.*
