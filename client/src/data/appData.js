// Demo data for the inner screens (Explore, Event Details, Tickets, Clubs, Dashboard, Profile).
// Replace with Firestore queries once your database has real events.
import { events as homeEvents } from "./mockData";

const img = (seed, w = 800, h = 500) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const me = {
  name: "Amberneal Singh",
  firstName: "Amberneal",
  email: "asingh46_be24@thapar.edu",
  studentId: "asingh46_be24",
  major: "Computer Engineering",
  year: "Class of 2028",
  college: "Thapar Institute of Engineering & Technology",
  avatar: null, // initials avatar until you upload a photo
  plan: "PRO",
  tags: [
    { text: "Campus VIP", tone: "brand" },
    { text: "Basshead", tone: "hot" },
    { text: "Hackathon Regular", tone: "muted" },
  ],
  stats: { events: 24, eventsThisMonth: 4, clubs: 12, streakWeeks: 5 },
  interests: [
    { text: "⚡ EDM & Raves", tone: "brand" },
    { text: "💻 Hackathons" },
    { text: "🎬 Indie Cinema" },
    { text: "🥏 Sunset Spikeball", tone: "neon" },
    { text: "🎤 Standup Comedy" },
    { text: "🎹 Modular Synthesis", tone: "hot" },
    { text: "🍕 Free Food Radar" },
  ],
  badges: [
    { title: "First RSVP", sub: "Genesis Pioneer", date: "Sep '24", rarity: "Rare", icon: "ticket", tone: "neon" },
    { title: "Fest Hopper", sub: "5 Raves attended", date: "Oct '24", rarity: "Epic", icon: "landmark", tone: "brand" },
    { title: "Tech Explorer", sub: "Midnight Hack champ", date: "Nov '24", rarity: "Special", icon: "cpu", tone: "neon" },
    { title: "Night Owl", sub: "Scanned past 2 AM", date: "Jan '25", rarity: "Night", icon: "moon", tone: "hot" },
  ],
  quest: { title: "Campus Connector", sub: "Invite 2 more dorm mates to unlock VIP lounge passes", done: 3, total: 5 },
};

// ───────── Events ─────────
export const exploreEvents = [
  {
    id: "solar-rave",
    title: "Solar Rave '25: Neon Quad Takeover",
    genre: "EDM",
    genreLong: "EDM / DJ Set",
    category: "music",
    dateLabel: "Fri, Oct 24 • 10 PM",
    longDate: "Friday, Oct 24, 2025",
    timeRange: "10:00 PM – 2:00 AM PDT (4 hrs)",
    doors: "Doors 9:30 PM",
    venue: "Memorial Quad",
    venueLong: "Memorial Quad Main Stage",
    address: "450 Jane Stanford Way, Stanford",
    distance: "0.4 miles away",
    gate: "Gate B • Express Lane",
    clubId: "sound-lab",
    price: 0,
    capacity: 100,
    claimed: 86,
    ageLimit: "18+ only",
    official: "Official Campus Rave",
    image: img("solar-rave"),
    when: "week",
    about: [
      "Get ready for campus's biggest fall opener! Solar Rave returns to take over the historic Memorial Quad with 4 hours of high-octane bass drops, cutting-edge UV laser mapping, and an underground silent disco second stage.",
      "Curated live sets featuring resident student producers and special guest DJs. Free UV-reactive neon merch handed out to the first 200 through the security gates.",
    ],
    perks: ["🥤 Free Red Bull & Water", "🪪 Student ID Required", "👕 Neon / Cyberpunk Fits", "🔊 Earplugs Provided Free"],
  },
  {
    id: "midnight-hack",
    title: "Midnight Hack '24: Agentic AI",
    genre: "HACK",
    genreLong: "Hackathon",
    category: "tech",
    dateLabel: "Sat, Oct 25 • 8 PM",
    venue: "Gates CS Bldg",
    venueLong: "Gates CS Lab 04",
    clubId: "acm",
    price: 0,
    capacity: 120,
    claimed: 78,
    image: img("midnight-hack"),
    when: "weekend",
  },
  {
    id: "drone-derby",
    title: "Stanford Drone Derby Cup",
    genre: "TECH",
    category: "tech",
    dateLabel: "Thu, Oct 30 • 6 PM",
    venue: "Arrillaga Field",
    clubId: "robotics",
    price: 0,
    extra: "Free Boba",
    capacity: 150,
    claimed: 84,
    image: img("drone-race"),
    when: "week",
  },
  {
    id: "blade-runner",
    title: "35mm Midnight: Blade Runner",
    genre: "FILM",
    category: "film",
    dateLabel: "Fri, Oct 31 • 9 PM",
    venue: "Annenberg Hall",
    clubId: "film",
    price: 5,
    capacity: 80,
    claimed: 42,
    image: img("cinema-night"),
    when: "weekend",
  },
  {
    id: "spikeball-open",
    title: "Quad Sunset Spikeball Open",
    genre: "SPORTS",
    category: "sports",
    dateLabel: "Sun, Nov 2 • 3 PM",
    venue: "Wilbur Field",
    clubId: "outdoor",
    price: 0,
    capacity: 128,
    claimed: 120,
    image: img("spikeball"),
    when: "next",
  },
  {
    id: "coho-laughs",
    title: "CoHo Underground Laughs",
    genre: "COMEDY",
    category: "comedy",
    dateLabel: "Wed, Nov 5 • 8 PM",
    venue: "The CoHo Cafe",
    clubId: "improv",
    price: 0,
    capacity: 70,
    claimed: 65,
    image: img("comedy-mic"),
    when: "next",
  },
];

