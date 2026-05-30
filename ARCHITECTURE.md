# Hericule — System Architecture

This document explains **how Hericule is structured** and **how data flows** through the stack. Use it during interviews to walk through the big picture before opening individual files.

**Related guides:**
- [README.md](./README.md) — features and setup
- [code_walkthrough.md](./code_walkthrough.md) — which file to open per topic
- [code_read_aloud.md](./code_read_aloud.md) — what to say while screen-sharing

---

## 1. High-level system (MERN)

Hericule is a **monolithic MERN** app: one React SPA talks to one Express API, which reads/writes one MongoDB database.

```mermaid
flowchart TB
    subgraph Client["Frontend — React SPA (Vercel)"]
        UI[Pages & Components]
        CTX[AuthContext]
        AX[Axios + Interceptors]
        UI --> CTX
        UI --> AX
    end

    subgraph Server["Backend — Express API (Render)"]
        RT[Routes]
        MW[Middleware Pipeline]
        CTRL[Controllers]
        FAC[Factory — handlerFactory]
        RT --> MW --> CTRL --> FAC
    end

    subgraph Data["Database — MongoDB Atlas"]
        DB[(Collections)]
    end

    AX -->|"REST /api/* + JWT header"| RT
    FAC -->|"Mongoose"| DB
```

| Layer | Role | Key files |
|-------|------|-----------|
| **View** | What the user sees | `client/src/pages/*`, `components/*` |
| **Controller** | Business logic & HTTP responses | `controllers/*`, `factory/handlerFactory.js` |
| **Model** | Data shape & DB access | `models/*` |
| **Routes** | URL → handler mapping | `routes/*` |

---

## 2. MVC inside the backend

Express follows **Model → Controller → Route** separation. The React app is the **View** (JSON consumer).

```mermaid
flowchart LR
    subgraph View["View (React)"]
        V1[ListingPage]
        V2[Admin.jsx]
        V3[Login.jsx]
    end

    subgraph Routes["Routes"]
        R1["/api/hotels"]
        R2["/api/auth"]
    end

    subgraph Controllers["Controllers"]
        C1[hotelController]
        C2[authController]
        C3[handlerFactory]
    end

    subgraph Models["Models"]
        M1[Hotel]
        M2[User]
    end

    V1 -->|"GET /hotels"| R1
    V2 -->|"DELETE /hotels/:id"| R1
    V3 -->|"POST /auth/login"| R2

    R1 --> C1 --> C3
    R2 --> C2
    C3 --> M1
    C2 --> M2
    M1 --> DB[(MongoDB)]
    M2 --> DB
```

**Why MVC matters:** If MongoDB is replaced later, mostly **models** change. React routes and Express route paths stay the same.

---

## 3. Four resource modules + Factory pattern

Four modules share **one CRUD implementation**. Each module only passes its Mongoose model.

```mermaid
flowchart TB
    HF[handlerFactory.js]

    HF --> G[getAll]
    HF --> O[getOne]
    HF --> C[createOne]
    HF --> U[updateOne]
    HF --> D[deleteOne]

    G --> H[Hotel Controller]
    G --> RE[Restaurant Controller]
    G --> CU[Cuisine Controller]
    G --> MO[Monument Controller]

    H --> HM[(Hotel)]
    RE --> RM[(Restaurant)]
    CU --> CM[(Cuisine)]
    MO --> MM[(Monument)]
```

| Without factory | With factory |
|-----------------|--------------|
| 4 × 5 = **20** CRUD functions | **5** shared + 4 thin wiring files |
| Fix delete bug in 4 places | Fix once in `handlerFactory.js` |
| New module = copy 5 handlers | New module = `factory.deleteOne(NewModel)` |

**Factory vs Singleton:**

