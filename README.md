# Jai Satya Lighting — Premium Industry Dashboard

A production-quality full-stack SaaS business dashboard built with React, Node.js, Express, and **SQLite (Prisma)** — no MongoDB required for local development. Designed with a premium dark UI inspired by Linear, Stripe, and Vercel.

![Tech Stack](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)
![Node](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square)
![SQLite](https://img.shields.io/badge/SQLite-Prisma-003B57?style=flat-square)

## Features

- **Authentication** — JWT login with remember me, password show/hide, glassmorphism UI
- **Dashboard** — Analytics cards, revenue & orders charts, live products table
- **API Integration** — DummyJSON products/users + custom backend APIs
- **Contact Form** — Validated inquiry form saved to SQLite (Prisma)
- **Responsive** — Mobile drawer sidebar, tablet & desktop layouts
- **Animations** — Framer Motion page transitions, hover effects, skeleton loaders

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Recharts, React Hook Form, Zod |
| Backend | Node.js, Express, SQLite, Prisma, JWT, bcryptjs |
| Deploy | Vercel (frontend), Render (backend) |

## Project Structure

```
Business-Dashboard/
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── routes/
│       ├── hooks/
│       ├── services/
│       ├── context/
│       └── utils/
└── server/                 # Express backend
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── prisma/
    ├── config/
    └── utils/
```

## Setup

### Prerequisites

- Node.js 18+

### 1. Clone & install

```bash
# Backend
cd server
npm install
cp .env.example .env
# Edit .env — set JWT_SECRET (DATABASE_URL is optional; SQLite file is created automatically)

# Frontend
cd ../client
npm install
cp .env.example .env
```

### 2. Configure environment

**server/.env**
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key   # optional in dev — a safe default is used if empty
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

SQLite lives at **`server/prisma/dev.db`** (created by `npm run db:push`).

**client/.env**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Create database & seed

```bash
cd server
npm install
npm run db:push    # creates SQLite file + tables (Prisma)
npm run seed       # demo users
```

Demo credentials:
- `admin@dashboard.com` / `Admin@123`
- `demo@dashboard.com` / `Demo@123`

### 4. Run development servers

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | User login |
| POST | `/api/contact` | No | Submit inquiry |
| GET | `/api/stats` | Yes | Dashboard statistics |
| GET | `/api/users` | Yes | List users |
| GET | `/api/health` | No | Health check |

## Deployment

### Frontend — Vercel

1. Push repo to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set root directory to `client`
4. Add environment variable: `VITE_API_URL=https://your-api.onrender.com/api`
5. Deploy

### Backend — Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Connect your GitHub repo, set root directory to `server`
3. Build command: `npm install && npx prisma db push`
4. Start command: `npm start`
5. Set `JWT_SECRET`, `CLIENT_URL`, and optionally `DATABASE_URL` (SQLite on Render is ephemeral — for production use [Prisma + PostgreSQL](https://www.prisma.io/docs/orm/overview/databases/postgresql))
6. Deploy

Update `CLIENT_URL` on Render to your Vercel URL.

## Scripts

| Command | Location | Description |
|---------|----------|-------------|
| `npm run dev` | client | Start Vite dev server |
| `npm run build` | client | Production build |
| `npm run dev` | server | Start API with watch |
| `npm start` | server | Start production API |
| `npm run db:push` | server | Apply Prisma schema to SQLite |
| `npm run seed` | server | Seed demo users |

## License

MIT