export const genres = [
  { id: "all", label: "All" },
  { id: "tech", label: "Tech 💻" },
  { id: "music", label: "Music 🎧" },
  { id: "film", label: "Film 🎬" },
  { id: "sports", label: "Sports ⚡" },
  { id: "comedy", label: "Comedy 🎤" },
];

// Works for both Explore events and the Home page events
// Club-dashboard events (and ones you published on this device) also get a full event page
function fromDashboard(id) {
  let mine = [];
  try { mine = JSON.parse(localStorage.getItem("ev-my-events")) || []; } catch { /* storage unavailable */ }
  const e = [...mine, ...dashboard.events].find((x) => x.id === id);
  if (!e) return null;
  return withDefaults({
    id: e.id,
    title: e.title,
    genre: (e.category || "event").toUpperCase(),
    category: e.category,
    dateLabel: e.when,
    venue: e.venue,
    price: 0,
    image: e.image,
    capacity: e.capacity,
    claimed: e.rsvps,
    clubId: "sound-lab",
  });
}

export function getEvent(id) {
  const full = exploreEvents.find((e) => e.id === id);
  if (full) return withDefaults(full);

  const h = homeEvents.find((e) => e.id === id);
  if (!h) return fromDashboard(id);
  return withDefaults({
    id: h.id,
    title: h.title,
    genre: h.category.toUpperCase(),
    genreLong: h.tag.text,
    category: h.category,
    dateLabel: h.when,
    venue: h.venue,
    price: h.price.includes("$") ? Number(h.price.replace("$", "")) : 0,
    image: h.image,
    clubName: h.club,
  });
}

function withDefaults(e) {
  return {
    genreLong: e.genre,
    longDate: e.dateLabel,
    timeRange: e.dateLabel,
    doors: "Doors open 30 min early",
    venueLong: e.venue,
    address: "Main Campus",
    distance: "On campus",
    gate: "Main Gate",
    capacity: 100,
    claimed: 50,
    ageLimit: "All students",
    official: "Verified Campus Event",
    about: [
      "One of the most-loved events on campus this term. Grab your pass early — spots go fast, and your QR ticket is all you need at the door.",
    ],
    perks: ["🪪 Student ID Required", "📱 QR Entry"],
    ...e,
  };
}

// ───────── Clubs ─────────
export const popularClubs = [
  { id: "sound-lab", name: "Sound Lab", fans: "4.2k", logo: img("soundlab-logo", 200, 200), following: true },
  { id: "acm", name: "ACM Tech", fans: "3.1k", logo: img("acm-logo", 200, 200) },
  { id: "solar-crew", name: "Solar Crew", fans: "2.8k", logo: img("solar-logo", 200, 200) },
  { id: "film", name: "Film Society", fans: "1.9k", logo: img("film-logo", 200, 200) },
];

