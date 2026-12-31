<div align="center">

<img src="docs/images/banner.png" alt="EventVerse — the Gen Z campus event hub" width="100%" />

<br/>

**Discover campus events · RSVP in one tap · Walk in with a QR pass**

Clubs publish events, students RSVP and get an instant QR ticket, and organizers scan tickets at the door.
Google Gemini helps students find their vibe and helps clubs write, promote and learn from every event.

<br/>

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Gemini](https://img.shields.io/badge/Gemini_API-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![Mobile first](https://img.shields.io/badge/design-mobile--first-ff3d8b?style=flat-square)
![Themes](https://img.shields.io/badge/themes-6-c6ff3d?style=flat-square)
![Made at](https://img.shields.io/badge/made%20at-Thapar%20University-a3203a?style=flat-square)

<br/>

### [▶️ Watch the 60-second demo](docs/eventverse-demo.mp4)

</div>

---

## 📑 Table of Contents

| | | |
|---|---|---|
| 💡 [The Problem](#-the-problem) | ✨ [Highlights](#-highlights-at-a-glance) | 🎓 [Student Journey](#-student-journey) |
| 🧑‍💼 [Club Admin Journey](#-club-admin-journey) | 🤖 [AI Features](#-ai-features) | 🎨 [Themes](#-themes) |
| ⚙️ [How It Works](#%EF%B8%8F-how-it-works) | 🏗️ [Architecture](#%EF%B8%8F-architecture) | 🗄️ [Data Model](#%EF%B8%8F-data-model) |
| 🔐 [Security](#-security) | 🧰 [Tech Stack](#-tech-stack) | 📁 [Project Structure](#-project-structure) |
| 🚀 [Getting Started](#-getting-started) | 🔥 [Firebase Setup](#-firebase-setup) | 📡 [API Reference](#-api-reference) |
| ☁️ [Deployment](#%EF%B8%8F-deployment) | 🗺️ [Roadmap](#%EF%B8%8F-roadmap) | ❓ [FAQ](#-faq) |

---

## 💡 The Problem

On most campuses, events live everywhere and nowhere at once:

| 😩 Today | ✅ With EventVerse |
|---|---|
| Events scattered across WhatsApp groups, Instagram stories and posters | **One feed** of every campus event, personalized for you |
| Google Forms for registration, spreadsheets for attendance | **One-tap RSVP** with an instant, unique QR pass |
| Long queues and manual name-checking at the gate | **Camera QR scanner** that checks people in in seconds |
| Fake screenshots and shared tickets | **Single-use tickets**: a pass that's already been scanned is rejected |
| Clubs guessing what promo to post and what went wrong | **AI copywriter** for promos and **AI insights** from feedback |

---

## ✨ Highlights at a Glance

| | Feature | What it means |
|:---:|---|---|
| 🎟️ | **One-tap RSVP** | Claim a spot instantly and get a QR pass tied to your student ID |
| 📷 | **QR door scanner** | Organizers scan with a phone camera: ✅ valid, ⚠️ already used, ❌ invalid |
| 🔒 | **No overbooking** | Server-side database transactions guarantee capacity limits and one ticket per student |
| 🔎 | **AI Vibe Search** | Type *"free tech stuff this weekend"* and the AI turns it into filters |
| ✍️ | **AI Event Writer** | Description + Instagram, WhatsApp and LinkedIn captions in one click |
| 📊 | **Club dashboard** | RSVP growth, turnout rate, CSV export and Live Event Ops |
| 🎁 | **Campus Wrapped** | A Spotify-Wrapped-style semester recap you can share |
| 🎨 | **6 themes** | Including a **Thapar Maroon** campus edition |
| 📱 | **Installable PWA** | Works like an app on your phone's home screen |
| 🧪 | **Zero-setup demo mode** | Runs without any API keys, so anyone can try it in 2 minutes |

---

## 🎓 Student Journey

### 1. 🏠 Discover — a personalized home feed

<img src="docs/images/home.jpg" alt="EventVerse home feed" width="100%" />

> The home feed opens with a **featured event** and its live countdown, followed by **Picked For You** —
> recommendations ranked by your interests, each with a short reason (*"Because you're into EDM & Raves"*).
> Category chips at the top filter the feed, and the campus switcher defaults to **Thapar University**.

### 2. 📄 Explore an event

<img src="docs/images/event-details.jpg" alt="Event details page" width="100%" />

> Every event has its own page: poster, organizing club, date and time, venue with directions, entry rules,
> a **live capacity bar** ("86 / 100 claimed") and a **Who's Going** list showing friends who already RSVP'd.
> The **RSVP** button stays pinned to the bottom of the screen on phones.

### 3. 🎟️ RSVP and get your QR pass

<img src="docs/images/ticket.jpg" alt="QR ticket" width="100%" />

> One tap on **RSVP** creates a ticket and opens the **"You're in!"** screen with confetti and a
> **unique QR pass** showing your name, ticket ID, gate and time. It can be added to your calendar or
> wallet and is saved under **My Tickets**. Tickets are **single-use**: once scanned at the door, the same
> code is rejected.

### 4. 🔎 Search by vibe, not by keywords

<img src="docs/images/vibe-search.jpg" alt="AI Vibe Search" width="100%" />

> On **Explore**, type how you feel — *"free tech stuff this weekend"* — and tap **Ask AI**. Gemini
> converts the sentence into real filters (**Tech · This Weekend · Free Entry**), shows them as removable
> chips, and lists the matching events.

### 5. 👤 Your profile

<img src="docs/images/profile.jpg" alt="Student profile in the Thapar Maroon theme" width="100%" />

> The profile shows your **events attended, clubs followed and streak**, your interests (which power the
> recommendations), and the **badges** you've unlocked — such as *First RSVP*, *Fest Hopper* or *Night Owl*.
> Shown here in the **Thapar Maroon** theme.

### 6. 🎁 Campus Wrapped

<img src="docs/images/wrapped.jpg" alt="Campus Wrapped story slides" width="100%" />

> A **Spotify-Wrapped-style story** of your semester: events attended, your #1 vibe, your favourite club,
> your latest night out, and an **AI-written persona** (here, *"Bass Prophet"*). The final card has a QR code
> to your public profile and can be **downloaded as an image** or shared to your story.

---

## 🧑‍💼 Club Admin Journey

### 1. 📝 Create an event with a live preview

<img src="docs/images/create-event.jpg" alt="Create event form" width="100%" />

> Club admins fill in the title, category, date, venue, capacity and ticket type. A **live preview card**
> updates as they type, and a **Publishing Readiness** checklist shows what's still missing before the
> event can go live. Drafts are saved automatically.

### 2. ✍️ Let the AI write the promo

<img src="docs/images/ai-writer.jpg" alt="AI Event Writer" width="100%" />

> Describe the vibe in a few keywords (*"neon, underground, heavy bass, free merch"*) and tap
> **Write with AI**. Gemini writes a ready-to-publish description. Quick rewrites — *Make it more hype*,
> *Shorter*, *Emphasize free merch* — adjust the tone in one tap.

<img src="docs/images/social-kit.jpg" alt="AI multi-channel social kit" width="100%" />

> The **Multi-Channel Social Kit** produces separate captions for **Instagram, WhatsApp and LinkedIn**,
> each with a copy button, plus a **predicted reach** estimate based on category, capacity and price.

### 3. 📊 Track everything on the dashboard

<img src="docs/images/dashboard.jpg" alt="Club dashboard" width="100%" />

> The dashboard shows **total events, total RSVPs, turnout rate and upcoming events**, an animated
> **RSVP Growth** chart (30D / 90D / All), and a shortcut to the **door scanner** and **Live Event Ops**
> for events happening right now.

<img src="docs/images/manage-events.jpg" alt="Managing events" width="100%" />

> Every event has a capacity bar and quick actions (edit, view, live). Events can be filtered by status
> (Active / Drafts / Past Archive), date and category, and attendee lists can be **exported as CSV**.

### 4. 🚪 On event day

| Tool | What it does |
|---|---|
| 📷 **Door Scanner** | Uses the phone camera to scan QR passes; shows ✅ *Valid*, ⚠️ *Already used* or ❌ *Invalid*. A **Simulate scan** button allows testing without a camera. |
| 📡 **Live Event Ops** | Live timer, checked-in counter, capacity progress, gate load balancing and one-tap broadcasts to attendees. |
| 🧠 **AI Feedback Insights** | After the event, Gemini reads attendee reviews and returns overall sentiment, recurring themes and *"do better next time"* action items. |

---

## 🤖 AI Features

All AI features run on **Google Gemini** through the server, so the API key never reaches the browser.

| Feature | Input | Output | Where |
|---|---|---|---|
| 🔎 **Vibe Search** | A sentence like *"free tech stuff this weekend"* | Structured filters + matching events | Explore → **Ask AI** |
| 🎯 **Picked For You** | Your interests and RSVP history | Ranked events, each with a reason | Home |
| ✍️ **AI Event Writer** | Title + vibe keywords + tone | Description + Instagram / WhatsApp / LinkedIn captions | Create Event |
| 🧠 **Feedback Insights** | Attendee reviews | Sentiment, themes, action items | Club Dashboard |
| 🎁 **Campus Wrapped** | Your semester's activity | A persona, headline and shareable card | Profile → Wrapped |

> 💡 **Offline fallback:** if the server or the Gemini key isn't available, every feature falls back to a
> built-in offline model, so the app never breaks. Each result is labelled **Gemini** or **Offline AI**.
> The server also automatically picks an available Gemini Flash model if the configured one is retired.

---

## 🎨 Themes

<img src="docs/images/themes.png" alt="The six EventVerse themes" width="100%" />

> Switch themes from the 🎨 icon in the top bar or from **Settings → Theme & Display**. Each theme
> re-skins the entire app — backgrounds, buttons, charts and tickets — with a live preview before applying.

<p align="center">
  <img src="docs/images/themes-thapar.jpg" alt="Theme picker with Thapar Maroon selected" width="45%" />
</p>
<p align="center"><sub>The theme picker with the <b>Thapar Maroon</b> campus edition selected</sub></p>

**How it works:** every color is a CSS variable defined in `client/src/index.css` under
`[data-theme="..."]`. Switching themes only changes one attribute on the page, so it's instant — and adding
a new theme takes about 12 lines of CSS.

---

## ⚙️ How It Works

The full ticket lifecycle, from RSVP to the door:

```mermaid
sequenceDiagram
    actor S as 🎓 Student
    participant App as 📱 EventVerse
    participant API as ⚙️ Express API
    participant DB as 🔥 Firestore
    actor A as 🧑‍💼 Club Admin

    S->>App: Tap "RSVP"
    App->>API: POST /api/events/:id/rsvp (ID token)
    API->>DB: Transaction: check capacity + existing ticket
    DB-->>API: ✅ Spot available
    API->>DB: Create ticket, increment RSVP count
    API-->>App: Ticket ID
    App-->>S: "You're in!" + QR pass

    Note over S,A: Event day 🎉

    A->>App: Scan student's QR
    App->>API: POST /api/checkin (admin token)
    API->>DB: Transaction: ticket valid and unused?
    DB-->>API: ✅ Valid
    API->>DB: Mark ticket as checked in
    API-->>App: Valid ✅ (a second scan returns "Already used" ⚠️)
```

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["📱 React + Vite (client)"]
        UI[Pages & components] --> Ctx[Auth / Theme / App store contexts]
        UI --> AIc[lib/ai.js<br/>offline fallback]
    end

    Ctx -- "Firebase Auth SDK" --> FA[(🔐 Firebase Auth)]
    Ctx -- "profile docs" --> FS[(🔥 Cloud Firestore)]

    AIc -- "/api/ai/*" --> API
    UI -- "/api/events, /api/checkin<br/>Bearer ID token" --> API

    subgraph Server["⚙️ Node + Express (server)"]
        API[Routes] --> MW[helmet · CORS · rate limit<br/>token verification · role check]
        MW --> Admin[firebase-admin]
        MW --> Gem[lib/gemini.js]
    end

    Admin -- "transactions" --> FS
    Gem -- "REST" --> G[(🤖 Google Gemini)]
```

**Key design decisions**

| Decision | Why |
|---|---|
| 🎯 **Server-authoritative ticketing** | RSVPs and check-ins run in Firestore transactions on the server, so capacity and one-ticket-per-student hold even when hundreds of people RSVP at once. |
| 🛡️ **Defense in depth** | The API checks Firebase ID tokens and the `clubAdmin` role, and `firestore.rules` enforces the same rules again at the database level. |
| 🔑 **Secrets stay on the server** | The Gemini key and Firebase service account never reach the browser. |
| 🧯 **Graceful degradation** | Firebase, Gemini and the camera each have a working fallback, so the app is always demo-able. |
| 📱 **Mobile-first** | Designed for phones first: bottom tab bar, swipe-to-close sheets, notch-safe layouts. |

---

## 🗄️ Data Model

Cloud Firestore collections:

| Collection | Key fields | Who can read | Who can write |
|---|---|---|---|
| 👤 `users/{uid}` | `name`, `email`, `role` (`student` / `clubAdmin`), `interests`, `photoURL`, `createdAt` | Signed-in users | The user themselves (can't change their own role) |
| 🎉 `events/{eventId}` | `title`, `category`, `description`, `startsAt`, `venue`, `capacity`, `price`, `posterUrl`, `rsvpCount`, `checkedInCount`, `clubAdminId` | Everyone | Club admins |
| 🎟️ `tickets/{ticketId}` | `eventId`, `eventTitle`, `userId`, `userName`, `status` (`valid` → `used`), `createdAt`, `checkedInAt` | The ticket's owner | Server only (Admin SDK) |
| 🏛️ `clubs/{clubId}` | Club profile details | Everyone | Club admins |

> Tickets can **only** be created by the server, which is what makes overbooking and fake tickets impossible.

---

## 🔐 Security

- 🔑 **Authentication:** Firebase Auth with email/password and Google sign-in
- 👮 **Authorization:** role-based access (`student` / `clubAdmin`) on routes, API and database
- 🧱 **Database rules:** `firestore.rules` stops users from editing others' data or promoting themselves to admin
- 🪖 **HTTP hardening:** `helmet` security headers and a strict CORS origin
- 🚦 **Rate limiting:** 100 requests per minute per IP on every `/api` route
- 🤫 **Secret management:** `.env` files and `serviceAccountKey.json` are git-ignored and never committed

---

## 🧰 Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css,nodejs,express,firebase,gcp,git,github,vercel&perline=13" alt="Tech stack icons" />
</p>

| Layer | Technology | Used for |
|---|---|---|
| 🖼️ Frontend | **React 19**, **Vite**, **React Router 7** | UI, fast dev server and builds, 24 routes |
| 🎨 Styling | **Tailwind CSS v4**, **Framer Motion** | Theme tokens, responsive layout, animations and gestures |
| 🧩 UI libraries | lucide-react, react-hot-toast, qrcode.react, html5-qrcode | Icons, notifications, QR generation and camera scanning |
| ⚙️ Backend | **Node.js**, **Express**, helmet, cors, express-rate-limit | REST API and security |
| 🔥 Auth & data | **Firebase Auth**, **Cloud Firestore**, firebase-admin | Accounts, roles, events and tickets |
| 🤖 AI | **Google Gemini API** | Search, recommendations, writing, insights, Wrapped |
| ☁️ Hosting | Vercel (client), Render / Railway (server) | Deployment |

---

## 📁 Project Structure

```
eventverse/
├── 📱 client/                      React frontend (Vite)
│   ├── public/                     PWA manifest and icons
│   └── src/
│       ├── components/             Navbar, BottomNav, Sheet, EventCard, ThemePicker, ...
│       ├── context/                AuthContext, ThemeContext, AppStore (saved app state)
│       ├── data/                   Demo data used until Firestore is connected
│       ├── lib/                    firebase.js, api.js, ai.js (offline fallbacks), themes.js
│       ├── pages/                  24 pages: Home, Explore, EventDetails, Dashboard, Scanner, Wrapped, ...
│       └── index.css               Tailwind setup and the 6 themes
├── ⚙️ server/                      Express API
│   ├── routes/
│   │   ├── events.js               RSVP, check-in, create event
│   │   └── ai.js                   Gemini-powered endpoints
│   ├── lib/gemini.js               Small Gemini REST client with model discovery
│   ├── middleware/auth.js          Firebase token and club-admin checks
│   └── firebaseAdmin.js
├── 🖼️ docs/                        README images and demo video
└── 🛡️ firestore.rules              Database security rules
```

---

## 🚀 Getting Started

### ✅ Prerequisites
- **Node.js 20+** and npm
- *(Optional)* a Firebase project and a free Gemini API key

### 1️⃣ Clone and install
```bash
git clone https://github.com/Am-berneal/eventverse.git
cd eventverse

cd client && npm install
cd ../server && npm install
```

### 2️⃣ Configure environment *(optional — skip it to use demo mode)*
```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

<details>
<summary><b>📄 client/.env</b></summary>

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase web app config |
| `VITE_FIREBASE_AUTH_DOMAIN` | 〃 |
| `VITE_FIREBASE_PROJECT_ID` | 〃 |
| `VITE_FIREBASE_STORAGE_BUCKET` | 〃 |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | 〃 |
| `VITE_FIREBASE_APP_ID` | 〃 |

</details>

<details>
<summary><b>📄 server/.env</b></summary>

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | API port |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin |
| `FIREBASE_SERVICE_ACCOUNT` | `./serviceAccountKey.json` | Path to the Admin SDK key |
| `GEMINI_API_KEY` | — | Free key from [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | `gemini-flash-latest` | Optional; auto-detected if unavailable |

</details>

### 3️⃣ Run
```bash
# Terminal 1 — frontend → http://localhost:5173
cd client && npm run dev

# Terminal 2 — backend  → http://localhost:5000/api/health
cd server && npm run dev
```

### 🧪 Try it in demo mode
Without Firebase keys, sign-in works with **any email and a password of 6+ characters**:

| Role | How | What you can try |
|---|---|---|
| 🎓 **Student** | Choose **I'm a Student** on the login screen | Feed, Vibe Search, RSVP, QR tickets, profile, badges, Wrapped |
| 🧑‍💼 **Club Admin** | Choose **Club Admin** on the login screen | Everything above + Create Event, AI Writer, Dashboard, Scanner, Live Ops |

> 📷 The scanner has a **Simulate scan** button, so you can test check-ins without a camera.

---

## 🔥 Firebase Setup

1. Create a project in the [Firebase Console](https://console.firebase.google.com).
2. **Authentication → Sign-in method** → enable **Email/Password** and **Google**.
3. **Firestore Database** → create a database.
4. **Project settings → Your apps → Web (`</>`)** → copy the config into `client/.env`.
5. **Project settings → Service accounts → Generate new private key** → save as `server/serviceAccountKey.json`.
6. Paste `firestore.rules` into **Firestore → Rules** and publish.

> ⚠️ `.env` files and `serviceAccountKey.json` are git-ignored — never commit them.

---

## 📡 API Reference

All `/api` routes are rate-limited (100 requests/min per IP). Protected routes need
`Authorization: Bearer <Firebase ID token>`.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | 🌐 Public | Server, Firebase and AI status |
| `POST` | `/api/events` | 🧑‍💼 Club admin | Create an event |
| `POST` | `/api/events/:id/rsvp` | 🎓 Signed in | Claim a ticket (transactional, capacity-safe) |
| `POST` | `/api/checkin` | 🧑‍💼 Club admin | Validate a scanned ticket |
| `GET` | `/api/ai/status` | 🌐 Public | Whether Gemini is configured |
| `POST` | `/api/ai/search` | 🌐 Public | Natural-language query → filters |
| `POST` | `/api/ai/recommend` | 🌐 Public | Personalized picks with reasons |
| `POST` | `/api/ai/write` | 🌐 Public | Event description + social captions |
| `POST` | `/api/ai/feedback` | 🌐 Public | Sentiment and insight summary |
| `POST` | `/api/ai/wrapped` | 🌐 Public | Wrapped persona and headline |

<details>
<summary><b>Example: RSVP to an event</b></summary>

```http
POST /api/events/solar-rave/rsvp
Authorization: Bearer <Firebase ID token>
```

**201 Created**
```json
{
  "ticket": {
    "id": "EV-3F9A21C7",
    "eventId": "solar-rave",
    "eventTitle": "Solar Rave '25: Neon Quad Takeover",
    "userId": "u_123",
    "userName": "Amberneal Singh",
    "status": "valid"
  }
}
```

| Status | When |
|---|---|
| `404` | Event not found |
| `409` | You already have a ticket, or the event is sold out |

</details>

<details>
<summary><b>Example: check in at the door</b></summary>

```http
POST /api/checkin
Authorization: Bearer <club admin ID token>
Content-Type: application/json

{ "ticketId": "EV-3F9A21C7", "eventId": "solar-rave" }
```

**200 OK** → `{ "ok": true, "message": "Checked in — Amberneal Singh" }`

A second scan of the same ticket returns `409 Ticket already used`.

</details>

---

## ☁️ Deployment

| Part | Platform | Steps |
|---|---|---|
| 📱 Frontend | **Vercel** | Import the repo → set **Root Directory** to `client` → add the `VITE_FIREBASE_*` variables. `client/vercel.json` already handles page routing, and the site works in demo mode right away. |
| ⚙️ Backend | **Render / Railway** | Root `server`, start command `npm start`, add the server variables, set `CLIENT_URL` to your Vercel URL, then add an `/api/*` rewrite in `client/vercel.json` pointing to the backend. |

---

## ♿ Accessibility & Experience

- 🎞️ **Reduce motion** setting that calms every animation
- 🏷️ Labels on icon-only buttons for screen readers
- ⌨️ Keyboard support: **Esc** closes sheets and dialogs
- 📐 Safe-area support for phones with notches
- 📲 **Add to Home Screen** support through the web app manifest

---

## 🗺️ Roadmap

- [x] One-tap RSVP with QR passes and door scanner
- [x] Club dashboard, Live Event Ops and CSV export
- [x] Five Gemini-powered AI features with offline fallback
- [x] Six themes, including Thapar Maroon
- [ ] Move demo event data fully into Firestore with real-time updates
- [ ] Event poster uploads (Cloudinary / Firebase Storage)
- [ ] Push notifications for reminders and club broadcasts
- [ ] Waitlists and paid tickets
- [ ] React Native mobile app
- [ ] Pilot with student clubs at Thapar Institute of Engineering & Technology

---

## 📚 What I Learned

- 🧩 Turning design mockups into a reusable, themeable component system
- 🔐 Role-based auth and protected routing across the client, API and database rules
- 🔄 Using transactions to keep ticketing correct when many people act at once
- 🤖 Integrating an LLM safely: server-side keys, structured outputs and offline fallbacks
- 📱 Building mobile-first interactions: gestures, bottom sheets and safe areas

---

## ❓ FAQ

<details>
<summary><b>Do I need Firebase or Gemini keys to run it?</b></summary>

No. Without keys, EventVerse runs in **demo mode**: sign-in, RSVPs and tickets are stored in your browser,
and every AI feature uses the built-in offline fallback.
</details>

<details>
<summary><b>Can someone reuse a screenshot of a QR ticket?</b></summary>

No. Each ticket can be checked in only once. The first scan marks it as used, and any later scan shows
**Already used**.
</details>

<details>
<summary><b>Why does the server handle tickets instead of the browser?</b></summary>

So nobody can create tickets by editing the app in their browser. The server checks capacity and existing
tickets inside a database transaction, which also stops overbooking when many people RSVP at the same time.
</details>

<details>
<summary><b>Can I add my own theme?</b></summary>

Yes. Copy one of the `[data-theme="..."]` blocks in `client/src/index.css`, change the colors, and add an
entry to `client/src/lib/themes.js`.
</details>

---

## 🤝 Contributing

Feedback and ideas are welcome!

1. 🍴 Fork the repository
2. 🌿 Create a branch: `git checkout -b feature/my-idea`
3. 💾 Commit your changes: `git commit -m "Add my idea"`
4. 🚀 Push and open a Pull Request

Found a bug? [Open an issue](https://github.com/Am-berneal/eventverse/issues).

---

## 👤 Author

<table>
  <tr>
    <td align="center" width="120">
      <img src="docs/images/logo.png" width="72" alt="EventVerse logo" />
    </td>
    <td>
      <b>Amberneal Singh</b><br/>
      B.E. Computer Engineering (Class of 2028)<br/>
      Thapar Institute of Engineering &amp; Technology, Patiala<br/><br/>
      <a href="https://github.com/Am-berneal"><img src="https://img.shields.io/badge/GitHub-Am--berneal-181717?style=flat&logo=github" alt="GitHub" /></a>
      <a href="https://www.linkedin.com/in/YOUR-LINKEDIN/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&logo=linkedin" alt="LinkedIn" /></a>
    </td>
  </tr>
</table>

Designed and built with 💜 at Thapar — *for students, by a student.*

---

<div align="center">

### ⭐ If you found this project interesting, consider giving it a star!

<sub>EventVerse · Discover. RSVP. Walk in.</sub>

</div>
