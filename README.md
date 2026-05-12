# Smart Appointment Booking & CRM Platform

Final-year project — Google Meet, Google Calendar, Razorpay, role-based CRM. Backend uses **Supabase (Postgres)** as the database via `@supabase/supabase-js`. Auth is our own JWT layer (passwords hashed with bcrypt and stored in the `users` table), so we use Supabase purely as a database — not Supabase Auth.

## Phase 1 (this scaffold)

- Backend: Express + Supabase JS client, JWT auth, role middleware, controllers for auth/booking/payment/ticket/admin, Socket.io setup, Razorpay & Google Calendar service modules ready to wire.
- Frontend: Vite + React + Tailwind + Framer Motion + React Router, glassmorphism UI, public site (Home/Services/About/Contact), auth (Login/Register), role-aware Dashboard layout (User/Admin/Support).

Phases 2+: full booking flow, Razorpay checkout, Google OAuth/Meet, CRM tables, charts, ticket UI, email templates.

## Folder structure

```
.
├── server/
│   ├── supabase/         client.js (service-role client) + schema.sql
│   ├── controllers/      auth, appointment, payment, ticket, admin
│   ├── middleware/       auth (JWT + role), error handlers
│   ├── routes/           /api/* routers
│   ├── services/         googleService.js, mailService.js
│   ├── utils/            generateToken.js
│   ├── server.js
│   └── .env.example
└── client/
    ├── src/
    │   ├── components/   Navbar, Footer
    │   ├── context/      AuthContext
    │   ├── layouts/      PublicLayout, DashboardLayout
    │   ├── pages/        Home, Login, Register, StaticPages, dashboards
    │   ├── routes/       ProtectedRoute
    │   ├── services/     api (axios)
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    └── vite.config.js
```

## Local setup

### 1. Prerequisites
- Node.js 18+
- A free Supabase project → https://supabase.com (Org → New project)

### 2. Set up the database

1. In your Supabase project: **SQL Editor → New query** → paste the contents of [`server/supabase/schema.sql`](server/supabase/schema.sql) → Run.
2. Go to **Project Settings → API** and copy:
   - `Project URL` → `SUPABASE_URL`
   - `service_role` key (under "Project API keys") → `SUPABASE_SERVICE_ROLE_KEY` (server-only, never ship to frontend)
   - `anon` key → `SUPABASE_ANON_KEY` (safe for frontend)

### 3. Backend

```bash
cd server
cp .env.example .env       # then edit values
npm install
npm run dev                # http://localhost:5000
```

Required envs for Phase 1 auth/dashboard to work: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET`.
The rest (Razorpay, Google, SMTP) can stay as placeholders until you wire those modules.

### 4. Frontend

```bash
cd client
npm install
npm run dev                # http://localhost:5173
```

Vite dev server proxies `/api` → `http://localhost:5000`, so no CORS config needed in dev.

## Test the auth flow

1. Open http://localhost:5173/register and create an account → you'll land in the user dashboard.
2. Log out, log back in.
3. To test admin/support roles, update the role in the Supabase SQL editor:
   ```sql
   update users set role = 'admin' where email = 'you@example.com';
   ```
   Then log in again — you'll be routed to `/admin`.

## Credentials you'll need to obtain (for Phase 2+)

| Service | Where | What |
|--------|-------|------|
| Supabase | https://supabase.com | Project URL + service_role + anon keys |
| Razorpay | https://dashboard.razorpay.com (test mode) | Key ID + Secret |
| Google Cloud | https://console.cloud.google.com | OAuth client (web), enable Calendar API, redirect URI `http://localhost:5000/api/google/callback` |
| Gmail SMTP | https://myaccount.google.com/apppasswords | App password for Nodemailer |

## Next phase modules

1. Booking wizard UI + slot availability
2. Razorpay checkout integration on frontend + verification flow
3. Google OAuth connect flow + Meet/Calendar event creation
4. Admin CRM tables, charts (Recharts), exports
5. Ticket UI (raise/track/resolve) with screenshot upload
6. Email templates + real-time Socket.io notifications

Ping me to start the next phase.
