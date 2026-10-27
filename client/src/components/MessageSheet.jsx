import { useEffect, useRef, useState } from "react";
import { BadgeCheck, ChevronRight, GraduationCap, Mic, Paperclip, Send, ShieldCheck, Sparkles, X, Zap, AudioLines } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "./Sheet";
import Img from "./Img";
import Avatar from "./Avatar";
import { useAppStore } from "../context/AppStore";
import { useAuth } from "../context/AuthContext";
import { me } from "../data/appData";

const topics = [
  { id: "join", label: "🎵 Join the club", starter: "Hey team, I'd love to join the club! How do I get involved this quarter?" },
  { id: "volunteer", label: "🤝 Volunteer", starter: "Hi! I'd like to volunteer at your next event — stage crew, check-in, anything." },
  { id: "collab", label: "⚡ Collaborate", starter: "Hey! Our club would love to collaborate with you on an event." },
  { id: "question", label: "❓ Event question", starter: "Quick question about your upcoming event: " },
];
const MAX = 500;

// Seed history so the screen isn't empty in demos
const demoHistory = [
  { id: "h1", topic: "Solar Rave '25 • Stage Crew Volunteer", text: "Hey! You are on the VIP check-in crew starting at 9:30 PM. Call sheet sent to your email.", from: "club", at: Date.now() - 86400000, status: "Resolved" },
  { id: "h2", topic: "Fall Synth Jam Equipment Check", text: "Do we need to bring our own MIDI controllers or will Ableton Push racks be provided?", from: "you", at: Date.now() - 86400000 * 15, status: "Closed" },
];

const SpeechRecognition = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