```mermaid
flowchart LR
    subgraph Factory["Factory (handlerFactory.js)"]
        F1["deleteOne(Hotel)"]
        F2["deleteOne(Monument)"]
    end

    subgraph Singleton["Singleton (config/db.js)"]
        S1["One mongoose.connect()"]
    end

    Factory -->|"New handler per model"| H1[Handler A]
    Factory -->|"New handler per model"| H2[Handler B]
    Singleton -->|"Shared connection"| DB[(MongoDB)]
```

---

## 4. Security architecture — Authentication & Authorization

Security is **two layers**: first prove identity (auth), then check permissions (authz).

```mermaid
sequenceDiagram
    participant U as User Browser
    participant A as Axios Interceptor
    participant E as Express
    participant VT as verifyToken
    participant RT as restrictTo
    participant C as Controller

    Note over U,C: Registration / Login
    U->>E: POST /auth/login { email, password }
    E->>E: bcrypt.compare(password, hash)
    E->>U: JWT { userId, role }

    Note over U,C: Protected request (e.g. DELETE hotel)
    U->>A: api.delete('/hotels/:id')
    A->>A: Add Authorization: Bearer JWT
    A->>E: DELETE /api/hotels/:id
    E->>VT: Verify signature + expiry
    VT->>VT: Load user → req.user
    VT->>RT: Check req.user.role
    alt role === admin
        RT->>C: deleteOne(Hotel)
        C->>U: 204 Success
    else role !== admin
        RT->>U: 403 Forbidden
    end
```

| Step | Question | Mechanism | File |
|------|----------|-----------|------|
| 1 | Who are you? | bcrypt + JWT | `models/User.js`, `authController.js` |
| 2 | Is token valid? | JWT verify | `middleware/verifyToken.js` |
| 3 | What can you access? | RBAC | `middleware/restrictTo.js` |
| 4 | Attach token automatically | Axios interceptor | `client/src/services/api.js` |

**Role permissions:**

| Role | GET listings | POST / PATCH | DELETE |
|------|-------------|--------------|--------|
| Guest | Yes | No | No |
| user | Yes | No | No |
| admin | Yes | Yes | Yes |

---

## 5. Axios interceptor flow (frontend)

Token handling lives in **one place** — not repeated in every page.

```mermaid
flowchart LR
    subgraph Request["Request interceptor"]
        LS1[(localStorage token)]
        LS1 --> H["Authorization: Bearer …"]
    end

    subgraph API["Express API"]
        EP[Protected route]
    end

    subgraph Response["Response interceptor"]
        E401{Status 401?}
        E401 -->|Yes| CLR[Clear localStorage]
        CLR --> RED[Redirect /login]
        E401 -->|No| OK[Return data]
    end

    H --> EP
    EP --> E401
```

---

## 6. Request pipeline (Express middleware order)

Order in `server.js` matters — errors must reach the handler at the end.

```mermaid
flowchart TD
    REQ[Incoming HTTP Request]

    REQ --> CORS[cors]
    CORS --> JSON[express.json]
    JSON --> LOG[morgan]
    LOG --> ROUTES["/api routes"]

    ROUTES --> VAL[validators]
    VAL --> AUTH[verifyToken — if protected]
    AUTH --> RBAC[restrictTo — if admin]
    RBAC --> CTRL[Controller / Factory]
    CTRL --> RES[JSON Response]

    ROUTES -->|no match| NF[notFound 404]
    CTRL -->|error| EH[errorHandler]
    NF --> EH
    AUTH -->|invalid JWT| EH
    RBAC -->|403| EH
```

---

## 7. Dynamic filtering & pagination

One `getAll` handler serves all modules. Query params become a MongoDB filter.

```mermaid
flowchart LR
    Q["GET /hotels?city=Delhi&rating=4&page=2&limit=10"]
    Q --> BF[buildFilter]
    BF --> F["{ city: 'Delhi', rating: 4 }"]
    F --> IDX[Indexed MongoDB query]
    IDX --> PG["skip = (page-1)*limit"]
    PG --> RES["{ data, totalPages, currentPage }"]
```

**Indexes** on `city`, `state`, `category`, `rating` avoid full collection scans.

---

## 8. Frontend component architecture