const soundLab = {
  id: "sound-lab",
  name: "Stanford Sound Lab",
  short: "Sound Lab",
  dept: "Stanford University • Dept of Music & CS",
  bio: "Campus-wide electronic music, live synthesis & visual arts collective. Hosting quarterly raves, modular synth workshops, and underground quad takeovers. ⚡ All majors welcome.",
  tags: ["Electronic Music", "Live Sound", "Modular Synths"],
  rating: "4.9 Campus Vibe",
  stats: { events: 48, members: "4.2k", dancers: "18.5k" },
  banner: img("soundlab-banner", 1200, 500),
  logo: img("soundlab-logo", 200, 200),
  pastCount: 45,
  leaders: { names: "Aarav Patel & Maya Chen", role: "Co-Presidents • EE & Symbolic Systems", term: "2024-25 Board" },
  upcoming: [
    {
      id: "solar-rave",
      title: "Solar Rave '25: Neon Quad Takeover",
      when: "Oct 24 • 10:00 PM",
      venue: "Memorial Quad Plaza • Live Outdoor Stage",
      badges: [{ text: "Free Entry", tone: "neon" }, { text: "14 spots left", tone: "hot" }],
      cta: "Claim Pass",
      going: 86,
      image: img("solar-rave"),
    },
    {
      id: "synth-jam",
      title: "Modular Synth & Live Ableton Jam",
      when: "Nov 12 • 7:30 PM",
      venue: "CCRMA Stage • The Knoll Studio B",
      badges: [{ text: "Workshop", tone: "neon" }, { text: "32 spots left", tone: "dark" }],
      cta: "RSVP Free",
      note: "Bring your own headphones & laptop",
      image: img("synth-studio"),
    },
    {
      id: "bass-fest",
      title: "Underground Bass Fest: Winter Opener",
      when: "Dec 5 • 9:00 PM",
      venue: "Meyer Green • Multi-Speaker Sound Array",
      badges: [{ text: "$5 Early Pass", tone: "brand" }],
      cta: "Get Pass",
      note: "Tier 1 selling fast",
      image: img("bass-fest"),
    },
  ],
};

export function getClub(id) {
  if (id === "sound-lab") return soundLab;
  const p = popularClubs.find((c) => c.id === id);
  // Other clubs reuse Sound Lab's layout with their own name until real data exists
  return { ...soundLab, id, name: p?.name || "Campus Club", short: p?.name || "Club", logo: p?.logo || soundLab.logo };
}

// ───────── Tickets ─────────
export const tickets = [
  {
    id: "EV-98240-SR25",
    eventId: "solar-rave",
    title: "Solar Rave '25: Quad Takeover",
    label: "Confirmed Pass",
    tone: "neon",
    tag: "Rave",
    when: "Fri, Oct 24 • 10:00 PM",
    where: "Memorial Quad • Gate B",
    lane: "Gate B Fast-Lane",
    seat: "Row GA • #0482",
    image: img("solar-rave", 300, 300),
    status: "upcoming",
  },
  {
    id: "EV-11204-MH24",
    eventId: "midnight-hack",
    title: "Midnight Hack '24: Agentic AI",
    label: "VIP Dev Badge",
    tone: "brand",
    tag: "Hack",
    when: "Sat, Oct 25 • 8:00 PM",
    where: "Gates CS Lab 04 • Booth 12",
    lane: "All-Access Hack Pass",
    seat: "Table #04",
    image: img("midnight-hack", 300, 300),
    status: "upcoming",
  },
  { id: "EV-77012", eventId: "coho-laughs", title: "CoHo Underground Laughs", label: "Attended", tone: "muted", tag: "Comedy", when: "Sep 28 • 8:00 PM", where: "The CoHo Cafe", lane: "General", seat: "Open seating", image: img("comedy-mic", 300, 300), status: "past" },
  { id: "EV-65120", eventId: "blade-runner", title: "35mm Midnight: Alien", label: "Attended", tone: "muted", tag: "Film", when: "Sep 20 • 9:00 PM", where: "Annenberg Hall", lane: "General", seat: "Row F • #12", image: img("cinema-night", 300, 300), status: "past" },
  { id: "EV-54008", eventId: "drone-derby", title: "Spring Drone Derby", label: "Attended", tone: "muted", tag: "Tech", when: "Sep 12 • 6:00 PM", where: "Arrillaga Field", lane: "General", seat: "Stands", image: img("drone-race", 300, 300), status: "past" },
  { id: "EV-41990", eventId: "spikeball-open", title: "Welcome Week Spikeball", label: "Attended", tone: "muted", tag: "Sports", when: "Sep 5 • 3:00 PM", where: "Wilbur Field", lane: "Player", seat: "Team 7", image: img("spikeball", 300, 300), status: "past" },
];

