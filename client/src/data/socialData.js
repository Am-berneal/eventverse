// Demo data for Notifications, Campuses, Badges and Who's Going.
// Swap for Firestore collections (notifications, campuses, badges, attendees) later.
const img = (seed, w = 200, h = 200) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const ago = (mins) => Date.now() - mins * 60000;

/* ───────── Notifications ───────── */
// type: tickets | clubs | drops | system
export const seedNotifications = [
  {
    id: "n1", type: "tickets", at: ago(12), unread: true, icon: "ticket", tone: "brand",
    title: "Your pass for Solar Rave '25 is ready",
    body: "Gate B opens at 10:00 PM. Have your student ID ready for fast entry scan.",
    tag: "Fast Pass Verified", action: { label: "View QR", to: "/tickets/EV-98240-SR25" },
  },
  {
    id: "n2", type: "tickets", at: ago(48), unread: true, icon: "alarm", tone: "hot",
    title: "Doors open in 1 hour — Gate B",
    body: "Stanford Sound Lab live set starting promptly at Memorial Quad. Ear protection available.",
    to: "/events/solar-rave",
  },
  {
    id: "n3", type: "drops", at: ago(120), unread: true, icon: "flame", tone: "neon",
    title: "Midnight Hack is 90% full",
    body: "12 builder passes remaining at Gates CS Lab 04. Grab yours before it sells out.",
    to: "/events/midnight-hack",
  },
  {
    id: "n4", type: "clubs", at: ago(60 * 20), unread: true, icon: "audio", tone: "muted",
    title: "Sound Lab posted a new event",
    body: "Solar Rave '25 Afterparty • CoHo Underground • RSVP now before passes run out.",
    thumb: img("afterparty", 160, 160), to: "/clubs/sound-lab",
  },
  {
    id: "n5", type: "system", at: ago(60 * 26), unread: false, icon: "check", tone: "muted",
    title: "Your RSVP was confirmed",
    body: "You're registered for Founders Fireside • Alumni Center. Added to your calendar.",
    to: "/tickets",
  },
  {
    id: "n6", type: "drops", at: ago(60 * 24 * 3), unread: false, icon: "zap", tone: "neon",
    title: "Campus Drop Claimed",
    body: "You claimed 1× Free Midnight Boba voucher at Tresidder Union. Stored in your ticket wallet.",
    to: "/tickets",
  },
];

/* ───────── Campuses ───────── */
export const campuses = [
  { id: "thapar", short: "TIET", label: "Thapar University", name: "Thapar Institute of Engineering & Technology", city: "Patiala, Punjab", hub: "North India Hub", active: "8.6k", lat: 30.3564, lng: 76.3647, tone: "bg-brand text-white" },
  { id: "stanford", short: "SU", name: "Stanford University", city: "Palo Alto, CA", hub: "Bay Area Hub", active: "14.2k", lat: 37.4275, lng: -122.1697, tone: "bg-surface-2 text-brand-soft" },
  { id: "berkeley", short: "UCB", name: "UC Berkeley", city: "Berkeley, CA", active: "3.4k", lat: 37.8719, lng: -122.2585, tone: "bg-surface-2 text-brand-soft" },
  { id: "usc", short: "USC", name: "USC (Univ. of Southern CA)", city: "Los Angeles, CA", active: "2.8k", lat: 34.0224, lng: -118.2851, tone: "bg-hot/20 text-hot" },
  { id: "ucla", short: "UCLA", name: "UCLA (Univ. of California LA)", city: "Westwood, CA", active: "4.1k", lat: 34.0689, lng: -118.4452, tone: "bg-brand/30 text-brand-soft" },
  { id: "sjsu", short: "SJSU", name: "San Jose State University", city: "San Jose, CA", active: "1.9k", lat: 37.3352, lng: -121.8811, tone: "bg-surface-2 text-white" },
  { id: "mit", short: "MIT", name: "MIT (Massachusetts Inst of Technology)", city: "Cambridge, MA", active: "890", lat: 42.3601, lng: -71.0942, tone: "bg-neon/20 text-neon" },
  { id: "nyu", short: "NYU", name: "New York University", city: "New York, NY", active: "5.6k", lat: 40.7295, lng: -73.9965, tone: "bg-brand/40 text-white" },
  { id: "iitb", short: "IITB", name: "IIT Bombay", city: "Mumbai, MH", active: "6.3k", lat: 19.1334, lng: 72.9133, tone: "bg-hot/20 text-hot" },
  { id: "iitd", short: "IITD", name: "IIT Delhi", city: "New Delhi, DL", active: "5.1k", lat: 28.5450, lng: 77.1926, tone: "bg-neon/20 text-neon" },
  { id: "bits", short: "BITS", name: "BITS Pilani", city: "Pilani, RJ", active: "3.7k", lat: 28.3639, lng: 75.5870, tone: "bg-surface-2 text-brand-soft" },
];

