# Hericule — Local setup

Short guide to run the project. For **features and architecture**, see [README.md](./README.md). For **which file to open for each topic**, see [EXPLORE.md](./EXPLORE.md).

## Prerequisites

- Node.js 18+
- MongoDB local **or** MongoDB Atlas URI

## Install

```bat
cd path\to\FirstProject
install.bat
```

Or:

```bat
npm install
cd client && npm install && cd ..
```

## Environment

Copy `.env.example` to `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hericule
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## Seed & run

```bat
npm run seed
npm run dev
```

Second terminal:

```bat
npm run client
```

- API: http://localhost:5000/api/health  
- App: http://localhost:5173  

```bat
npm run verify
```

Checks backend modules load without starting the server.
