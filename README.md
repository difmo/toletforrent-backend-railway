# Toletforrent Backend (Railway-ready)

Deployable on Railway with Postgres, Prisma, Express, JWT auth, Zod validation,
file uploads (volume-ready), listings search, properties CRUD, leads/viewings, etc.

## Railway quick start
1) Push this project to GitHub.
2) New Project on Railway → Deploy from GitHub (this repo).
3) Add a PostgreSQL service.
4) In API → Variables: add Reference `DATABASE_URL` from Postgres,
   set `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGIN`, and `UPLOAD_DIR=/app/uploads` (if using Volume).
5) Start Command (or Dockerfile CMD) runs: `prisma migrate deploy && node dist/server.js`.
6) (Optional) Seed once: `railway run node dist/seeds/seed.js`.
# toletforrent-backend-railway
