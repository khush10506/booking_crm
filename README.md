<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Supabase-Postgres-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
  <img src="https://img.shields.io/badge/Razorpay-Payments-0C6CF2?style=for-the-badge&logo=razorpay&logoColor=white"/>
</p>

<h1 align="center">📅 BookFlow — Smart Appointment Booking & CRM Platform</h1>

<p align="center">
  A full-stack, production-ready SaaS platform for scheduling consultations across 9 service categories.<br/>
  Built with React + Vite + Tailwind CSS on the frontend and Express + Supabase + Socket.io on the backend.
</p>

---

## ✨ Features

### 🧑‍💻 User Experience
- **5-step Booking Wizard** — Service → Mode → Date/Time → Details → Review & Pay
- **9 Service Categories** — Medical (7 sub-specialties), Career, Technical, Fitness, Tutoring, Business, Design, Legal, Financial
- **3 Free Services** — Medical, Tutoring, Legal — no card required, confirmed instantly
- **Coupon System** — `BOOK20` (20% off), `SAVE30` (30% off), `FIRST50` (50% off first-timers)
- **Live Booking Summary** — sticky sidebar updates in real-time as user fills the form
- **My Appointments** — view, cancel, reschedule upcoming sessions
- **Payment History** — downloadable invoices, Razorpay receipts
- **Support Tickets** — raise issues, track status, screenshot upload
- **Notifications** — real-time alerts for bookings, payments, cancellations

### 🤖 AI Chat Assistant
- **100% local FAQ engine** — zero external API calls, zero latency, zero failures
- **31 FAQ entries** covering all services, pricing, refunds, coupons, Google Meet, rescheduling
- Keyword scoring with **stop-word filtering** and minimum score threshold
- Off-topic guard — politely rejects unrelated queries
- Rate-limited (30 messages / 10 min per user)
- Topic pills, 8 suggestion chips, `**bold**` markdown rendering

### 🔐 Auth & Roles
| Role | Access |
|------|--------|
| `user` | Dashboard, booking, payments, tickets, profile |
| `admin` | All user data, all appointments, all tickets, analytics |
| `support` | Ticket queue management |

- Custom JWT auth (bcrypt passwords stored in Supabase — **not** Supabase Auth)
- Role-aware routing — wrong role → redirected automatically
- Protected routes with `<ProtectedRoute>`

### 💳 Payments
- **Razorpay** — UPI, Credit/Debit Cards, Net Banking, Wallets
- Order creation → payment → signature verification — all server-side
- Free services skip payment entirely

### 📹 Online Sessions
- **Google Meet** — auto-generated link on every online booking
- **Google Calendar** — event created with Meet link in attendee's calendar

### 📡 Real-time
- **Socket.io** — push notifications to specific users on booking events
- User rooms via `socket.join('user:{id}')`

---

## 🖥️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS 3, Framer Motion, React Router v6 |
| UI Components | react-icons, react-toastify, recharts |
| Backend | Node.js 18+, Express 4, ESM modules |
| Database | Supabase (PostgreSQL) via `@supabase/supabase-js` |
| Auth | Custom JWT (`jsonwebtoken` + `bcryptjs`) |
| Payments | Razorpay |
| Email | Nodemailer (Gmail SMTP) |
| Real-time | Socket.io |
| Google APIs | Google Calendar API, Google OAuth 2.0 |
| File Uploads | Multer |

---

## 📁 Project Structure

