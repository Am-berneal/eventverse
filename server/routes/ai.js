import { Router } from "express";
import rateLimit from "express-rate-limit";
import { generateJSON, aiReady } from "../lib/gemini.js";

// Six AI features, each adapted from a Google Cloud gen-AI blueprint:
//  /search    natural-language "vibe search"        (#19, #65)
//  /recommend "Picked for you" with reasons         (#8, #13, #21)
//  /chat      Ask Verse campus assistant            (#63, #82)
//  /write     event description + social captions   (#6, #16)
//  /feedback  post-event feedback insights          (#9, #99)
//  /wrapped   semester recap "vibe type"            (#14)
const router = Router();
router.use(rateLimit({ windowMs: 60_000, limit: 20, message: { error: "Slow down — too many AI requests" } }));

const VOICE =
  "You are Verse, the AI inside EventVerse, a Gen Z campus events app. Be upbeat, concise and specific. Light emoji use is fine. Never invent events that are not in the provided data.";

// Keep only the fields the model needs (less tokens, no private data)
const slim = (events = []) =>
  events.slice(0, 40).map(({ id, title, genre, category, dateLabel, venue, price, claimed, capacity }) =>
    ({ id, title, genre, category, dateLabel, venue, price, spotsLeft: capacity - claimed }));

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req.body || {}));
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "AI request failed" });
  }
};

router.get("/status", (_req, res) => res.json({ ready: aiReady() }));

router.post("/search", handle(({ query, today }) =>
  generateJSON({
    temperature: 0.1,
    system: `${VOICE} Convert a student's search into filters for an events list.`,
    prompt: `Today is ${today}. Search: "${String(query).slice(0, 200)}"
Return JSON: {"category": one of ["all","tech","music","film","sports","comedy"],
"when": one of ["any","today","weekend","week","next"],
"freeOnly": boolean,
"keywords": string[] (max 3, lowercase, words that should appear in the title/venue),
"summary": short phrase describing what you understood, e.g. "Free tech events this weekend"}`,
  })
));

router.post("/recommend", handle(({ interests = [], liked = [], events }) =>
  generateJSON({
    temperature: 0.5,
    system: `${VOICE} Recommend events to a student based on their interests.`,
    prompt: `Interests: ${JSON.stringify(interests)}
Events they saved: ${JSON.stringify(liked)}
Events: ${JSON.stringify(slim(events))}
Pick the 3 best matches. Return JSON: {"picks":[{"id": event id, "reason": max 9 words, starting with "Because"}]}`,
  })
));

router.post("/chat", handle(({ messages = [], events, user }) =>
  generateJSON({
    temperature: 0.7,
    system: `${VOICE} You help students find events and answer campus questions using ONLY the event list given. If nothing matches, say so and suggest the closest option. Keep replies under 70 words.`,
    prompt: `Student name: ${user || "friend"}
Events: ${JSON.stringify(slim(events))}
Conversation: ${JSON.stringify(messages.slice(-8).map((m) => ({ [m.role]: m.text })))}
Return JSON: {"reply": your answer, "eventIds": ids of events you mention (max 3), "suggestions": 3 short follow-up questions}`,
  })
));

const REWRITES = {
  hype: "Rewrite it to be MORE hype and energetic, with a couple more emoji.",
  shorter: "Rewrite it to be about half as long, keeping the key facts.",
  merch: "Rewrite it to emphasize the free merch / giveaways.",
};

router.post("/write", handle(({ title, category, venue, date, vibe, price, tone = "hype", rewrite, current }) =>
  generateJSON({
    temperature: 0.9,
    system: `${VOICE} You are a copywriter for student club events. Tone: ${tone === "pro" ? "polished and professional" : "late-night Gen Z hype"}.`,
    prompt: `Event: ${JSON.stringify({ title, category, venue, date, vibe, price })}
${rewrite && current ? `Current description: """${String(current).slice(0, 1500)}"""\n${REWRITES[rewrite] || ""}` : ""}
Return JSON: {"description": 2 short paragraphs (max 90 words total) that sell the event,
"perks": 3 short perk tags with an emoji each,
"captions": {"instagram": with line breaks and 5 hashtags, "whatsapp": casual broadcast message, "linkedin": professional tone}}`,
  })
));

router.post("/feedback", handle(({ eventTitle, feedback = [] }) =>
  generateJSON({
    temperature: 0.2,
    system: `${VOICE} You analyse attendee feedback for club organizers.`,
    prompt: `Event: ${eventTitle}
Feedback (one per line):
${feedback.slice(0, 60).map((f) => `- ${String(f).slice(0, 300)}`).join("\n")}
Return JSON: {"sentiment":{"positive":%,"neutral":%,"negative":%} (sum 100),
"themes":[{"label": 2-3 words, "count": number of mentions, "tone": "positive"|"negative"|"mixed"}] (max 5),
"actions": 3 concrete things to do better next time,
"summary": one sentence}`,
  })
));

router.post("/wrapped", handle(({ name, stats }) =>
  generateJSON({
    temperature: 1,
    system: `${VOICE} You write a fun Spotify-Wrapped style semester recap.`,
    prompt: `Student: ${name}. Stats: ${JSON.stringify(stats)}
Return JSON: {"vibeType": a creative 2-3 word persona like "Midnight Builder",
"emoji": one emoji, "tagline": max 12 words, "story": 2 sentences hyping their semester}`,
  })
));

export default router;
