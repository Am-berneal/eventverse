# 🎟️ EventVerse — Gen Z Campus Event Hub

Clubs post events, students RSVP in one tap and get a QR pass, and admins scan tickets at the door.

**Stack:** React + Vite · Tailwind CSS v4 · Framer Motion · Node + Express · Firebase Auth + Firestore

```
eventverse/
├── client/              React frontend
│   └── src/
│       ├── components/  Navbar, Footer, EventCard, FeaturedEvent, PassCard, ClubCard, Badge
│       ├── pages/       Home, Login, ComingSoon (placeholder for the next screens)
│       ├── context/     AuthContext (email, Google, roles)
│       ├── lib/         firebase.js, api.js
│       └── data/        mockData.js (demo events until Firestore is wired)
├── server/              Express API
│   ├── routes/events.js RSVP, check-in, create event
│   └── middleware/      Firebase token check, club-admin check
└── firestore.rules      Database security rules
```

## Run it

```bash
# 1. Frontend
cd client
npm install
cp .env.example .env      # add Firebase keys (optional — UI runs without them)
npm run dev               # http://localhost:5173

# 2. Backend (second terminal)
cd server
npm install
cp .env.example .env
npm run dev               # http://localhost:5000/api/health
```

## ✨ AI features (Gemini)

Each feature is adapted from Google Cloud's "101 gen AI use cases" blueprints:

| Feature | Where | Blueprint |
|---|---|---|
| Vibe Search — "free tech stuff this weekend" → filters | Explore → **Ask AI** | #19, #65 |
| Picked For You — recommendations with reasons | Home | #8, #13, #21 |
| Ask Verse — AI campus assistant chat | Floating **Ask Verse** button | #63, #82 |
| AI Event Writer — description + Insta/WhatsApp/LinkedIn captions | Create Event → **Write with AI** | #6, #16 |
| AI Feedback Insights — sentiment, themes, action items | Club Dashboard | #9, #99 |
| Campus Wrapped — story recap + AI vibe type, shareable PNG | Profile → **Campus Wrapped** (`/wrapped`) | #14 |

**Turn on Gemini:** get a free key at https://aistudio.google.com/apikey, then in `server/.env`:
```
GEMINI_API_KEY=your-key
```
The key stays on the server (never in the browser). The server auto-picks a working Flash model.
Without a key, every feature still works using a built-in **offline AI** fallback — results show an
"Offline AI" badge instead of "Gemini".

## 🎨 Themes
Neon Night · Vaporwave · Y2K Chrome · Matcha Dusk · Brutalist — switch from the palette icon in the
top bar or Profile → Theme & Display. Themes are just CSS variables in `client/src/index.css`, so
adding your own takes ~12 lines.

## 🔐 Auth
- Email/password, Google, password reset, sign-up with password-strength meter
- Roles: **Student** and **Club Admin** (dashboard, create event and scanner are admin-only)
- **Demo mode** (no Firebase keys): auth works with any email + 6+ char password, saved in your browser

## 📱 Mobile
App-style top bar, floating tab bar, swipe-down sheets, safe-area support for notched phones, and
"Add to Home Screen" support (PWA manifest).

## Firebase setup

1. Create a project at https://console.firebase.google.com
2. **Authentication → Sign-in method** → enable *Email/Password* and *Google*
3. **Firestore Database** → Create database
4. **Project settings → Your apps → Web (</>)** → copy the config into `client/.env`
5. **Project settings → Service accounts → Generate new private key** → save as `server/serviceAccountKey.json`
6. Paste `firestore.rules` into **Firestore → Rules** and publish

## API

| Method | Route | Who | What |
|---|---|---|---|
| GET | `/api/health` | anyone | Server status |
| POST | `/api/events` | club admin | Create an event |
| POST | `/api/events/:id/rsvp` | student | Claim a ticket (capacity-safe) |
| POST | `/api/checkin` | club admin | Validate a scanned QR ticket |

## Pages

| Route | Page |
|---|---|
| `/` | Landing |
| `/login` | Login / Sign up (student or club admin) |
| `/home` | Home feed |
| `/explore` | Explore & search |
| `/events/:id` | Event details + RSVP |
| `/tickets/:ticketId` | "You're in!" ticket with QR |
| `/tickets` | Passes & Stubs |
| `/clubs`, `/clubs/:id` | Clubs list, Club profile |
| `/dashboard` | Club admin dashboard |
| `/create` | Create event |
| `/scanner` | QR door scanner (real camera) |
| `/profile` | Student profile |
| `/wrapped` | Campus Wrapped story |
| `/notifications` | Notification center (swipe to mute/delete) |
| `/settings` | Settings: alerts, connected accounts, privacy, theme |
| `/badges` | Badge gallery + detail sheet |
| `/saved` | Saved events (every 🔖 / ♥ button syncs here) |
| `/events/:id/going` | Who's Going attendee list |
| `/u/:handle` | Public profile (opened by the Wrapped QR) |
| `/dashboard/live/:id` | Club admin Live Event Ops |
| `/safety`, `/privacy`, `/terms`, `/conduct`, `/help` | Trust & legal pages |

**Demo mode:** until you add Firebase keys, every page opens without login and uses the demo data
in `client/src/data/`. RSVP creates a demo ticket, and the scanner has a "Simulate scan" button.
