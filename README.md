<div align="center">

# 🎟️ EventVerse

### The Gen Z campus event hub — discover, RSVP, and walk in with a QR pass.

Clubs publish events, students RSVP in one tap and get an instant QR ticket, and organizers scan
tickets at the door. Gemini-powered AI helps students find their vibe and helps clubs write, promote
and learn from every event.

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Gemini](https://img.shields.io/badge/Gemini_API-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

[Features](#-features) · [Screenshots](#-screenshots) · [Architecture](#-architecture) · [Getting Started](#-getting-started) · [API](#-api-reference) · [Roadmap](#-roadmap)

</div>

---

## 📌 Overview

On most campuses, events are scattered across WhatsApp groups, Instagram stories and posters on
walls — students miss half of them, and the ones they find come with long queues at the gate.

**EventVerse** puts the whole lifecycle in one mobile-first app:

| For students | For club admins |
|---|---|
| Personalized feed and AI "vibe" search | Create events with an AI copywriter |
| One-tap RSVP → instant QR pass | Real-time QR door scanner with duplicate detection |
| Saved events, badges, "Who's Going" | Dashboard: RSVP growth, turnout, CSV export |
| Notifications, club DMs and public profiles | Live Event Ops: capacity, gates, broadcasts |
| Campus Wrapped semester recap | AI Feedback Insights from attendee reviews |

> **Runs with zero setup.** Without Firebase or Gemini keys the app starts in **demo mode**:
> authentication, RSVPs and tickets are stored in the browser, and every AI feature uses a
> built-in offline fallback. Add keys whenever you're ready to go live.

---

## ✨ Features

### 🎫 Core
- **Authentication** — Email/password, Google sign-in, password reset and a password-strength meter
- **Role-based access** — `Student` and `Club Admin` roles with protected routes
- **Capacity-safe RSVP** — server-side Firestore transactions prevent overbooking and double tickets
- **QR passes** — every RSVP generates a unique ticket QR code
- **Door scanner** — camera-based scanning (`html5-qrcode`) with valid / already-used / invalid states
- **Club dashboard** — KPIs, RSVP growth chart, date & category filters, CSV export
- **Live Event Ops** — real-time check-in counter, gate status and attendee broadcasts
- **Social layer** — notifications (swipe to mute/delete), saved events, badges, attendee lists, club DMs, public profiles
- **Trust & safety** — safety center, privacy, terms, code of conduct and help pages

### 🤖 AI (Google Gemini)
Each feature is adapted from Google Cloud's *101 real-world gen AI use cases* blueprints.

| Feature | What it does | Where |
|---|---|---|
| **Vibe Search** | Turns *"free tech stuff this weekend"* into structured filters | Explore → **Ask AI** |
| **Picked For You** | Ranked recommendations with a reason for each pick | Home |
| **AI Event Writer** | Event description + Instagram / WhatsApp / LinkedIn captions in a chosen tone | Create Event |
| **Feedback Insights** | Sentiment, recurring themes and "do better next time" action items | Club Dashboard |
| **Campus Wrapped** | Spotify-Wrapped-style story recap with an AI persona and a shareable PNG card | Profile → Wrapped |

The Gemini API key lives **only on the server**. The client calls `/api/ai/*`, and if the server or key
is unavailable it falls back to a deterministic offline model — each result is labelled
**Gemini** or **Offline AI** so it's always clear which produced it.

### 🎨 Experience
- **5 switchable themes** — Neon Night, Vaporwave, Y2K Chrome, Matcha Dusk, Brutalist (CSS-variable driven, live preview)
- **Mobile-first** — app-style top bar, floating tab bar, swipe-to-close bottom sheets, notch safe areas
- **Installable PWA** — web manifest for "Add to Home Screen"
- **Accessible motion** — a *Reduce motion* setting that calms every animation

---

## 📸 Screenshots

| Landing | Home feed |
|---|---|
| ![Landing](docs/screenshots/landing.png) | ![Home](docs/screenshots/home.png) |
| **AI Vibe Search** | **Club Dashboard** |
| ![Explore](docs/screenshots/explore.png) | ![Dashboard](docs/screenshots/dashboard.png) |

<p align="center">
  <img src="docs/screenshots/mobile-ticket.png" width="24%" alt="QR ticket" />
  <img src="docs/screenshots/mobile-wrapped.png" width="24%" alt="Campus Wrapped" />
  <img src="docs/screenshots/mobile-theme-vaporwave.png" width="24%" alt="Vaporwave theme" />
  <img src="docs/screenshots/mobile-theme-matcha.png" width="24%" alt="Matcha Dusk theme" />
</p>
<p align="center"><sub>Mobile: QR pass · Campus Wrapped · Vaporwave theme · Matcha Dusk theme</sub></p>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["React + Vite (client)"]
        UI[Pages & components] --> Ctx[Auth / Theme / App store contexts]
        UI --> AIc[lib/ai.js<br/>offline fallback]
    end

    Ctx -- "Firebase Auth SDK" --> FA[(Firebase Auth)]
    Ctx -- "profile docs" --> FS[(Cloud Firestore)]

    AIc -- "/api/ai/*" --> API
    UI -- "/api/events, /api/checkin<br/>Bearer ID token" --> API

    subgraph Server["Node + Express (server)"]
        API[Routes] --> MW[helmet · CORS · rate limit<br/>token verification · role check]
        MW --> Admin[firebase-admin]
        MW --> Gem[lib/gemini.js]
    end

    Admin -- "transactions" --> FS
    Gem -- "REST" --> G[(Google Gemini)]
```

**Key design decisions**
- **Server-authoritative ticketing** — RSVPs and check-ins run in Firestore transactions on the server, so capacity limits and one-ticket-per-student hold even under concurrent requests.
- **Defense in depth** — the API verifies Firebase ID tokens and the `clubAdmin` role; `firestore.rules` independently enforces the same access rules on the database.
- **Secrets stay server-side** — the Gemini key and Firebase service account never reach the browser.
- **Graceful degradation** — every external dependency (Firebase, Gemini, camera) has a working fallback, so the app is always demo-able.

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router 7 |
| Styling & motion | Tailwind CSS v4 (`@theme` tokens), Framer Motion |
| UI utilities | lucide-react, react-hot-toast, qrcode.react, html5-qrcode |
| Backend | Node.js, Express, helmet, cors, express-rate-limit |
| Auth & data | Firebase Authentication, Cloud Firestore, firebase-admin |
| AI | Google Gemini API (REST, auto-selects an available Flash model) |
| Deployment | Vercel (client), Render / Railway (server) |

---

## 📁 Project Structure

```
eventverse/
├── client/                      # React frontend (Vite)
│   ├── public/                  # PWA manifest, icons
│   └── src/
│       ├── components/          # Navbar, BottomNav, Sheet, EventCard, ThemePicker, ...
│       ├── context/             # AuthContext, ThemeContext, AppStore (persisted app state)
│       ├── data/                # Demo data used until Firestore is connected
│       ├── lib/                 # firebase.js, api.js, ai.js (offline fallbacks), themes.js
│       └── pages/               # 24 routes: Home, Explore, EventDetails, Dashboard, Scanner, Wrapped, ...
├── server/                      # Express API
│   ├── routes/
│   │   ├── events.js            # RSVP, check-in, create event
│   │   └── ai.js                # Gemini-powered endpoints
│   ├── lib/gemini.js            # Minimal Gemini REST client with model discovery
│   ├── middleware/auth.js       # Firebase token + club-admin checks
│   └── firebaseAdmin.js
├── docs/screenshots/
└── firestore.rules              # Database security rules
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+** and npm
- *(Optional)* a Firebase project and a Gemini API key

### 1. Clone and install
```bash
git clone https://github.com/Am-berneal/eventverse.git
cd eventverse

cd client && npm install
cd ../server && npm install
```

### 2. Configure environment (optional — skip for demo mode)
```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

**`client/.env`**

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase web app config |
| `VITE_FIREBASE_AUTH_DOMAIN` | 〃 |
| `VITE_FIREBASE_PROJECT_ID` | 〃 |
| `VITE_FIREBASE_STORAGE_BUCKET` | 〃 |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | 〃 |
| `VITE_FIREBASE_APP_ID` | 〃 |

**`server/.env`**

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | API port |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin |
| `FIREBASE_SERVICE_ACCOUNT` | `./serviceAccountKey.json` | Path to the Admin SDK key |
| `GEMINI_API_KEY` | — | Free key from [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | `gemini-flash-latest` | Optional; auto-detected if unavailable |

### 3. Run
```bash
# Terminal 1 — frontend → http://localhost:5173
cd client && npm run dev

# Terminal 2 — backend  → http://localhost:5000/api/health
cd server && npm run dev
```

### Demo accounts
In demo mode, **any email + a 6+ character password** signs in. Choose **I'm a Student** or
**Club Admin** on the login screen to explore each role. The scanner includes a **Simulate scan**
button for testing without a camera.

---

## 🔥 Firebase Setup

1. Create a project in the [Firebase Console](https://console.firebase.google.com).
2. **Authentication → Sign-in method** → enable **Email/Password** and **Google**.
3. **Firestore Database** → create a database.
4. **Project settings → Your apps → Web (`</>`)** → copy the config into `client/.env`.
5. **Project settings → Service accounts → Generate new private key** → save as `server/serviceAccountKey.json`.
6. Paste `firestore.rules` into **Firestore → Rules** and publish.

> `.env` files and `serviceAccountKey.json` are git-ignored — never commit them.

---

## 📡 API Reference

All `/api` routes are rate-limited (100 req/min per IP). Protected routes expect
`Authorization: Bearer <Firebase ID token>`.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Server, Firebase and AI status |
| `POST` | `/api/events` | Club admin | Create an event |
| `POST` | `/api/events/:id/rsvp` | Signed in | Claim a ticket (transactional, capacity-safe) |
| `POST` | `/api/checkin` | Club admin | Validate a scanned ticket |
| `GET` | `/api/ai/status` | Public | Whether Gemini is configured |
| `POST` | `/api/ai/search` | Public | Natural-language query → filters |
| `POST` | `/api/ai/recommend` | Public | Personalized picks with reasons |
| `POST` | `/api/ai/write` | Public | Event copy + social captions |
| `POST` | `/api/ai/feedback` | Public | Sentiment & insight summary |
| `POST` | `/api/ai/wrapped` | Public | Wrapped persona & headline |

---

## ☁️ Deployment

- **Frontend → Vercel:** import the repo, set **Root Directory** to `client`, add the `VITE_FIREBASE_*`
  variables. `client/vercel.json` already handles SPA routing. The site works immediately in demo mode.
- **Backend → Render / Railway:** root `server`, start command `npm start`, add the server variables, and
  set `CLIENT_URL` to your Vercel URL. Then add an `/api/*` rewrite in `client/vercel.json` pointing to
  the backend URL so the frontend's relative `/api` calls reach it.

---

## 🗺️ Roadmap

- [ ] Move demo event data fully into Firestore with real-time listeners
- [ ] Event image uploads (Cloudinary / Firebase Storage)
- [ ] Push notifications for reminders and club broadcasts
- [ ] Waitlists and paid tickets
- [ ] React Native mobile app
- [ ] Pilot with student clubs at Thapar Institute of Engineering & Technology

---

## 📚 What I Learned

- Turning design mockups into a reusable, themeable component system
- Role-based auth and protected routing across client, API and database rules
- Using transactions to keep ticketing correct under concurrency
- Integrating an LLM safely — server-side keys, structured outputs and offline fallbacks
- Building mobile-first interactions: gestures, bottom sheets and safe areas

---

## 👤 Author

**Amberneal Singh**
B.E. Computer Engineering (Class of 2028) · Thapar Institute of Engineering & Technology

[![GitHub](https://img.shields.io/badge/GitHub-Am--berneal-181717?style=flat&logo=github)](https://github.com/Am-berneal)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&logo=linkedin)](https://www.linkedin.com/in/YOUR-LINKEDIN/)

Designed and built with 💜 at Thapar — *for students, by a student.*

---

<div align="center">

If you found this project interesting, consider giving it a ⭐

</div>