```
bookflow/
├── client/                          # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AIChatWidget.jsx     # Floating FAQ chatbot
│   │   │   ├── Navbar.jsx           # Public marketing navbar
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # JWT auth state + axios interceptors
│   │   ├── hooks/
│   │   │   └── useRazorpay.js       # Dynamically loads Razorpay SDK
│   │   ├── layouts/
│   │   │   ├── DashboardLayout.jsx  # App shell (sidebar + header + outlet)
│   │   │   └── PublicLayout.jsx     # Marketing shell (navbar + footer)
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StaticPages.jsx      # Features / Pricing / About
│   │   │   ├── dashboards.jsx       # UserDashboard + SupportDashboard
│   │   │   ├── BookingWizard.jsx    # 5-step booking flow
│   │   │   ├── MyAppointments.jsx
│   │   │   ├── MyPayments.jsx
│   │   │   ├── MyProfile.jsx
│   │   │   ├── MyTickets.jsx
│   │   │   ├── MyNotifications.jsx
│   │   │   ├── AdminOverview.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── AdminAppointments.jsx
│   │   │   └── TicketsAdmin.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx   # Role-aware guard
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance with JWT interceptor
│   │   │   └── endpoints.js         # All API call functions
│   │   ├── App.jsx                  # Route tree (public / + protected /app/*)
│   │   ├── index.css                # Tailwind + custom design system
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js               # Dev proxy: /api → localhost:5000
│
├── server/                          # Express API
│   ├── controllers/
│   │   ├── authController.js        # register, login, me
│   │   ├── appointmentController.js # CRUD + slot availability
│   │   ├── paymentController.js     # Razorpay order + verify
│   │   ├── chatController.js        # Local FAQ matching engine
│   │   ├── ticketController.js      # Support tickets
│   │   ├── adminController.js       # Admin analytics + CRM
│   │   ├── notificationController.js
│   │   └── googleController.js      # OAuth + Calendar
│   ├── data/
│   │   └── faqData.js               # 31 FAQ entries for AI assistant
│   ├── middleware/
│   │   ├── auth.js                  # verifyToken + requireRole
│   │   └── error.js                 # notFound + errorHandler
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── ticketRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── notificationRoutes.js
│   │   └── googleRoutes.js
│   ├── services/
│   │   ├── googleService.js         # Calendar event + Meet link creation
│   │   ├── mailService.js           # Nodemailer transporter
│   │   └── emailTemplates.js        # HTML email templates
│   ├── supabase/
│   │   ├── client.js                # Supabase service-role client
│   │   └── schema.sql               # Full DB schema — run once in Supabase
│   ├── utils/
│   │   └── generateToken.js         # JWT sign helper
│   ├── uploads/                     # Ticket screenshot uploads (gitignored)
│   ├── server.js                    # Express app + Socket.io
│   └── .env.example                 # All required environment variables
│
├── .gitignore
└── README.md
```

---

## ⚙️ API Routes

### Auth — `/api/auth`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/register` | Public | Create account |
| POST | `/login` | Public | Get JWT token |
| GET | `/me` | 🔒 User | Get current user |
| PUT | `/profile` | 🔒 User | Update name/phone/avatar |
| PUT | `/password` | 🔒 User | Change password |

### Appointments — `/api/appointments`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/` | 🔒 User | Create appointment |
| GET | `/mine` | 🔒 User | My appointments |
| GET | `/booked-slots` | 🔒 User | Taken slots for a date |
| PUT | `/:id/cancel` | 🔒 User | Cancel booking |
| PUT | `/:id/reschedule` | 🔒 User | Reschedule booking |
| GET | `/` | 🔒 Admin | All appointments |

### Payments — `/api/payments`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/create-order/:appointmentId` | 🔒 User | Create Razorpay order |
| POST | `/verify` | 🔒 User | Verify payment signature |
| GET | `/mine` | 🔒 User | My payment history |

### AI Chat — `/api/chat`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/` | 🔒 User | Send message, get FAQ response |
| DELETE | `/clear` | 🔒 User | Clear session history |

### Tickets — `/api/tickets`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/` | 🔒 User | Raise support ticket |
| GET | `/mine` | 🔒 User | My tickets |
| GET | `/` | 🔒 Support/Admin | All tickets |
| PUT | `/:id/respond` | 🔒 Support/Admin | Add response |
| PUT | `/:id/status` | 🔒 Support/Admin | Update status |

### Admin — `/api/admin`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/stats` | 🔒 Admin | KPI overview |
| GET | `/users` | 🔒 Admin | All users |
| GET | `/appointments` | 🔒 Admin | All appointments |
| PUT | `/users/:id/role` | 🔒 Admin | Change user role |

### Notifications — `/api/notifications`
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/mine` | 🔒 User | My notifications |
| PUT | `/:id/read` | 🔒 User | Mark as read |
| PUT | `/read-all` | 🔒 User | Mark all read |

---

## 🚀 Setup on a New System — Step by Step

### Prerequisites
- **Node.js 18+** → [nodejs.org/en/download](https://nodejs.org/en/download)
- **Git** → [git-scm.com](https://git-scm.com)
- A free **Supabase** account → [supabase.com](https://supabase.com)
- A **Razorpay** test account → [razorpay.com](https://razorpay.com)
- A **Google Cloud** project (for Meet/Calendar) → [console.cloud.google.com](https://console.cloud.google.com)
- A **Gmail** account with App Password (for email)

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/khush10506/booking_crm.git
cd booking_crm
```

---

### Step 2 — Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) → **New Project** → fill in name & password
2. Once the project is ready, go to **SQL Editor → New Query**
3. Copy the **entire contents** of [`server/supabase/schema.sql`](server/supabase/schema.sql) and paste → **Run**
4. Go to **Project Settings → API** and copy these 3 values:

   | Key | Where to find it |
   |-----|----------------|
   | `SUPABASE_URL` | Project Settings → API → Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → Project API keys → `service_role` (secret) |
   | `SUPABASE_ANON_KEY` | Project Settings → API → Project API keys → `anon` (public) |

