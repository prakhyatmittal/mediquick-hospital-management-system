# MediQuick — Patient Portal

A full-stack patient portal: patients book appointments and view real prescriptions, doctors log in separately to see their schedule and write those prescriptions. Built with React on the frontend and a real Express + SQLite backend with JWT auth and bcrypt-hashed passwords.

```
hospital-management/    React + Vite + Tailwind frontend (patient + doctor UI)
backend/                Express API + SQLite database (accounts, appointments, prescriptions)
```

## Why this exists / what changed from the original demo

This started as a front-end-only mock where everything lived in `localStorage`. It's since been rebuilt so each of the following is actually true, not just described:

| | Before | Now |
|---|---|---|
| Backend | None — all logic ran in the browser | Real Express API in `/backend` |
| Database | `localStorage` | SQLite file (`backend/data/mediquick.db`) via `sql.js` |
| Auth | Client-side SHA-256, no server to verify against | Server-side `bcrypt` hashing + JWT tokens issued by the API |
| Prescriptions | Auto-generated placeholder text on the client | Written by a real doctor account through a doctor portal, tied to a real completed appointment |
| Cross-device data | Impossible — data was per-browser | Possible once the backend is deployed with a public URL (see **Deployment**) |

## Features

**Patient side**
- Register / log in / log out, demo forgot-password flow
- Dashboard with stats, next appointment, quick actions
- Doctor directory — search and filter by specialization
- Book an appointment, validated against the doctor's actual weekly availability
- Manage appointments — Upcoming / Past / Cancelled tabs, cancel with confirmation
- View prescriptions — only ones an actual doctor has written for you
- Edit profile, change password

**Doctor side**
- Separate doctor login (`/doctor/login`)
- Dashboard of their own appointments — Upcoming / Completed / Cancelled
- Write a real prescription (diagnosis, symptoms, one or more medicines, notes) for a completed appointment
- View a prescription they already wrote

## Tech stack

**Frontend** — React 18, Vite, React Router, Tailwind CSS v4, Lucide icons
**Backend** — Node.js, Express, `sql.js` (SQLite compiled to WebAssembly — no native compilation or build tools required, works the same on Windows/macOS/Linux), `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install everything

From the repo root:

```bash
npm install
npm run install:all
```

### Run both servers together

```bash
npm run dev
```

This starts the API on `http://localhost:5000` and the frontend on `http://localhost:3000` at the same time. Or run them separately:

```bash
npm run dev:backend    # API only, port 5000
npm run dev:frontend   # frontend only, port 3000
```

### Environment variables

`backend/.env` (copy from `backend/.env.example`):
```
PORT=5000
JWT_SECRET=replace-this-with-a-long-random-string-in-production
```

`hospital-management/.env` (copy from `hospital-management/.env.example`):
```
VITE_API_URL=http://localhost:5000/api
```

### Troubleshooting install

**`vite`/`nodemon` "is not recognized" after `npm run install:all`** — this means one of the two `npm install` steps didn't finish (they're chained with `&&`, so if the backend install fails, the frontend one never runs). Run them one at a time to see which failed:
```bash
npm install --prefix backend
npm install --prefix hospital-management
```

**A native build error (`node-gyp`, "Could not find any Visual Studio installation")** — this shouldn't happen with the current setup: the backend uses `sql.js` (SQLite compiled to WebAssembly), which needs no native compilation on any OS. If you still see a `node-gyp` error mentioning `better-sqlite3`, you likely have a stale `backend/node_modules` from an older version of this project — delete it and reinstall:
```bash
rm -rf backend/node_modules backend/package-lock.json
npm install --prefix backend
```

### Demo accounts

Register your own patient account from the UI. Doctor accounts are seeded automatically the first time the backend starts:

| Doctor | Email | Password |
|---|---|---|
| Dr. Anya Okafor | anya.okafor@mediquick.example | doctor123 |
| Dr. Marcus Chen | marcus.chen@mediquick.example | doctor123 |
| Dr. Priya Nair | priya.nair@mediquick.example | doctor123 |
| Dr. Daniel Wren | daniel.wren@mediquick.example | doctor123 |
| Dr. Sofia Marquez | sofia.marquez@mediquick.example | doctor123 |
| Dr. Rohan Iyer | rohan.iyer@mediquick.example | doctor123 |

