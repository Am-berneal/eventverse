<div align="center">

<a href="docs/eventverse-demo.mp4"><img src="docs/images/banner.png" alt="EventVerse — the Gen Z campus event hub (click to watch the demo)" width="100%" /></a>

<br/>

**Discover campus events · RSVP in one tap · Walk in with a QR pass**

Clubs publish events, students RSVP and get an instant QR ticket, and organizers scan tickets at the door.
[Google Gemini](https://ai.google.dev/gemini-api/docs) helps students find their vibe and helps clubs write, promote and learn from every event.

<br/>

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Gemini](https://img.shields.io/badge/Gemini_API-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/gemini-api/docs)

[![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)](https://github.com/Am-berneal/eventverse/commits/main)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](client/public/manifest.webmanifest)
[![Mobile first](https://img.shields.io/badge/design-mobile--first-ff3d8b?style=flat-square)](#-student-journey)
[![Themes](https://img.shields.io/badge/themes-6-c6ff3d?style=flat-square)](#-themes)
[![Made at](https://img.shields.io/badge/made%20at-Thapar%20University-a3203a?style=flat-square)](https://www.thapar.edu)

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

| # | Problem area | 😩 Today | ✅ With EventVerse | 💥 Impact |
|:---:|---|---|---|---|
| 1 | **Discovery** | Events scattered across WhatsApp groups, Instagram stories and posters | **[One feed](#-student-journey)** of every campus event, personalized for you | Students stop missing events they'd love |
| 2 | **Registration** | Google Forms for sign-up, spreadsheets for attendance | **[One-tap RSVP](#%EF%B8%8F-how-it-works)** with an instant, unique QR pass | Seconds instead of minutes, no forms |
| 3 | **Entry** | Long queues and manual name-checking at the gate | **[Camera QR scanner](client/src/pages/Scanner.jsx)** that checks people in instantly | Shorter queues, faster events |
| 4 | **Fraud** | Fake screenshots and shared tickets | **[Single-use tickets](#-security)**: a scanned pass is rejected the second time | Only real attendees get in |
| 5 | **Promotion** | Clubs write every caption by hand | **[AI Event Writer](#-ai-features)** for the description and social captions | Promo ready in one click |
| 6 | **Learning** | Feedback forms nobody reads | **[AI Feedback Insights](#-ai-features)** with sentiment and action items | Every event improves the next one |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## ✨ Highlights at a Glance

| | Feature | What it means | 👥 For | 📍 Where to find it |
|:---:|---|---|---|---|
| 🎟️ | **One-tap RSVP** | Claim a spot instantly and get a QR pass tied to your student ID | Students | [Any event page → **RSVP**](client/src/pages/EventDetails.jsx) |
| 📷 | **QR door scanner** | Scan passes with a phone camera: ✅ valid, ⚠️ already used, ❌ invalid | Club admins | [Dashboard → **Scan**](client/src/pages/Scanner.jsx) |
| 🔒 | **No overbooking** | Server-side transactions guarantee capacity and one ticket per student | Everyone | [Behind the scenes (API)](server/routes/events.js) |
| 🔎 | **AI Vibe Search** | Type *"free tech stuff this weekend"* and the AI builds the filters | Students | [Explore → **Ask AI**](client/src/pages/Explore.jsx) |
| ✍️ | **AI Event Writer** | Description + Instagram, WhatsApp and LinkedIn captions in one click | Club admins | [Create Event → **Write with AI**](client/src/pages/CreateEvent.jsx) |
| 📊 | **Club dashboard** | RSVP growth, turnout rate, CSV export and Live Event Ops | Club admins | [Top bar → **Dashboard**](client/src/pages/Dashboard.jsx) |
| 🎁 | **Campus Wrapped** | A Spotify-Wrapped-style semester recap you can share | Students | [Profile → **Campus Wrapped**](client/src/pages/Wrapped.jsx) |
| 🎨 | **6 themes** | Re-skin the whole app, including a **Thapar Maroon** campus edition | Everyone | [🎨 icon or Settings](client/src/components/ThemePicker.jsx) |
| 📱 | **Installable PWA** | Works like an app from your phone's home screen | Everyone | [Browser → **Add to Home Screen**](client/public/manifest.webmanifest) |
| 🧪 | **Zero-setup demo mode** | Runs without any API keys, so anyone can try it in 2 minutes | Developers & recruiters | [Just run `npm run dev`](#-getting-started) |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🎓 Student Journey

### 1. 🏠 Discover — a personalized home feed

<a href="docs/images/home.jpg"><img src="docs/images/home.jpg" alt="EventVerse home feed" width="100%" /></a>

> The home feed opens with a **featured event** and its live countdown, followed by **Picked For You** —
> recommendations ranked by your interests, each with a short reason (*"Because you're into EDM & Raves"*).
> Category chips at the top filter the feed, and the campus switcher defaults to **Thapar University**.

<sub>🔗 Code: <a href="client/src/pages/Home.jsx"><code>Home.jsx</code></a></sub>

### 2. 📄 Explore an event

<a href="docs/images/event-details.jpg"><img src="docs/images/event-details.jpg" alt="Event details page" width="100%" /></a>

> Every event has its own page: poster, organizing club, date and time, venue with directions, entry rules,
> a **live capacity bar** ("86 / 100 claimed") and a **Who's Going** list showing friends who already RSVP'd.
> The **RSVP** button stays pinned to the bottom of the screen on phones.

<sub>🔗 Code: <a href="client/src/pages/EventDetails.jsx"><code>EventDetails.jsx</code></a></sub>

### 3. 🎟️ RSVP and get your QR pass

<a href="docs/images/ticket.jpg"><img src="docs/images/ticket.jpg" alt="QR ticket" width="100%" /></a>

> One tap on **RSVP** creates a ticket and opens the **"You're in!"** screen with confetti and a
> **unique QR pass** showing your name, ticket ID, gate and time. It can be added to your calendar or
> wallet and is saved under **My Tickets**. Tickets are **single-use**: once scanned at the door, the same
> code is rejected.

<sub>🔗 Code: <a href="client/src/pages/TicketSuccess.jsx"><code>TicketSuccess.jsx</code></a></sub>

### 4. 🔎 Search by vibe, not by keywords

<a href="docs/images/vibe-search.jpg"><img src="docs/images/vibe-search.jpg" alt="AI Vibe Search" width="100%" /></a>

> On **Explore**, type how you feel — *"free tech stuff this weekend"* — and tap **Ask AI**. Gemini
> converts the sentence into real filters (**Tech · This Weekend · Free Entry**), shows them as removable
> chips, and lists the matching events.

<sub>🔗 Code: <a href="client/src/pages/Explore.jsx"><code>Explore.jsx</code></a></sub>

### 5. 👤 Your profile

<a href="docs/images/profile.jpg"><img src="docs/images/profile.jpg" alt="Student profile in the Thapar Maroon theme" width="100%" /></a>

> The profile shows your **events attended, clubs followed and streak**, your interests (which power the
> recommendations), and the **badges** you've unlocked — such as *First RSVP*, *Fest Hopper* or *Night Owl*.
> Shown here in the **Thapar Maroon** theme.

<sub>🔗 Code: <a href="client/src/pages/Profile.jsx"><code>Profile.jsx</code></a></sub>

### 6. 🎁 Campus Wrapped

<a href="docs/images/wrapped.jpg"><img src="docs/images/wrapped.jpg" alt="Campus Wrapped story slides" width="100%" /></a>

> A **Spotify-Wrapped-style story** of your semester: events attended, your #1 vibe, your favourite club,
> your latest night out, and an **AI-written persona** (here, *"Bass Prophet"*). The final card has a QR code
> to your public profile and can be **downloaded as an image** or shared to your story.

<sub>🔗 Code: <a href="client/src/pages/Wrapped.jsx"><code>Wrapped.jsx</code></a></sub>

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🧑‍💼 Club Admin Journey

### 1. 📝 Create an event with a live preview

<a href="docs/images/create-event.jpg"><img src="docs/images/create-event.jpg" alt="Create event form" width="100%" /></a>

> Club admins fill in the title, category, date, venue, capacity and ticket type. A **live preview card**
> updates as they type, and a **Publishing Readiness** checklist shows what's still missing before the
> event can go live. Drafts are saved automatically.

<sub>🔗 Code: <a href="client/src/pages/CreateEvent.jsx"><code>CreateEvent.jsx</code></a></sub>

### 2. ✍️ Let the AI write the promo

<a href="docs/images/ai-writer.jpg"><img src="docs/images/ai-writer.jpg" alt="AI Event Writer" width="100%" /></a>

> Describe the vibe in a few keywords (*"neon, underground, heavy bass, free merch"*) and tap
> **Write with AI**. Gemini writes a ready-to-publish description. Quick rewrites — *Make it more hype*,
> *Shorter*, *Emphasize free merch* — adjust the tone in one tap.

<a href="docs/images/social-kit.jpg"><img src="docs/images/social-kit.jpg" alt="AI multi-channel social kit" width="100%" /></a>

> The **Multi-Channel Social Kit** produces separate captions for **Instagram, WhatsApp and LinkedIn**,
> each with a copy button, plus a **predicted reach** estimate based on category, capacity and price.

<sub>🔗 Code: <a href="client/src/pages/CreateEvent.jsx"><code>CreateEvent.jsx</code></a></sub>

### 3. 📊 Track everything on the dashboard

<a href="docs/images/dashboard.jpg"><img src="docs/images/dashboard.jpg" alt="Club dashboard" width="100%" /></a>

> The dashboard shows **total events, total RSVPs, turnout rate and upcoming events**, an animated
> **RSVP Growth** chart (30D / 90D / All), and a shortcut to the **door scanner** and **Live Event Ops**
> for events happening right now.

<a href="docs/images/manage-events.jpg"><img src="docs/images/manage-events.jpg" alt="Managing events" width="100%" /></a>

> Every event has a capacity bar and quick actions (edit, view, live). Events can be filtered by status
> (Active / Drafts / Past Archive), date and category, and attendee lists can be **exported as CSV**.

<sub>🔗 Code: <a href="client/src/pages/Dashboard.jsx"><code>Dashboard.jsx</code></a></sub>

### 4. 🚪 On event day

| Tool | What it does | ⏰ When | 💡 Why it helps |
|---|---|---|---|
| 📷 **[Door Scanner](client/src/pages/Scanner.jsx)** | Scans QR passes with the phone camera and shows ✅ *Valid*, ⚠️ *Already used* or ❌ *Invalid*. A **Simulate scan** button allows testing without a camera. | At the gate, as people arrive | No printed lists, no fake tickets |
| 📡 **[Live Event Ops](client/src/pages/LiveOps.jsx)** | Live timer, checked-in counter, capacity progress, gate load balancing and one-tap broadcasts to attendees | During the event | Organizers see the crowd in real time and can redirect people |
| 🧠 **[AI Feedback Insights](client/src/components/FeedbackInsights.jsx)** | Gemini reads attendee reviews and returns overall sentiment, recurring themes and *"do better next time"* action items | After the event | Turns dozens of reviews into a 30-second summary |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🤖 AI Features

All AI features run on **[Google Gemini](https://ai.google.dev/gemini-api/docs)** through the [server](server/lib/gemini.js), so the API key never reaches the browser.

| Feature | 📥 Input | 📤 Output | 💬 Example | 📍 Where | 🛣️ API |
|---|---|---|---|---|---|
| 🔎 **Vibe Search** | A sentence | Filters + matching events | *"free tech stuff this weekend"* → Tech · This Weekend · Free | [Explore → **Ask AI**](client/src/pages/Explore.jsx) | [`/api/ai/search`](server/routes/ai.js) |
| 🎯 **Picked For You** | Interests + RSVP history | Ranked events, each with a reason | *"Because you're into EDM & Raves"* | [Home](client/src/components/ForYou.jsx) | [`/api/ai/recommend`](server/routes/ai.js) |
| ✍️ **AI Event Writer** | Title, vibe keywords, tone | Description + Instagram / WhatsApp / LinkedIn captions | *"neon, heavy bass, free merch"* → full promo | [Create Event](client/src/pages/CreateEvent.jsx) | [`/api/ai/write`](server/routes/ai.js) |
| 🧠 **Feedback Insights** | Attendee reviews | Sentiment, themes, action items | 12 reviews → *"Mostly positive; fix the entry queue"* | [Club Dashboard](client/src/components/FeedbackInsights.jsx) | [`/api/ai/feedback`](server/routes/ai.js) |
| 🎁 **Campus Wrapped** | Your semester's activity | Persona, headline, shareable card | 24 events, mostly EDM → *"Bass Prophet"* | [Profile → Wrapped](client/src/pages/Wrapped.jsx) | [`/api/ai/wrapped`](server/routes/ai.js) |

> 💡 **Offline fallback:** if the server or the Gemini key isn't available, every feature falls back to a
> [built-in offline model](client/src/lib/ai.js), so the app never breaks. Each result is labelled **Gemini** or **Offline AI**.
> The server also automatically picks an available Gemini Flash model if the configured one is retired.

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🎨 Themes

<a href="docs/images/themes.png"><img src="docs/images/themes.png" alt="The six EventVerse themes" width="100%" /></a>

> Switch themes from the 🎨 icon in the top bar ([`ThemePicker.jsx`](client/src/components/ThemePicker.jsx)) or from **[Settings](client/src/pages/Settings.jsx) → Theme & Display**. Each theme
> re-skins the entire app — backgrounds, buttons, charts and tickets — with a live preview before applying.

<p align="center">
  <a href="docs/images/themes-thapar.jpg"><img src="docs/images/themes-thapar.jpg" alt="Theme picker with Thapar Maroon selected" width="45%" /></a>
</p>
<p align="center"><sub>The theme picker with the <b>Thapar Maroon</b> campus edition selected</sub></p>

**How it works:** every color is a CSS variable defined in [`client/src/index.css`](client/src/index.css) under
`[data-theme="..."]`. Switching themes only changes one attribute on the page, so it's instant — and adding
a new theme takes about 12 lines of CSS.

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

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

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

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

| Decision | 🛠️ How it's done | 💡 Why it matters |
|---|---|---|
| 🎯 **Server-authoritative ticketing** | RSVPs and check-ins run inside Firestore transactions on the Express server | Capacity and one-ticket-per-student hold even when hundreds of people RSVP at once |
| 🛡️ **Defense in depth** | The API checks Firebase ID tokens and the `clubAdmin` role; [`firestore.rules`](firestore.rules) checks again at the database | Even if one layer is bypassed, the other still blocks the request |
| 🔑 **Secrets stay on the server** | Gemini and Firebase Admin keys live only in [`server/.env`](server/.env.example) | Nobody can steal keys from the browser's developer tools |
| 🧯 **Graceful degradation** | Firebase, Gemini and the camera each have a working fallback | The app never breaks and is always demo-able |
| 📱 **Mobile-first** | Bottom tab bar, swipe-to-close sheets, notch-safe layouts | Most students open event links on their phones |
| 🎨 **Theme tokens** | Every color is a CSS variable switched by one `data-theme` attribute | Instant theme changes and easy new themes |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🗄️ Data Model

Cloud Firestore collections:

| Collection | 📌 Purpose | 🔑 Key fields | 👀 Who can read | ✏️ Who can write | ➕ Created when |
|---|---|---|---|---|---|
| 👤 [`users/{uid}`](firestore.rules) | A student's or admin's profile | `name`, `email`, `role` (`student` / `clubAdmin`), `interests`, `photoURL`, `createdAt` | Signed-in users | The user themselves (can't change their own role) | First sign-in |
| 🎉 [`events/{eventId}`](firestore.rules) | Everything about one event | `title`, `category`, `description`, `startsAt`, `venue`, `capacity`, `price`, `posterUrl`, `rsvpCount`, `checkedInCount`, `clubAdminId` | Everyone | Club admins | An admin publishes an event |
| 🎟️ [`tickets/{ticketId}`](firestore.rules) | One student's pass for one event | `eventId`, `eventTitle`, `userId`, `userName`, `status` (`valid` → `used`), `createdAt`, `checkedInAt` | The ticket's owner | Server only (Admin SDK) | A student taps RSVP |
| 🏛️ [`clubs/{clubId}`](firestore.rules) | A club's public page | Club profile details | Everyone | Club admins | A club is set up |

> Tickets can **only** be created by the server, which is what makes overbooking and fake tickets impossible.

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🔐 Security

| Layer | 🛡️ Protection | ⚙️ How | 🚫 Stops |
|---|---|---|---|
| 🔑 Authentication | [Firebase Auth](https://firebase.google.com/docs/auth) | Email/password and Google sign-in, verified ID tokens | Strangers using the API as someone else |
| 👮 Authorization | Role-based access | `student` / `clubAdmin` checked on pages, API and database | Students opening admin tools or scanning tickets |
| 🧱 Database | [`firestore.rules`](firestore.rules) | Users edit only their own data; tickets are server-only | Self-promotion to admin, fake tickets |
| 🔄 Consistency | [Firestore transactions](https://firebase.google.com/docs/firestore/manage-data/transactions) | Capacity and duplicate checks happen atomically | Overbooking and double tickets |
| 🪖 HTTP | [`helmet`](https://helmetjs.github.io) + strict [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) | Security headers; only the app's own origin is allowed | Clickjacking, cross-site requests |
| 🚦 Traffic | [`express-rate-limit`](https://www.npmjs.com/package/express-rate-limit) | 100 requests per minute per IP on every `/api` route | Spam and brute-force attempts |
| 🤫 Secrets | [`.gitignore`](.gitignore) | `.env` files and `serviceAccountKey.json` never reach GitHub | Leaked API keys |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🧰 Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css,nodejs,express,firebase,gcp,git,github,vercel&perline=13" alt="Tech stack icons" />
</p>

| Layer | Technology | 🏷️ Version | 🎯 Used for | 💡 Why this choice |
|---|---|---|---|---|
| 🖼️ UI | **[React](https://react.dev)** | 19 | Components and pages | Huge ecosystem, fast re-renders |
| ⚡ Build | **[Vite](https://vite.dev)** | 8 | Dev server and production builds | Near-instant reloads while coding |
| 🧭 Routing | **[React Router](https://reactrouter.com)** | 7 | 24 pages, protected routes | Standard routing for React apps |
| 🎨 Styling | **[Tailwind CSS](https://tailwindcss.com)** | 4 | Layout, theme tokens, responsive design | Fast styling, theming with CSS variables |
| 🎞️ Motion | **[Framer Motion](https://motion.dev)** | 14 | Animations, swipe gestures, bottom sheets | Smooth, app-like interactions |
| 🧩 UI helpers | [lucide-react](https://lucide.dev), [react-hot-toast](https://react-hot-toast.com) | 1 / 2 | Icons and toast notifications | Lightweight and clean |
| 🎟️ QR | [qrcode.react](https://www.npmjs.com/package/qrcode.react), [html5-qrcode](https://github.com/mebjas/html5-qrcode) | 4 / 2 | Generating and scanning QR passes | Works in the browser, no native app needed |
| ⚙️ Server | **[Node.js](https://nodejs.org) + [Express](https://expressjs.com)** | 20+ / 5 | REST API | Same language (JavaScript) on both sides |
| 🛡️ Security | [helmet](https://helmetjs.github.io), [cors](https://www.npmjs.com/package/cors), [express-rate-limit](https://www.npmjs.com/package/express-rate-limit) | 8 / 2 / 8 | Headers, origins, rate limits | Battle-tested Express middleware |
| 🔥 Data | **[Firebase Auth](https://firebase.google.com/docs/auth) + [Firestore](https://firebase.google.com/docs/firestore)** | 13 (client), 14 (admin) | Accounts, roles, events, tickets | Managed auth, real-time NoSQL database |
| 🤖 AI | **[Google Gemini API](https://ai.google.dev/gemini-api/docs)** | Flash models | Search, recommendations, writing, insights | Fast, generous free tier, JSON output |
| ☁️ Hosting | [Vercel](https://vercel.com) / [Render](https://render.com) / [Railway](https://railway.com) | — | Deploying client and server | Free tiers, GitHub integration |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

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

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🚀 Getting Started

### ✅ Prerequisites
- **[Node.js 20+](https://nodejs.org/en/download)** and [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
- *(Optional)* a [Firebase project](https://console.firebase.google.com) and a free [Gemini API key](https://aistudio.google.com/apikey)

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

| Variable | Required? | 📝 Example | 📍 Where to find it |
|---|:---:|---|---|
| `VITE_FIREBASE_API_KEY` | For real accounts | `AIzaSy...` | Firebase → Project settings → Your apps → Web |
| `VITE_FIREBASE_AUTH_DOMAIN` | For real accounts | `eventverse.firebaseapp.com` | 〃 |
| `VITE_FIREBASE_PROJECT_ID` | For real accounts | `eventverse` | 〃 |
| `VITE_FIREBASE_STORAGE_BUCKET` | Optional | `eventverse.appspot.com` | 〃 |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Optional | `1234567890` | 〃 |
| `VITE_FIREBASE_APP_ID` | For real accounts | `1:1234567890:web:abc123` | 〃 |

> Leave them empty to stay in **demo mode**.

</details>

<details>
<summary><b>📄 server/.env</b></summary>

| Variable | Required? | Default | 📝 Description | 📍 Where to get it |
|---|:---:|---|---|---|
| `PORT` | No | `5000` | Port the API listens on | — |
| `CLIENT_URL` | No | `http://localhost:5173` | The only website allowed to call the API (CORS) | Your Vercel URL in production |
| `FIREBASE_SERVICE_ACCOUNT` | For real tickets | `./serviceAccountKey.json` | Path to the Firebase Admin key | Firebase → Service accounts |
| `GEMINI_API_KEY` | For real AI | — | Turns on Gemini (otherwise offline AI is used) | Free from [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | No | `gemini-flash-latest` | Pin a model; auto-detected if unavailable | — |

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

| Role | How to sign in | 🔓 What you can try | 🔒 What's locked | ⏱️ Try this first |
|---|---|---|---|---|
| 🎓 **Student** | Choose **I'm a Student**, any email + 6+ character password | Feed, Vibe Search, RSVP, QR tickets, saved events, badges, profile, Wrapped | Dashboard, Create Event, Scanner | RSVP to an event and open your QR pass |
| 🧑‍💼 **Club Admin** | Choose **Club Admin**, any email + 6+ character password | Everything above + Create Event, AI Writer, Dashboard, Scanner, Live Ops | Nothing | Create an event and tap **Write with AI** |

> 📷 The scanner has a **Simulate scan** button, so you can test check-ins without a camera.

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🔥 Firebase Setup

1. Create a project in the [Firebase Console](https://console.firebase.google.com).
2. **[Authentication](https://firebase.google.com/docs/auth/web/start) → Sign-in method** → enable **[Email/Password](https://firebase.google.com/docs/auth/web/password-auth)** and **[Google](https://firebase.google.com/docs/auth/web/google-signin)**.
3. **[Firestore Database](https://firebase.google.com/docs/firestore/quickstart)** → create a database.
4. **[Project settings → Your apps → Web (`</>`)](https://firebase.google.com/docs/web/setup)** → copy the config into [`client/.env`](client/.env.example).
5. **[Project settings → Service accounts → Generate new private key](https://firebase.google.com/docs/admin/setup#initialize_the_sdk_in_non-google_environments)** → save as `server/serviceAccountKey.json`.
6. Paste [`firestore.rules`](firestore.rules) into **[Firestore → Rules](https://firebase.google.com/docs/firestore/security/get-started)** and publish.

> ⚠️ `.env` files and `serviceAccountKey.json` are git-ignored — never commit them.

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 📡 API Reference

All [`/api`](server/index.js) routes are rate-limited (100 requests/min per IP). Protected routes need
`Authorization: Bearer <Firebase ID token>` ([how to get one](https://firebase.google.com/docs/auth/admin/verify-id-tokens#retrieve_id_tokens_on_clients)), checked in [`middleware/auth.js`](server/middleware/auth.js).

| Method | Endpoint | Access | 📝 Description | 📥 Request body | 📤 Success response |
|---|---|---|---|---|---|
| `GET` | [`/api/health`](server/index.js) | 🌐 Public | Server, Firebase and AI status | — | `{ ok, firebase, ai }` |
| `POST` | [`/api/events`](server/routes/events.js) | 🧑‍💼 Club admin | Create an event | `title`, `startsAt`, `venue`, `capacity` (+ `category`, `description`, `price`, `posterUrl`) | `201` `{ id }` |
| `POST` | [`/api/events/:id/rsvp`](server/routes/events.js) | 🎓 Signed in | Claim a ticket (transactional, capacity-safe) | — | `201` `{ ticket }` |
| `POST` | [`/api/checkin`](server/routes/events.js) | 🧑‍💼 Club admin | Validate a scanned ticket | `ticketId`, `eventId` | `{ ok, message }` |
| `GET` | [`/api/ai/status`](server/routes/ai.js) | 🌐 Public | Whether Gemini is configured | — | `{ ready }` |
| `POST` | [`/api/ai/search`](server/routes/ai.js) | 🌐 Public | Natural-language query → filters | `query`, `today` | Filters |
| `POST` | [`/api/ai/recommend`](server/routes/ai.js) | 🌐 Public | Personalized picks with reasons | `interests`, `liked`, `events` | Ranked picks |
| `POST` | [`/api/ai/write`](server/routes/ai.js) | 🌐 Public | Event description + social captions | `title`, `category`, `venue`, `date`, `vibe`, `price`, `tone` | Description + captions |
| `POST` | [`/api/ai/feedback`](server/routes/ai.js) | 🌐 Public | Sentiment and insight summary | `eventTitle`, `feedback` | Sentiment, themes, actions |
| `POST` | [`/api/ai/wrapped`](server/routes/ai.js) | 🌐 Public | Wrapped persona and headline | `name`, `stats` | Persona + headline |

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

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## ☁️ Deployment

| Part | Platform | 🧭 Steps | 🔑 Environment variables | ✅ Result |
|---|---|---|---|---|
| 📱 Frontend | **[Vercel](https://vercel.com)** | Import the repo → set **Root Directory** to `client` → Deploy. [`client/vercel.json`](client/vercel.json) already handles page routing. | `VITE_FIREBASE_*` (optional) | A live `https://` link; works in demo mode right away |
| ⚙️ Backend | **[Render](https://render.com) / [Railway](https://railway.com)** | New web service → root `server` → start command `npm start` | `PORT`, `CLIENT_URL` (your Vercel URL), `FIREBASE_SERVICE_ACCOUNT`, `GEMINI_API_KEY` | A live API at `https://your-api/api/health` |
| 🔗 Connect | **[Vercel rewrites](https://vercel.com/docs/rewrites)** | Add an [`/api/*`](server/routes/events.js) rewrite in [`client/vercel.json`](client/vercel.json) pointing to the backend URL | — | The frontend's `/api` calls reach your server |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## ♿ Accessibility & Experience

| Feature | ⚙️ How | 👥 Who it helps |
|---|---|---|
| 🎞️ **Reduce motion** | A setting that calms every animation | People sensitive to motion |
| 🏷️ **Screen-reader labels** | `aria-label` on icon-only buttons | Blind and low-vision users |
| ⌨️ **Keyboard support** | **Esc** closes sheets and dialogs | Keyboard users |
| 📐 **Safe areas** | Layouts respect notches and home bars | Modern phone users |
| 📲 **Installable** | Web app manifest for Add to Home Screen | Anyone who wants an app-like experience |
| 🌗 **Dark-first themes** | Dark backgrounds with bright accent colors | Late-night browsing, less eye strain |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🗺️ Roadmap

| Status | Feature | 💡 Why it matters |
|:---:|---|---|
| ✅ Done | One-tap RSVP with QR passes and door scanner | The core of the app |
| ✅ Done | Club dashboard, Live Event Ops and CSV export | Gives clubs real control |
| ✅ Done | Five Gemini-powered AI features with offline fallback | Smarter discovery and promotion |
| ✅ Done | Six themes, including Thapar Maroon | Personality and campus pride |
| 🔜 Next | Move demo event data fully into Firestore with real-time updates | Real events from real clubs |
| 🔜 Next | Event poster uploads (Cloudinary / Firebase Storage) | Clubs can use their own artwork |
| 🔜 Next | Push notifications for reminders and club broadcasts | Fewer missed events |
| 💭 Later | Waitlists and paid tickets | Support sold-out and ticketed events |
| 💭 Later | React Native mobile app | A true app-store experience |
| 💭 Later | Pilot with student clubs at Thapar Institute of Engineering & Technology | Real users, real feedback |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 📚 What I Learned

| Area | 📚 What I learned | 📍 Where in the code |
|---|---|---|
| 🧩 Components | Turning design mockups into a reusable, themeable component system | [`client/src/components/`](client/src/components) |
| 🔐 Auth | Role-based auth and protected routes across client, API and database | [`AuthContext.jsx`](client/src/context/AuthContext.jsx), [`middleware/auth.js`](server/middleware/auth.js), [`firestore.rules`](firestore.rules) |
| 🔄 Data | Using transactions so ticketing stays correct when many people act at once | [`server/routes/events.js`](server/routes/events.js) |
| 🤖 AI | Integrating an LLM safely: server-side keys, structured outputs, offline fallbacks | [`server/lib/gemini.js`](server/lib/gemini.js), [`client/src/lib/ai.js`](client/src/lib/ai.js) |
| 📱 Mobile UX | Gestures, bottom sheets and safe areas | [`Sheet.jsx`](client/src/components/Sheet.jsx), [`BottomNav.jsx`](client/src/components/BottomNav.jsx) |
| 🎨 Theming | Building 6 themes from CSS variables | [`client/src/index.css`](client/src/index.css), [`lib/themes.js`](client/src/lib/themes.js) |

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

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

Yes. Copy one of the `[data-theme="..."]` blocks in [`client/src/index.css`](client/src/index.css), change the colors, and add an
entry to [`client/src/lib/themes.js`](client/src/lib/themes.js).
</details>

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 🤝 Contributing

Feedback and ideas are welcome — start a [discussion in Issues](https://github.com/Am-berneal/eventverse/issues).

1. 🍴 [Fork the repository](https://github.com/Am-berneal/eventverse/fork)
2. 🌿 Create a branch: `git checkout -b feature/my-idea`
3. 💾 Commit your changes: `git commit -m "Add my idea"`
4. 🚀 Push and open a [Pull Request](https://github.com/Am-berneal/eventverse/pulls)

Found a bug? [Open an issue](https://github.com/Am-berneal/eventverse/issues).

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

## 👤 Author

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://github.com/Am-berneal/eventverse"><img src="docs/images/logo.png" width="72" alt="EventVerse logo" /></a>
    </td>
    <td>
      <b>Amberneal Singh</b><br/>
      B.E. Computer Engineering (Class of 2028)<br/>
      <a href="https://www.thapar.edu">Thapar Institute of Engineering &amp; Technology</a>, Patiala<br/><br/>
      <a href="https://github.com/Am-berneal"><img src="https://img.shields.io/badge/GitHub-Am--berneal-181717?style=flat&logo=github" alt="GitHub" /></a>
      <a href="https://www.linkedin.com/in/YOUR-LINKEDIN/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&logo=linkedin" alt="LinkedIn" /></a>
    </td>
  </tr>
</table>

Designed and built with 💜 at [Thapar](https://www.thapar.edu) — *for students, by a student.*

<p align="right"><a href="#-table-of-contents">⬆️ Back to top</a></p>

---

<div align="center">

### ⭐ If you found this project interesting, consider [giving it a star](https://github.com/Am-berneal/eventverse)!

<sub>EventVerse · Discover. RSVP. Walk in.</sub>

</div>
