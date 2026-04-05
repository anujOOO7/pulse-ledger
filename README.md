# Pulse Ledger

A mobile-first personal finance tracker built with React, TypeScript, Tailwind CSS, Zustand, React Query, and Express. It is designed to feel portfolio-ready: fast, clean, analytics-heavy, and structured like a real product instead of a demo toy.

## Features

- Dashboard with total balance, monthly spending, savings rate, and category summaries
- Add income and expenses with client-side validation and no-reload UX
- Searchable and filterable transaction ledger by month and category
- Analytics view powered by Recharts for monthly trends and category mix
- Dark mode with persisted preference
- Smart insight banner that highlights month-over-month spending changes
- Loading skeletons, empty states, and retry-friendly error states
- Optional PostgreSQL support for production, with JSON persistence fallback for local development
- Jest + Supertest API tests for the backend

## Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, Recharts
- Backend: Node.js, Express, TypeScript, Zod
- Database: PostgreSQL-ready with a file-backed repository for local setup
- Deployment targets: Vercel (frontend), Render (backend), Neon/Supabase (PostgreSQL)

## Project Structure

```text
apps/
  backend/
    src/
      config/
      controllers/
      data/
      middleware/
      models/
      repositories/
      routes/
      services/
      utils/
    tests/
    sql/
  frontend/
    src/
      components/
      hooks/
      pages/
      services/
      store/
      types/
      utils/
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create env files:

```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

3. Run the backend:

```bash
npm run dev:backend
```

4. Run the frontend in a second terminal:

```bash
npm run dev:frontend
```

## Environment Variables

### Backend

- `PORT=4000`
- `NODE_ENV=development`
- `FRONTEND_URL=http://localhost:5173`
- `DATABASE_URL=` optional PostgreSQL connection string

### Frontend

- `VITE_API_URL=http://localhost:4000`

## API Endpoints

- `POST /transactions`
- `GET /transactions`
- `GET /transactions/summary`
- `DELETE /transactions/:id`

## PostgreSQL Setup

If you want production persistence:

1. Create a Neon or Supabase Postgres database.
2. Run the SQL in [`apps/backend/sql/init.sql`](/Users/anuj652cr07/Desktop/MERN%20projects/Finance%20platform/apps/backend/sql/init.sql).
3. Set `DATABASE_URL` in Render.

If `DATABASE_URL` is not set, the backend falls back to a seeded JSON data store for a frictionless local demo.

## Deployment

### Frontend on Vercel

- Import the repo into Vercel.
- Set the project root to `apps/frontend`.
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://your-render-api.onrender.com`
- SPA rewrites are already configured in [`apps/frontend/vercel.json`](/Users/anuj652cr07/Desktop/MERN%20projects/Finance%20platform/apps/frontend/vercel.json).

### Backend on Render

- Create a new Web Service from this repo.
- Set the root directory to `apps/backend`.
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Add `DATABASE_URL` and `FRONTEND_URL`
- A starter Render config is included in [`render.yaml`](/Users/anuj652cr07/Desktop/MERN%20projects/Finance%20platform/render.yaml).

## Portfolio Links

- Live URL: add your Vercel deployment URL here
- GitHub repo: add your repository URL here

## Resume Entry

Built a production-grade personal finance tracker with React and TypeScript, featuring real-time analytics, optimized rendering, and responsive UI. Implemented efficient state management, API caching, and performance optimizations to enhance user experience.