Log in at `/doctor/login`. This password is intentionally public for the demo — a real deployment should force each doctor to set their own on first login.

### Trying the full flow locally

1. Register a patient account and book an appointment for **today or a future date** — the backend rejects past dates at booking time.
2. To see the prescription flow without waiting for a real date to pass, either book for today and wait, or (for testing only) edit the `date` of a row in `backend/data/mediquick.db` to the past using a SQLite browser.
3. Log in as the doctor for that appointment at `/doctor/login`.
4. Open their dashboard → **Completed** tab → **Write prescription**.
5. Log back in as the patient and check `/prescriptions` — it's there.

## Project structure

```
backend/
├── server.js               # Express app entry point
├── src/db.js                # SQLite schema + doctor seed data
├── src/middleware/auth.js   # JWT verification, role guard
└── src/routes/
    ├── auth.js               # patient register/login, doctor login, /me
    ├── doctors.js            # public doctor directory
    ├── appointments.js       # book/list/cancel (patient), list (doctor)
    ├── prescriptions.js      # write (doctor), read (patient/doctor)
    └── patients.js           # profile update, change password

hospital-management/
├── src/lib/api.js            # fetch wrapper, attaches JWT, talks to the backend
├── src/context/
│   ├── AuthContext.jsx        # patient + doctor auth state
│   └── ToastContext.jsx       # notifications
├── src/components/            # navbar, footer, route guards, shared UI
├── src/pages/                 # patient-facing pages
└── src/pages/doctor/          # doctor portal pages
```

## How the data model works

- **Patients** and **doctors** are separate tables with separate login endpoints and separate JWT roles (`patient` / `doctor`); a token minted for one role can't call the other role's routes.
- **Appointments** belong to a patient and a doctor. Booking is rejected if the date isn't in the future or doesn't match the doctor's available weekday.
- An appointment's displayed status is computed, not stored: `cancelled` stays `cancelled`; otherwise it's `completed` once the date has passed, `confirmed` before that.
- **Prescriptions** can only be created by the doctor on a completed, non-cancelled appointment they own, and only once per appointment. This is enforced server-side, not just hidden in the UI — a patient with zero completed visits has zero prescriptions, because there's no code path that creates one otherwise.

## Publishing this repo to GitHub

```bash
cd mediquick-fullstack   # or whatever you named the extracted folder
git init
git add .
git commit -m "Initial commit: MediQuick patient portal"
git branch -M main
git remote add origin https://github.com/<your-username>/mediquick.git
git push -u origin main
```

`.gitignore` already excludes `node_modules/`, `.env`, build output, and the local SQLite database file, so nothing sensitive or generated gets committed. Double-check `git status` before your first commit if you're unsure.

## Deployment

The app is deploy-ready, but deploying it is what actually makes data reachable across devices — until then, "localhost" only means your machine.

1. **Deploy the backend** somewhere that runs Node.js and gives you persistent disk (SQLite needs a real file), e.g. Render, Railway, or Fly.io. Set `JWT_SECRET` to a long random value and `PORT` per the platform's requirements.
2. **Deploy the frontend** to a static host (Vercel, Netlify, Cloudflare Pages). Set `VITE_API_URL` to your backend's public URL, e.g. `https://your-backend.onrender.com/api`.
3. **CORS** is currently wide open (`cors()` with no options) for local development — restrict it to your deployed frontend's origin before going live.
4. Once both are deployed, any device hitting your frontend URL talks to the same backend and the same database — that's what makes accounts and appointments consistent across devices.

## Known limitations

- SQLite is a single file — fine for a demo or small deployment, but a multi-instance production setup would want Postgres or similar.
- No email delivery — the forgot-password flow resets a password directly instead of emailing a reset link.
- No file uploads, no appointment rescheduling (only cancel), no real-time updates (data reflects the latest page load, not push updates).
- JWTs are stored in `localStorage` on the frontend, which is standard for SPAs but vulnerable to XSS; a hardened production setup would prefer httpOnly cookies.
- Not intended for real patient data — this is a portfolio/demo project, not a compliant medical records system (no HIPAA-equivalent controls, audit logging, encryption at rest, etc.).

## License

MIT — see [LICENSE](./LICENSE).