export default function MessageSheet({ open, onClose, club }) {
  const { clubMessages, sendClubMessage } = useAppStore();
  const { displayName, profile } = useAuth();
  const [topic, setTopic] = useState("join");
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [listening, setListening] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const recRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!open) { recRef.current?.abort(); setListening(false); }
  }, [open]);

  const name = displayName || me.name;
  const handle = `@${name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")}`;
  const history = [...(clubMessages[club.id] || []).map((m) => ({ ...m, from: "you" })), ...demoHistory];

  const pickTopic = (t) => {
    setTopic(t.id);
    if (!text.trim() || topics.some((x) => x.starter === text)) setText(t.starter);
  };

  const mic = () => {
    if (!SpeechRecognition) return toast("Voice input isn't supported in this browser 🎙️");
    if (listening) return recRef.current?.stop();
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.onresult = (e) => setText((t) => `${t}${t && !t.endsWith(" ") ? " " : ""}${e.results[0][0].transcript}`.slice(0, MAX));
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const send = () => {
    if (text.trim().length < 5) return toast.error("Write a little more first ✍️");
    sendClubMessage(club.id, { topic: topics.find((t) => t.id === topic).label.replace(/^\S+\s/, ""), text: text.trim(), attachment: file?.name || null });
    toast.success(`Sent to ${club.short} 🚀 — they usually reply in 2h`);
    setText("");
    setFile(null);
    onClose();
  };

  const header = (
    <div className="flex min-w-0 items-center gap-3">
      <span className="relative shrink-0 rounded-full bg-gradient-to-br from-neon to-brand p-[2px]">
        <Img src={club.logo} className="h-14 w-14 border-2 border-surface" rounded="rounded-full" />
        <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full border-2 border-surface bg-brand"><BadgeCheck size={13} /></span>
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-display text-xl font-bold"><span className="truncate">{club.name}</span> <BadgeCheck size={17} className="shrink-0 text-neon" /></span>
        <span className="block truncate text-sm text-muted">@{club.id.replace(/-/g, "")} • {club.tags?.[0] || "Campus club"}</span>
      </span>
    </div>
  );

  return (
    <Sheet open={open} onClose={onClose} title={header} label={`Message ${club.name}`}>
      <div className="flex flex-wrap gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-neon/15 px-3 py-1 text-xs font-bold text-neon uppercase"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Usually replies in 2h</span>
        <span className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold"><Zap size={12} /> 98% response • Official exec DM</span>
      </div>

      <p className="mt-5 text-xs font-bold tracking-widest text-muted uppercase">What can we help with?</p>
      <div className="no-scrollbar -mx-5 mt-2 flex gap-2 overflow-x-auto px-5">
        {topics.map((t) => (
          <button key={t.id} onClick={() => pickTopic(t)} aria-pressed={topic === t.id} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold ${topic === t.id ? "bg-neon text-ink" : "bg-surface-2"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between text-sm">
        <label htmlFor="dm-text" className="font-semibold">Your message to the {club.short} exec board</label>
        <span className={`text-xs ${text.length > MAX - 50 ? "text-hot" : "text-muted"}`}>{text.length}/{MAX}</span>
      </div>
      <div className="mt-2 rounded-3xl border border-line bg-ink/60 p-3 focus-within:border-brand">
        <p className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-xs">
          <Avatar src={profile?.photoURL} name={name} size={22} /> Sending as <b>{name}</b> <span className="truncate text-muted">({handle})</span>
        </p>
        <textarea
          id="dm-text"
          rows={4}
          value={text}
          maxLength={MAX}
          onChange={(e) => setText(e.target.value)}
          placeholder={listening ? "Listening…" : "Hey team, I'd love to ask about joining your sessions this quarter…"}
          className="mt-2 w-full resize-none bg-transparent px-1 py-1 text-[15px] outline-none placeholder:text-muted"
        />
        {file && (
          <p className="mb-2 flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-xs">
            <Paperclip size={13} /> <span className="flex-1 truncate">{file.name}</span>
            <button onClick={() => setFile(null)} aria-label="Remove attachment"><X size={14} /></button>
          </p>
        )}
        <div className="flex items-center gap-2">
          <button onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 rounded-full bg-surface-2 px-4 py-2.5 text-sm font-semibold"><Paperclip size={15} /> Attach</button>
          <input ref={fileRef} type="file" accept="image/*,.pdf" hidden onChange={(e) => setFile(e.target.files[0] || null)} />
          <button onClick={mic} aria-label={listening ? "Stop voice input" : "Voice input"} className={`grid h-10 w-10 place-items-center rounded-full ${listening ? "bg-hot" : "bg-surface-2"}`}><Mic size={16} /></button>
          <button onClick={send} className="ml-auto flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-semibold glow-brand">Send message 🚀</button>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><ShieldCheck size={14} className="text-neon" /> Replies are delivered to your EventVerse inbox & verified campus email.</p>

      <div className="mt-6 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-xl font-semibold">Past conversations <span className="rounded-full bg-surface-2 px-2 text-sm">{history.length}</span></h3>
      </div>
      <ul className="mt-3 space-y-3">
        {history.map((m) => (
          <li key={m.id}>
            <button onClick={() => setExpanded(expanded === m.id ? null : m.id)} aria-expanded={expanded === m.id} className="w-full rounded-3xl border border-line bg-surface-2 p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/30">{m.from === "club" ? <AudioLines size={17} /> : <Sparkles size={16} />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{m.topic}</span>
                  <span className="block text-xs text-muted">{new Date(m.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
                </span>
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${m.status === "Resolved" ? "bg-neon/15 text-neon" : m.status === "Sent" ? "bg-brand/30 text-brand-soft" : "bg-white/10 text-muted"}`}>{m.status}</span>
                <ChevronRight size={16} className={`shrink-0 text-muted transition ${expanded === m.id ? "rotate-90" : ""}`} />
              </div>
              <p className={`mt-3 rounded-xl bg-ink/50 px-3 py-2 text-sm ${expanded === m.id ? "" : "line-clamp-2"}`}>
                <b className={m.from === "club" ? "text-brand-soft" : "text-neon"}>{m.from === "club" ? `${club.short} Exec:` : "You:"}</b> "{m.text}"
                {m.attachment && <span className="mt-1 block text-xs text-muted">📎 {m.attachment}</span>}
              </p>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex gap-3 rounded-2xl bg-ink/50 p-4 text-sm text-muted">
        <GraduationCap size={20} className="shrink-0" /> Official student group registered with your campus. Messages follow the campus code of conduct.
      </p>
    </Sheet>
  );
}
