// Client for the /api/ai/* routes.
// Every function tries Gemini (via your Express server) first. If the server
// isn't running or has no GEMINI_API_KEY, it falls back to a small offline
// version, so the features always work in demos.
// Each result includes `source: "gemini" | "offline"`.
import { api } from "./api";

async function withFallback(path, body, offline) {
  try {
    const data = await api(`/ai/${path}`, { method: "POST", body });
    return { ...data, source: "gemini" };
  } catch {
    await new Promise((r) => setTimeout(r, 450)); // feel like "thinking"
    return { ...offline(body), source: "offline" };
  }
}

/* ────────── helpers for the offline versions ────────── */
const CATS = {
  tech: ["tech", "hack", "hackathon", "code", "coding", "ai", "robot", "drone", "startup", "dev"],
  music: ["music", "edm", "rave", "dj", "party", "dance", "bass", "concert", "gig", "synth", "cultural"],
  film: ["film", "movie", "cinema", "screening", "35mm"],
  sports: ["sport", "sports", "spikeball", "game", "match", "run", "outdoor"],
  comedy: ["comedy", "standup", "stand-up", "laugh", "funny", "improv", "open mic"],
};
const STOP = new Set("a an the and or for to of in on at me my i want find show something stuff thing things event events any some free tonight today weekend this next week near".split(" "));
const words = (t) => t.toLowerCase().match(/[a-z0-9']+/g) || [];
const catOf = (text) => Object.entries(CATS).find(([, ks]) => ks.some((k) => text.toLowerCase().includes(k)))?.[0];
const catLabel = { tech: "tech", music: "music & party", film: "film", sports: "sports", comedy: "comedy" };

const interestToCat = (i) => catOf(i.replace(/[^\w\s]/g, " ")) || null;

/* ────────── 1. Vibe Search ────────── */
export const aiSearch = (query) =>
  withFallback("search", { query, today: new Date().toDateString() }, ({ query: q }) => {
    const t = q.toLowerCase();
    const category = catOf(t) || "all";
    const when = /tonight|today/.test(t) ? "today" : /weekend|saturday|sunday/.test(t) ? "weekend" : /next week/.test(t) ? "next" : /this week|soon/.test(t) ? "week" : "any";
    const freeOnly = /free|no cost|broke|\$0/.test(t);
    const catWords = new Set(Object.values(CATS).flat());
    const keywords = words(t).filter((w) => !STOP.has(w) && !catWords.has(w) && w.length > 2).slice(0, 3);
    const summary = [
      freeOnly && "Free",
      category !== "all" ? catLabel[category] : "all",
      "events",
      when === "today" ? "today" : when === "weekend" ? "this weekend" : when === "week" ? "this week" : when === "next" ? "next week" : "",
      keywords.length ? `matching "${keywords.join(" ")}"` : "",
    ].filter(Boolean).join(" ");
    return { category, when, freeOnly, keywords, summary: summary[0].toUpperCase() + summary.slice(1) };
  });

/* ────────── 2. Picked For You ────────── */
export const aiRecommend = ({ interests, liked = [], events }) =>
  withFallback("recommend", { interests, liked, events }, () => {
    const prefs = interests.map((i) => ({ label: i.replace(/^[^\w]+/, "").trim(), cat: interestToCat(i) })).filter((p) => p.cat);
    const scored = events.map((e) => {
      const hit = prefs.find((p) => p.cat === e.category);
      const score = (hit ? 3 : 0) + (liked.includes(e.id) ? 2 : 0) + (e.price === 0 ? 0.5 : 0) + e.claimed / e.capacity;
      return { e, hit, score };
    });
    return {
      picks: scored.sort((a, b) => b.score - a.score).slice(0, 3).map(({ e, hit }) => ({
        id: e.id,
        reason: hit ? `Because you're into ${hit.label}` : e.price === 0 ? "Because it's free and filling fast" : "Because it's trending on campus",
      })),
    };
  });

/* ────────── 3. Ask Verse chat ────────── */
export const aiChat = ({ messages, events, user }) =>
  withFallback("chat", { messages, events, user }, () => {
    const q = messages.at(-1)?.text.toLowerCase() || "";
    const name = user?.split(" ")[0] || "bestie";
    let list = events;
    const cat = catOf(q);
    if (cat) list = list.filter((e) => e.category === cat);
    if (/free|broke|cheap/.test(q)) list = list.filter((e) => e.price === 0);
    if (/tonight|today|now/.test(q)) list = list.filter((e) => e.when === "week" || e.when === "today");
    if (/weekend/.test(q)) list = list.filter((e) => e.when === "weekend");
    const picks = list.slice(0, 3);

    let reply;
    if (/^(hi|hey|hello|yo|sup)\b/.test(q)) reply = `Hey ${name}! 👋 I'm Verse. Ask me what's on tonight, free events, or something to do this weekend.`;
    else if (/ticket|pass|qr/.test(q)) reply = "Your passes live in the Tickets tab 🎟️ Tap any pass to open its QR — brighten your screen at the gate for a faster scan.";
    else if (/host|create|organi[sz]e/.test(q)) reply = "To host an event, log in with a Club Admin account and tap “Create Event”. I can even write the description and Insta caption for you ✍️";
    else if (picks.length) reply = `Found ${picks.length} pick${picks.length > 1 ? "s" : ""} for you, ${name} ✨ ${picks.map((e) => `${e.title} (${e.dateLabel})`).join(", ")}. Want me to narrow it down?`;
    else reply = "Nothing matches that exactly 😅 but Solar Rave '25 on Friday is the hottest thing on campus right now 🔥";

    return {
      reply,
      eventIds: picks.map((e) => e.id),
      suggestions: ["What's free this weekend?", "Any tech events?", "Something chill tonight"],
    };
  });

/* ────────── 4. AI Event Writer ────────── */
const rewriteOffline = (text, mode) => {
  if (mode === "shorter") return text.split("\n\n").map((p) => p.split(/(?<=[.!?])\s/)[0]).join("\n\n");
  if (mode === "hype") return text.replace(/\.(\s|$)/g, "!$1").replace(/^/, "🔥 ").replace(/limited/i, "SUPER limited") + " LET'S GOOO 🚀";
  if (mode === "merch") return `${text}\n\n🎁 Free merch drop: the first 100 through the gate get exclusive glow gear — show up early!`;
  return text;
};

export const aiWrite = (event) =>
  withFallback("write", event, (body) => {
    if (body.rewrite && body.current) {
      const r = baseWrite(body);
      return { ...r, description: rewriteOffline(body.current, body.rewrite) };
    }
    return baseWrite(body);
  });

function baseWrite({ title = "Our next event", category = "social", venue = "campus", date = "soon", vibe = "", price = 0, tone = "hype" }) {
  {
    const emo = { music: "🎧", tech: "💻", film: "🎬", sports: "⚡", comedy: "🎤", art: "🎨", food: "🍜" }[category] || "✨";
    const tag = title.replace(/[^\w]+/g, "");
    const cost = Number(price) ? `$${price}` : "free";
    return {
      description: tone === "pro"
        ? `${title} brings students together at ${venue} for an evening of ${vibe || "connection, culture and community"}.\n\nPasses are ${cost} and available on EventVerse with QR entry at the door. Capacity is limited, so early registration is recommended.`
        : `${title} is landing at ${venue} ${emo} Expect ${vibe || "good people, great energy and zero boring moments"} — the kind of night everyone talks about on Monday.\n\nGrab your ${cost} pass on EventVerse, flash your QR at the door and skip the line. Spots are limited, so don't sleep on it.`,
      perks: [`${emo} ${category[0].toUpperCase() + category.slice(1)} vibes`, "📱 QR fast-lane entry", Number(price) ? "🎟️ Early pass pricing" : "🆓 Free for students"],
      captions: {
        instagram: `${emo} ${title.toUpperCase()} ${emo}\n📍 ${venue}\n🗓️ ${date}\n\nPasses are ${cost} & going fast — link in bio 🎟️\n\n#${tag} #CampusLife #EventVerse #StudentLife #${category}`,
        whatsapp: `Heyyy 👋 ${title} is happening ${date} at ${venue}! It's ${cost} — grab your pass on EventVerse before it sells out 🔥`,
        linkedin: `Excited to announce ${title}, hosted by our club at ${venue} on ${date}. A great opportunity to connect with peers across campus. Registration is open on EventVerse.`,
      },
    };
  }
}

/* ────────── 5. Feedback Insights ────────── */
const POS = ["love", "loved", "amazing", "great", "fire", "best", "awesome", "fun", "good", "insane", "perfect", "smooth", "vibes", "10/10"];
const NEG = ["long", "late", "bad", "loud", "crowded", "hot", "slow", "worst", "boring", "rude", "expensive", "broke", "messy", "cold", "short", "ran out"];
const THEMES = [
  ["Music & DJs", ["dj", "music", "set", "bass", "sound", "song"]],
  ["Entry line", ["line", "queue", "gate", "entry", "wait", "scan"]],
  ["Venue & space", ["venue", "space", "crowded", "stage", "quad", "hot", "cold"]],
  ["Food & drinks", ["food", "water", "drink", "pizza", "red bull", "snack"]],
  ["Timing", ["late", "early", "time", "short", "long", "ended"]],
  ["Overall vibe", ["vibe", "vibes", "energy", "fun", "crowd", "people"]],
];
export const aiFeedback = ({ eventTitle, feedback }) =>
  withFallback("feedback", { eventTitle, feedback }, () => {
    const scores = feedback.map((f) => {
      const w = f.toLowerCase();
      const p = POS.filter((k) => w.includes(k)).length;
      const n = NEG.filter((k) => w.includes(k)).length;
      return p > n ? 1 : n > p ? -1 : 0;
    });
    const pct = (v) => Math.round((scores.filter((s) => s === v).length / scores.length) * 100);
    const positive = pct(1), negative = pct(-1);
    const themes = THEMES.map(([label, ks]) => {
      const hits = feedback.map((f, i) => (ks.some((k) => f.toLowerCase().includes(k)) ? scores[i] : null)).filter((x) => x !== null);
      const avg = hits.reduce((a, b) => a + b, 0) / (hits.length || 1);
      return { label, count: hits.length, tone: avg > 0.3 ? "positive" : avg < -0.3 ? "negative" : "mixed" };
    }).filter((t) => t.count).sort((a, b) => b.count - a.count).slice(0, 5);
    const bad = themes.filter((t) => t.tone !== "positive").map((t) => t.label);
    const fixes = {
      "Entry line": "Open a second QR scanning lane 30 min before doors",
      "Venue & space": "Cap capacity lower or add a chill-out zone",
      "Food & drinks": "Double the water and snack stock",
      Timing: "Start on time and announce the set schedule in advance",
      "Music & DJs": "Share the DJ lineup early and do a sound check",
      "Overall vibe": "Add an icebreaker activity for first-timers",
    };
    const actions = [...bad.map((b) => fixes[b]), "Post a thank-you recap with photos within 24 hours", "Send a 2-question poll to see what to run next"].slice(0, 3);
    return {
      sentiment: { positive, neutral: 100 - positive - negative, negative },
      themes,
      actions,
      summary: `${positive}% loved ${eventTitle} — the main complaints were about ${bad.slice(0, 2).join(" and ").toLowerCase() || "nothing major"}.`,
    };
  });

/* ────────── 6. Campus Wrapped ────────── */
export const aiWrapped = ({ name, stats }) =>
  withFallback("wrapped", { name, stats }, () => {
    const types = {
      music: ["Bass Prophet", "🎧"], tech: ["Midnight Builder", "💻"], film: ["Cinema Ghost", "🎬"],
      sports: ["Quad Athlete", "⚡"], comedy: ["Chaos Comedian", "🎤"],
    };
    const [vibeType, emoji] = types[stats.topCategory] || ["Campus Explorer", "🧭"];
    return {
      vibeType,
      emoji,
      tagline: `You didn't just attend the semester — you headlined it.`,
      story: `${stats.events} events, ${stats.hours} hours of pure vibes and a ${stats.streakWeeks}-week streak. ${name.split(" ")[0]}, the campus felt your energy.`,
    };
  });
