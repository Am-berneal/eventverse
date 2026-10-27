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

## Next screens to build
Explore · Event Details · My Tickets · Club Profile · Club Dashboard · Create Event · QR Scanner · Profile
