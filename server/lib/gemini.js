// Minimal Gemini client using the REST API (no SDK needed).
// Get a free key at https://aistudio.google.com/apikey and put it in server/.env as GEMINI_API_KEY.
const BASE = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta";
const key = () => process.env.GEMINI_API_KEY;

export const aiReady = () => Boolean(key());

let model = process.env.GEMINI_MODEL || "gemini-flash-latest";
let discovered = false;

// Model names change often — if ours 404s, ask the API for a Flash model that works
async function discoverModel() {
  if (discovered) return model;
  discovered = true;
  const res = await fetch(`${BASE}/models?pageSize=100`, { headers: { "x-goog-api-key": key() } });
  const { models = [] } = await res.json();
  const usable = models.filter((m) => m.supportedGenerationMethods?.includes("generateContent"));
  const pick =
    usable.find((m) => /flash-latest$/.test(m.name)) ||
    usable.find((m) => /flash/.test(m.name) && !/lite|image|tts|live|preview|exp/.test(m.name)) ||
    usable[0];
  if (pick) model = pick.name.replace("models/", "");
  console.log(`🤖 Using Gemini model: ${model}`);
  return model;
}

async function call(m, system, prompt, temperature) {
  return fetch(`${BASE}/models/${m}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key() },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature, responseMimeType: "application/json" },
    }),
  });
}

/**
 * Ask Gemini for JSON. `system` sets the persona/rules, `prompt` carries the data.
 * Returns the parsed object.
 */
export async function generateJSON({ system, prompt, temperature = 0.7 }) {
  if (!aiReady()) throw Object.assign(new Error("AI not configured"), { status: 503 });

  let res = await call(model, system, prompt, temperature);
  if (res.status === 404) res = await call(await discoverModel(), system, prompt, temperature);
  if (!res.ok) {
    const detail = await res.text();
    throw Object.assign(new Error(`Gemini error ${res.status}: ${detail.slice(0, 200)}`), { status: 502 });
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "{}";
  try {
    return JSON.parse(text);
  } catch {
    // Occasionally wrapped in ```json fences
    return JSON.parse(text.replace(/^```(json)?|```$/g, "").trim());
  }
}