```mermaid
flowchart TB
    main[main.jsx]
    App[App.jsx]
    Auth[AuthProvider]

    main --> App --> Auth

    Auth --> Layout
    Layout --> Nav[Navbar]
    Layout --> Pages

    subgraph Pages["Pages"]
        Home[Home]
        LP[ListingPage × 4 modules]
        Login[Login / Register]
        Admin[Admin — ProtectedRoute]
    end

    Pages --> RES[resources.js]
    RES --> API[api.js interceptors]
    API --> Backend[Express API]
```

| Page | Reuses | API |
|------|--------|-----|
| Hotels, Restaurants, Cuisines, Monuments | `ListingPage.jsx` | `resources.*.getAll` |
| Admin | Own CRUD table | `resources.*.create/update/delete` |
| Login / Register | `AuthContext` | `POST /auth/*` |

---

## 9. Deployment architecture

```mermaid
flowchart TB
    DEV[Developer]
    GH[GitHub Repository]

    DEV -->|git push| GH

    GH --> Vercel[Vercel — React build]
    GH --> Render[Render — Node Web Service]
    GH --> Atlas[MongoDB Atlas]

    Vercel -->|VITE_API_URL| Render
    Render -->|MONGO_URI| Atlas

    subgraph Env["Environment variables — not in Git"]
        E1[JWT_SECRET]
        E2[MONGO_URI]
        E3[CLIENT_URL]
    end

    Render --- Env
    Vercel --- Env
```

| Component | Host | Start command |
|-----------|------|---------------|
| React SPA | Vercel | `vite build` (static) |
| Express API | Render | `npm start` → `server.js` |
| MongoDB | Atlas | Managed cluster |

---

## 10. Folder → responsibility map

```
FirstProject/
│
├── client/                      VIEW (React SPA)
│   └── src/
│       ├── services/api.js      ← Axios interceptors (JWT)
│       ├── context/AuthContext  ← Login state
│       ├── components/          ← ListingPage, ProtectedRoute
│       └── pages/               ← Hotels, Admin, Login…
│
├── routes/                      ROUTES (URL mapping)
│   ├── index.js                 ← Mounts /auth, /hotels, …
│   └── hotelRoutes.js           ← RBAC on write ops
│
├── controllers/                 CONTROLLERS (thin wiring)
│   ├── authController.js        ← Register / login / JWT
│   └── hotelController.js       ← factory.getAll(Hotel)
│
├── factory/
│   └── handlerFactory.js        ← ★ Shared CRUD (Factory pattern)
│
├── models/                      MODELS (Mongoose schemas + indexes)
│
├── middleware/
│   ├── verifyToken.js           ← Authentication
│   ├── restrictTo.js            ← Authorization (RBAC)
│   └── errorHandler.js          ← Centralized errors
│
├── config/db.js                 ← DB Singleton connection
└── server.js                    ← Express entry point
```

---

## 11. Interview talking points (30-second each)

**What is Hericule?**  
Cultural heritage platform — hotels, restaurants, cuisines, monuments for travelers who want immersion, not generic tourism.

**Why Factory pattern?**  
Four identical CRUD modules → one generic factory → ~75% less duplicated controller code; fix bugs once.

**How is security layered?**  
bcrypt at rest → JWT in transit → verifyToken (who) → restrictTo (what) → backend always enforces on DELETE.

**Why Axios interceptors?**  
Attach JWT and handle 401 globally — no manual headers in every component.

**Why MongoDB?**  
Flexible schema for varied listing shapes; indexes on city/state/category for fast filtered queries.

---

## 12. Suggested demo order

1. Open this file — explain diagram §1 (MERN)
2. `factory/handlerFactory.js` — diagram §3
3. `routes/hotelRoutes.js` + `middleware/restrictTo.js` — diagram §4
4. `client/src/services/api.js` — diagram §5
5. Live demo: guest browse → user login → admin delete

See [code_walkthrough.md](./code_walkthrough.md) for the full file-by-file path.
