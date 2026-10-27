import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, MapPin, Mic, Sparkles, Ticket, X, Zap } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "./Sheet";
import Img from "./Img";
import AIBadge from "./AIBadge";
import { aiChat } from "../lib/ai";
import { exploreEvents } from "../data/appData";
import { useAuth } from "../context/AuthContext";

const starters = ["What's on tonight? 🌙", "Free food this weekend? 🍕", "Find me a tech event 💻", "How do I host an event?"];
// Hidden where a sticky action bar already sits at the bottom
const HIDE_ON = /^\/(login|scanner|events\/|create|dashboard\/live)/;
const now = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const badgeFor = (e) => (e.extra ? e.extra : e.price ? `$${e.price} Pass` : "Free Entry");

// Browser speech-to-text (Chrome, Edge, Safari). Returns null if unsupported.
const SpeechRecognition = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

function EventChip({ e, onOpen }) {
  return (
    <Link to={`/events/${e.id}`} onClick={onOpen} className="w-60 shrink-0 overflow-hidden rounded-2xl border border-line bg-ink/60 transition hover:border-brand">
      <div className="relative">
        <Img src={e.image} className="aspect-[16/9]" />
        <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-neon px-2 py-0.5 text-[10px] font-bold text-ink uppercase">
          <Ticket size={10} /> {badgeFor(e)}
        </span>
      </div>
      <div className="p-2.5">
        <p className="truncate text-sm font-semibold">{e.title}</p>
        <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted"><MapPin size={10} /> {e.dateLabel} • {e.venue}</p>
      </div>
    </Link>
  );
}

export default function AskVerse() {
  const { pathname } = useLocation();
  const { displayName } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState(starters);
  const [greetedAt] = useState(now);
  const endRef = useRef(null);
  const recRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  useEffect(() => () => recRef.current?.abort(), []);

  // Other pages (e.g. Help center) can open Verse with window.dispatchEvent(new Event("open-verse"))
  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("open-verse", openIt);
    return () => window.removeEventListener("open-verse", openIt);
  }, []);

  if (HIDE_ON.test(pathname)) return null;
  const first = displayName ? displayName.split(" ")[0] : "";

  const send = async (text) => {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...messages, { role: "user", text: t, at: now() }];
    setMessages(next);
    setInput("");
    setBusy(true);
    const res = await aiChat({ messages: next, events: exploreEvents, user: displayName });
    setMessages([...next, { role: "model", text: res.reply, eventIds: res.eventIds || [], source: res.source, at: now() }]);
    if (res.suggestions?.length) setSuggestions(res.suggestions);
    setBusy(false);
  };

  const toggleMic = () => {
    if (!SpeechRecognition) return toast("Voice input isn't supported in this browser 🎙️");
    if (listening) return recRef.current?.stop();
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.onresult = (e) => setInput(Array.from(e.results).map((r) => r[0].transcript).join(""));
    rec.onend = () => setListening(false);
    rec.onerror = () => { setListening(false); toast.error("Couldn't hear you — check mic permission"); };
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const header = (
    <div className="flex items-center gap-3">
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-neon/60 bg-surface-2">
        <Bot size={22} className="text-neon" />
        <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-surface bg-neon" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-xl font-bold">Ask Verse ✨</span>
        <span className="block truncate text-[11px] font-bold tracking-widest uppercase">
          <span className="text-neon">Live AI concierge</span> <span className="font-normal tracking-normal text-muted normal-case">• Campus Node</span>
        </span>
      </span>
    </div>
  );

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen(true)}
        aria-label="Ask Verse, the AI assistant"
        className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+6.25rem)] z-40 grid h-13 w-13 place-items-center rounded-full bg-gradient-to-r from-brand to-hot font-semibold shadow-lg shadow-black/40 md:bottom-6 md:flex md:h-auto md:w-auto md:gap-2 md:py-3 md:pr-4 md:pl-3"
        style={{ minWidth: 52, minHeight: 52 }}
      >
        <Bot size={22} /> <span className="hidden text-sm md:inline">Ask Verse</span>
      </motion.button>

      <Sheet open={open} onClose={() => setOpen(false)} title={header} label="Ask Verse chat">
        <div className="flex h-[62vh] flex-col md:h-[540px]">
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {/* Greeting */}
            <div className="flex gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2"><Sparkles size={15} className="text-brand-soft" /></span>
              <div>
                <div className="rounded-2xl rounded-tl-md bg-surface-2 px-4 py-3 text-[15px] leading-relaxed">
                  Hey{first ? ` ${first}` : ""}! I'm <b className="text-neon">Verse</b> 🤖, your late-night campus radar. Tell me your vibe, budget, or who's rolling with you, and let's find the spark!
                </div>
                <p className="mt-1 text-[11px] font-semibold text-muted">{greetedAt}</p>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] shadow-lg shadow-brand/20">{m.text}</div>
                    <p className="mt-1 text-[11px] font-semibold text-muted">{m.at}</p>
                  </motion.div>
                ) : (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2"><Zap size={15} className="text-neon" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="w-fit max-w-full rounded-2xl rounded-tl-md bg-surface-2 px-4 py-3 text-[15px] leading-relaxed">{m.text}</div>
                      {m.eventIds?.length > 0 && (
                        <div className="no-scrollbar mt-2 -mr-1 flex gap-2.5 overflow-x-auto pb-1">
                          {m.eventIds.map((id) => exploreEvents.find((e) => e.id === id)).filter(Boolean).map((e) => (
                            <EventChip key={e.id} e={e} onOpen={() => setOpen(false)} />
                          ))}
                        </div>
                      )}
                      <div className="mt-1 flex items-center gap-2">
                        <p className="text-[11px] font-semibold text-muted">{m.at}</p>
                        <AIBadge source={m.source} />
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>

            {busy && (
              <div className="flex gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2"><Zap size={15} className="text-neon" /></span>
                <div className="flex w-fit gap-1 rounded-2xl rounded-tl-md bg-surface-2 px-4 py-3.5" aria-label="Verse is typing">
                  {[0, 1, 2].map((n) => (
                    <motion.span key={n} className="h-2 w-2 rounded-full bg-brand-soft" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: n * 0.15 }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            {suggestions.map((s, n) => (
              <button
                key={s}
                onClick={() => send(s)}
                disabled={busy}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${n === 0 ? "bg-brand/30 text-brand-soft" : "border border-line bg-surface-2 hover:border-brand"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-3 flex items-center gap-2">
            <div className="flex flex-1 items-center rounded-full border border-line bg-ink/70 pr-2 pl-4 focus-within:border-brand">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? "Listening…" : "Ask anything about campus moves tonight…"}
                aria-label="Message Verse"
                className="min-w-0 flex-1 bg-transparent py-3.5 outline-none placeholder:text-muted"
              />
              <button type="button" onClick={toggleMic} aria-label={listening ? "Stop voice input" : "Voice input"} className={`grid h-9 w-9 place-items-center rounded-full ${listening ? "bg-hot text-white" : "text-muted hover:text-white"}`}>
                {listening ? <X size={16} /> : <Mic size={18} />}
              </button>
            </div>
            <button disabled={!input.trim() || busy} aria-label="Send" className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-brand glow-brand disabled:opacity-40" style={{ width: 52, height: 52 }}>
              <ArrowUp size={22} />
            </button>
          </form>
        </div>
      </Sheet>
    </>
  );
}