> ⚠️ **IMPORTANT:** `SUPABASE_SERVICE_ROLE_KEY` is a **server-only** secret. Never expose it in the frontend or commit it to Git.

---

### Step 3 — Get Razorpay Keys

1. Sign up at [razorpay.com](https://razorpay.com)
2. Dashboard → **Settings → API Keys → Generate Test Key**
3. Copy your **Key ID** and **Key Secret**

   | Key | Value |
   |-----|-------|
   | `RAZORPAY_KEY_ID` | Starts with `rzp_test_...` |
   | `RAZORPAY_KEY_SECRET` | The secret shown once at generation |

---

### Step 4 — Set Up Google OAuth & Calendar API

1. Go to [console.cloud.google.com](https://console.cloud.google.com) → **New Project**
2. Enable these APIs:
   - **Google Calendar API**
   - **Google OAuth 2.0**
3. Go to **Credentials → Create Credentials → OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Authorized redirect URIs: `http://localhost:5000/api/google/callback`
4. Copy the values:

   | Key | Value |
   |-----|-------|
   | `GOOGLE_CLIENT_ID` | Ends in `.apps.googleusercontent.com` |
   | `GOOGLE_CLIENT_SECRET` | The secret shown |
   | `GOOGLE_REDIRECT_URI` | `http://localhost:5000/api/google/callback` |

---

### Step 5 — Set Up Gmail SMTP (Email Notifications)

1. Go to [myaccount.google.com](https://myaccount.google.com) → **Security → 2-Step Verification** (must be enabled)
2. Search **"App passwords"** → Create one for **Mail**
3. Copy the 16-character password

   | Key | Value |
   |-----|-------|
   | `SMTP_HOST` | `smtp.gmail.com` |
   | `SMTP_PORT` | `587` |
   | `SMTP_USER` | `youremail@gmail.com` |
   | `SMTP_PASS` | 16-character app password |
   | `SMTP_FROM` | `"BookFlow <youremail@gmail.com>"` |

---

### Step 6 — Configure Backend Environment

```bash
cd server
cp .env.example .env
```

Now open `server/.env` and fill in **all** the values:

```env
# ── Server ─────────────────────────────────────────────────────────
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# ── Supabase ────────────────────────────────────────────────────────
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ── JWT ─────────────────────────────────────────────────────────────
JWT_SECRET=your_super_long_random_secret_string_minimum_32_chars
JWT_EXPIRES_IN=7d

# ── Razorpay ────────────────────────────────────────────────────────
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# ── Google ──────────────────────────────────────────────────────────
GOOGLE_CLIENT_ID=xxxxxxxxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxx
GOOGLE_REDIRECT_URI=http://localhost:5000/api/google/callback

# ── SMTP ────────────────────────────────────────────────────────────
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youremail@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
SMTP_FROM="BookFlow <youremail@gmail.com>"
```

> 💡 **JWT_SECRET** — generate a strong one with:
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

---

### Step 7 — Install & Run Backend

```bash
# From the server/ directory
npm install
npm run dev
```

You should see:
```
API listening on http://localhost:5000
```

Test it:
```bash
curl http://localhost:5000/api/health
# → {"ok":true,"ts":1234567890}
```

---

### Step 8 — Install & Run Frontend

Open a **new terminal tab**:

```bash
# From the client/ directory
cd client
npm install
npm run dev
```

You should see:
```
  VITE ready in Xms
  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser.

---

### Step 9 — Create Your First Account

1. Go to **http://localhost:5173/signup**
2. Fill in name, email, password → **Get Started**
3. You'll land on the **User Dashboard** at `/app/overview`

---

### Step 10 — Set Up Admin Account

To make yourself an admin, run this SQL in **Supabase → SQL Editor**:

```sql
-- Replace with your actual email
UPDATE users SET role = 'admin' WHERE email = 'youremail@example.com';
```

Log out and log back in — you'll be routed to the **Admin Dashboard**.

To create a support agent:
```sql
UPDATE users SET role = 'support' WHERE email = 'support@example.com';
```

---

## 🔑 All Credentials You Need — Summary Table

| Credential | Where to Get It | Used In |
|-----------|----------------|---------|
| `SUPABASE_URL` | Supabase → Project Settings → API | `server/.env` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → service_role | `server/.env` ⚠️ Keep secret |
| `SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon | `server/.env` |
| `JWT_SECRET` | Generate yourself (see above) | `server/.env` |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard → Settings → API Keys | `server/.env` |
| `RAZORPAY_KEY_SECRET` | Razorpay Dashboard → Settings → API Keys | `server/.env` ⚠️ Keep secret |
| `GOOGLE_CLIENT_ID` | Google Cloud Console → Credentials | `server/.env` |
| `GOOGLE_CLIENT_SECRET` | Google Cloud Console → Credentials | `server/.env` ⚠️ Keep secret |
| `SMTP_USER` | Your Gmail address | `server/.env` |
| `SMTP_PASS` | Google Account → App Passwords | `server/.env` ⚠️ Keep secret |

> 🔒 **None of these values should ever be committed to Git.**
> The `.gitignore` already excludes `server/.env` and `client/.env`.

---

## 🧪 Test Coupon Codes

Use these codes at checkout (Step 5 of the booking wizard):

| Code | Discount | Condition |
|------|----------|-----------|
| `BOOK20` | 20% off | Any paid service |
| `SAVE30` | 30% off | Limited time |
| `FIRST50` | 50% off | First-time users |

---

## 💳 Razorpay Test Cards

Use these in **test mode** — no real money is charged:

| Type | Number | CVV | Expiry |
|------|--------|-----|--------|
| Visa (success) | `4111 1111 1111 1111` | Any 3 digits | Any future date |
| Mastercard | `5267 3181 8797 5449` | Any 3 digits | Any future date |
| Declined | `4000 0000 0000 0002` | Any | Any future date |

**Test UPI ID:** `success@razorpay`

---

## 📦 Build for Production

### Backend
```bash
cd server
NODE_ENV=production node server.js
```

### Frontend
```bash
cd client
npm run build
# Output goes to client/dist/
```

To serve the built frontend from Express (optional):
```js
// Add to server/server.js before error middleware
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, '../client/dist/index.html'))
);
```

---

## 🐛 Common Issues & Fixes

| Problem | Fix |
|---------|-----|
| `EADDRINUSE :::5000` | `kill $(lsof -ti:5000)` then restart |
| Supabase returns 500 | Project may be paused (free tier sleeps after 1 week) — go to Supabase dashboard and click **Restore** |
| `Invalid category` on booking | Run the updated `schema.sql` — old constraint doesn't include new categories |
| Razorpay popup doesn't open | Check `RAZORPAY_KEY_ID` is the **test** key (`rzp_test_...`) |
| Google Meet link empty | Complete Google OAuth flow at `/api/google/auth` for the user |
| Emails not sending | Enable 2FA on Gmail, use an **App Password** (not your Gmail password) |
| `JWT_SECRET` errors | Make sure it's set in `.env` — minimum 32 characters recommended |
| Frontend shows blank page | Run `npm run build` in client, or use `npm run dev` for development |

---

## 📸 Application Screenshots

### 🏠 Landing Page
Public marketing site with hero, features, pricing, and testimonials.

### 📊 User Dashboard
Overview with KPI cards, upcoming appointments, service cards, quick actions sidebar, mini calendar, and AI chat widget.

### 📅 Booking Wizard
5-step flow with live booking summary panel, service selection with medical sub-specialties, time slot picker, and Razorpay checkout.

### 🤖 AI Assistant
Floating chatbot (bottom-right) answering 31 FAQ categories — fully offline, zero API calls.

### 🔐 Admin Dashboard
Full CRM with user management, all appointments, revenue stats, and support ticket queue.

---

## 🗺️ Route Map

```
/                    → Landing page (public)
/features            → Features page
/pricing             → Pricing page
/about               → About page
/login               → Login
/signup              → Register

/app/overview        → User dashboard        🔒 user
/app/book            → Booking wizard        🔒 user
/app/appointments    → My appointments       🔒 user
/app/payments        → Payment history       🔒 user
/app/tickets         → Support tickets       🔒 user
/app/notifications   → Notifications         🔒 user
/app/profile         → My profile            🔒 user

/app/admin           → Admin overview        🔒 admin
/app/admin/users     → User management       🔒 admin
/app/admin/appointments → All appointments   🔒 admin
/app/admin/tickets   → All tickets           🔒 admin

/app/support         → Support ticket queue  🔒 support
```

---

## 🧱 Database Schema

```
users               id, name, email, password(bcrypt), role, phone, profile_image,
                    google_id, google_refresh_token, created_at

appointments        id, user_id → users, name, email, phone, category, mode,
                    date, time, notes, meet_link, calendar_event_id,
                    fee, status, payment_status, created_at

payments            id, appointment_id → appointments, user_id → users,
                    razorpay_order_id, razorpay_payment_id, razorpay_signature,
                    amount, currency, payment_status, created_at

tickets             id, user_id → users, subject, issue, priority, status,
                    assigned_to → users, screenshot, responses(jsonb), created_at

notifications       id, user_id → users, title, message, type, read, created_at
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is for educational and portfolio purposes.

---

<p align="center">
  Made with ❤️ using React, Express, Supabase, Razorpay & Google APIs
</p>