/* ───────── Badges ───────── */
// rarity: Common | Rare | Epic | Special | Legendary
export const allBadges = [
  { id: "solar-pioneer", emoji: "☀️⚡", name: "Solar Pioneer", rarity: "Legendary", top: "Top 1%", unlocked: "Oct 12, 2024", by: "Campus Chapter", desc: "You were one of the first 50 students to RSVP and scan through Gate B at Solar Rave '25. A true nocturnal trailblazer.", reward: "+150 Campus Karma • Early Gate Access Pass" },
  { id: "first-rsvp", emoji: "🎟️", name: "First RSVP", rarity: "Rare", unlocked: "Sep 2, 2024", desc: "Your very first RSVP on EventVerse. Genesis pioneer energy.", reward: "+25 Campus Karma" },
  { id: "fest-hopper", emoji: "🎪", name: "Fest Hopper", rarity: "Epic", unlocked: "Oct 20, 2024", desc: "Attended 5 raves or festivals in a single term.", reward: "+80 Campus Karma" },
  { id: "tech-explorer", emoji: "💻", name: "Tech Explorer", rarity: "Special", unlocked: "Nov 9, 2024", desc: "Shipped a project at Midnight Hack and survived till sunrise.", reward: "+60 Campus Karma" },
  { id: "night-owl", emoji: "🦉", name: "Night Owl", rarity: "Epic", unlocked: "Jan 18, 2025", desc: "Scanned into an event after 2 AM. Sleep is optional.", reward: "+70 Campus Karma" },
  { id: "club-hopper", emoji: "🧭", name: "Club Hopper", rarity: "Rare", unlocked: "Feb 3, 2025", desc: "Followed 10 different clubs.", reward: "+30 Campus Karma" },
  { id: "front-row", emoji: "🔊", name: "Front Row", rarity: "Rare", unlocked: "Mar 14, 2025", desc: "First 10 through the gate at any event.", reward: "+40 Campus Karma" },
  { id: "streak-5", emoji: "🔥", name: "Weekend Warrior", rarity: "Epic", unlocked: "Apr 6, 2025", desc: "Hit a 5-week event streak.", reward: "+90 Campus Karma" },
  { id: "connector", emoji: "🤝", name: "Campus Connector", rarity: "Special", progress: [3, 5], hint: "Invite 2 more dorm mates to unlock VIP lounge passes", desc: "Bring 5 friends onto EventVerse.", reward: "VIP Lounge Pass" },
  { id: "sunrise", emoji: "🌅", name: "Sunrise Survivor", rarity: "Epic", progress: [1, 3], hint: "Stay till 5 AM at 3 events", desc: "Witness 3 sunrises at campus events.", reward: "+100 Campus Karma" },
  { id: "host", emoji: "🎤", name: "First Host", rarity: "Rare", progress: [0, 1], hint: "Host your first event as a club admin", desc: "Publish your first event on EventVerse.", reward: "Organizer badge on profile" },
  { id: "foodie", emoji: "🍕", name: "Free Food Radar", rarity: "Common", progress: [7, 10], hint: "Claim 3 more free food drops", desc: "Claim 10 free food drops.", reward: "+20 Campus Karma" },
  { id: "cinephile", emoji: "🎬", name: "Cinephile", rarity: "Rare", progress: [2, 5], hint: "Watch 3 more campus screenings", desc: "Attend 5 film screenings.", reward: "+40 Campus Karma" },
  { id: "athlete", emoji: "🏅", name: "Quad Athlete", rarity: "Common", progress: [1, 4], hint: "Join 3 more sports events", desc: "Play in 4 campus sports events.", reward: "+20 Campus Karma" },
  { id: "global", emoji: "🌍", name: "Campus Tourist", rarity: "Legendary", progress: [0, 3], hint: "Attend events at 3 different campuses", desc: "Party across campuses.", reward: "Legendary profile frame" },
  { id: "verse", emoji: "🤖", name: "Verse Bestie", rarity: "Common", progress: [4, 10], hint: "Ask Verse 6 more questions", desc: "Chat with Verse 10 times.", reward: "Custom Verse greeting" },
];
export const TOTAL_BADGES = 24; // includes hidden/secret badges not listed

/* ───────── Who's going ───────── */
const p = (seed) => img(`person-${seed}`, 120, 120);
export const friendsGoing = [
  { id: "f1", name: "Aarav K.", photo: p("aarav"), ring: "neon" },
  { id: "f2", name: "Maya S.", photo: p("maya"), ring: "brand" },
  { id: "f3", name: "Leo Chen", photo: p("leo"), ring: "neon" },
  { id: "f4", name: "Zoe V.", photo: p("zoe"), ring: "neon" },
  { id: "f5", name: "Samir P.", photo: p("samir"), ring: "brand" },
];

const first = ["Maya", "Kavya", "Jordan", "Elena", "Marcus", "Liam", "Ananya", "Rohan", "Sofia", "Ethan", "Isha", "Noah", "Priya", "Aiden", "Zara", "Kabir", "Chloe", "Arjun", "Nina", "Dev"];
const last = ["Patel", "Deshmukh", "Lee", "Rostova", "Vance", "Nguyen", "Iyer", "Mehta", "Garcia", "Brooks", "Verma", "Kim", "Sharma", "Clarke", "Khan", "Singh", "Martin", "Rao", "Lopez", "Shah"];
const majors = ["Symbolic Systems", "Computer Science", "Product Design", "Music & Tech", "Electrical Eng", "Management Science", "Economics", "Film & Media", "Mechanical Eng", "Psychology"];
const clubsList = ["Sound Lab", "ASES Chapter", "Stanford EDM", "ACM Tech", "Film Society", "Robotics Guild"];

// 86 attendees, deterministic so the list is stable between visits
export const attendees = Array.from({ length: 86 }, (_, i) => {
  const year = 25 + (i % 4);
  const shared = i % 3 === 0 ? clubsList[i % clubsList.length] : null;
  const mutual = shared ? null : (i * 7) % 5;
  return {
    id: `a${i}`,
    name: `${first[i % 20]} ${last[(i * 3 + 1) % 20]}`,
    major: majors[i % majors.length],
    year: `'${year}`,
    photo: p(`att-${i}`),
    online: i % 2 === 0,
    tag: i === 0 ? "Admin" : i === 1 ? "VIP" : i === 3 ? "DJ Set" : null,
    shared,
    mutual,
    following: i === 1 || i === 4,
  };
});