// ───────── Club admin dashboard ─────────
export const dashboard = {
  club: "Stanford Sound Lab",
  affiliation: "Admin Portal • ASES Affiliated",
  term: "Fall Quarter 2025",
  stats: [
    { label: "Total Events", value: "48", delta: "+12% term", icon: "calendar" },
    { label: "Total RSVPs", value: "4,280", delta: "+28.4% surge", icon: "ticket" },
    { label: "Turnout Rate", value: "94.2%", delta: "QR Checked", icon: "scan" },
    { label: "Upcoming", value: "3", delta: "1 Live Tonight", icon: "radio" },
  ],
  // daily RSVPs for the last 30 days
  rsvpSeries: [12, 15, 14, 18, 22, 20, 25, 24, 28, 31, 30, 34, 33, 38, 42, 40, 39, 44, 52, 58, 55, 50, 48, 56, 63, 70, 66, 74, 85, 96],
  // days = days from today (negative = past); category feeds the dashboard filter sheet
  events: [
    { id: "solar-rave", title: "Solar Rave '25: Quad Takeover", when: "Tonight, Oct 24 • 10:00 PM", venue: "Engineering Quad Stage", rsvps: 86, capacity: 100, live: true, chips: ["14 VIPs", "Selling Fast"], image: img("solar-rave", 300, 300), status: "active", category: "rave", days: 0 },
    { id: "synth-jam", title: "Modular Synth & Ableton Jam", when: "Nov 02 • 6:30 PM", venue: "Braun Music Center 104", rsvps: 32, capacity: 50, chips: ["Hands-on Lab"], image: img("synth-studio", 300, 300), status: "active", category: "music", days: 5 },
    { id: "bass-fest", title: "Underground Bass Fest", when: "Nov 15 • 9:00 PM", venue: "Basement Venue CoHo", rsvps: 142, capacity: 200, chips: ["Tier 2 Open"], image: img("bass-fest", 300, 300), status: "active", category: "rave", days: 18 },
    { id: "midnight-hack", title: "Midnight Hack '26: Agentic AI", when: "Nov 08 • 11:00 PM", venue: "Huang Engineering Center", rsvps: 118, capacity: 120, chips: ["AI Track"], image: img("midnight-hack", 300, 300), status: "active", category: "hack", days: 11 },
    { id: "winter-ball", title: "Winter Synthwave Ball", when: "Dec 12 • 8:00 PM", venue: "TBD", rsvps: 0, capacity: 300, chips: ["Draft"], image: img("winter-ball", 300, 300), status: "draft", category: "social", days: 45 },
    { id: "speaker-dj", title: "Speaker Series: Producing for Film", when: "Dec 03 • 6:00 PM", venue: "CCRMA Stage", rsvps: 0, capacity: 80, chips: ["Draft"], image: img("speaker-series", 300, 300), status: "draft", category: "speaker", days: 36 },
    { id: "bassline", title: "Bassline Sanctuary", when: "Sep 28 • 9:00 PM", venue: "Old Union Lawn", rsvps: 240, capacity: 250, chips: ["4.9 ★"], image: img("vault-bassline", 300, 300), status: "past", category: "rave", days: -29 },
    { id: "patch-jam", title: "Patch Jam & Dive", when: "Oct 12 • 7:00 PM", venue: "CCRMA Courtyard", rsvps: 94, capacity: 100, chips: ["5.0 ★"], image: img("vault-patch-jam", 300, 300), status: "past", category: "design", days: -15 },
  ],
};
