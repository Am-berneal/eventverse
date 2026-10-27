import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, AudioLines, BadgeCheck, CalendarCheck, Coffee, Copy, Download, Headphones, MapPin, Medal, Moon,
  RotateCcw, Send, Sparkles, Ticket, Trophy, Users, Volume2, VolumeX, X, Zap,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import toast from "react-hot-toast";
import Avatar from "../components/Avatar";
import AIBadge from "../components/AIBadge";
import { aiWrapped } from "../lib/ai";
import { me } from "../data/appData";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// Demo semester stats — swap for real numbers computed from the user's tickets
const stats = {
  term: "Fall '26",
  events: 24,
  hours: 71,
  streakWeeks: 5,
  venues: 14,
  sunrise: 3,
  gates: 8,
  rankPct: 2,
  afterMidnight: 7,
  peakTime: "1:42 AM",
  latest: { time: "3:15 AM", where: "CoHo Underground" },
  topCategory: "music",
  topClub: { name: "Stanford Sound Lab", shows: 5 },
  highlights: [
    { emoji: "🔥", text: "6 Hackathons & Builder Jams" },
    { emoji: "⚡", text: "11 Late-Night Bass Sets" },
    { emoji: "🍕", text: "7 Free Pizza Drops Claimed" },
  ],
  genres: [
    { label: "EDM & Raves", count: "14 raves", pct: 58, tone: "from-brand to-hot", dot: "bg-hot" },
    { label: "Tech Hacks", count: "6 hacks", pct: 24, tone: "bg-neon", dot: "bg-neon" },
    { label: "Indie & Film", count: "3 shows", pct: 12, tone: "bg-brand-soft", dot: "bg-brand-soft" },
    { label: "Night Market", count: "1 night", pct: 6, tone: "bg-hot/70", dot: "bg-white/70" },
  ],
  owl: [
    { Icon: CalendarCheck, label: "Academic miracles", text: "8:30 AM midterm survival: 100%", tail: "✓" },
    { Icon: Coffee, label: "Fuel source", text: "Boba & energy drinks: 18 consumed", tail: "×18" },
    { Icon: Ticket, label: "Door record", text: "First through Gate B at Solar Rave", tail: "⚡" },
  ],
};
const DURATION = 6000;
const glows = [
  "radial-gradient(80% 60% at 20% 10%, color-mix(in srgb, var(--color-brand) 45%, transparent), transparent 70%), radial-gradient(60% 50% at 90% 70%, color-mix(in srgb, var(--color-hot) 30%, transparent), transparent 70%)",
  "radial-gradient(70% 55% at 10% 0%, color-mix(in srgb, var(--color-neon) 28%, transparent), transparent 70%), radial-gradient(60% 50% at 100% 80%, color-mix(in srgb, var(--color-brand) 40%, transparent), transparent 70%)",
  "radial-gradient(70% 50% at 80% 0%, color-mix(in srgb, var(--color-hot) 30%, transparent), transparent 70%), radial-gradient(60% 50% at 0% 90%, color-mix(in srgb, var(--color-brand) 40%, transparent), transparent 70%)",
  "radial-gradient(70% 50% at 50% 0%, color-mix(in srgb, var(--color-brand) 45%, transparent), transparent 70%), radial-gradient(50% 40% at 90% 90%, color-mix(in srgb, var(--color-neon) 20%, transparent), transparent 70%)",
  "radial-gradient(80% 60% at 0% 0%, color-mix(in srgb, var(--color-neon) 22%, transparent), transparent 70%), radial-gradient(70% 60% at 100% 100%, color-mix(in srgb, var(--color-hot) 35%, transparent), transparent 70%)",
];
const titles = ["Campus Wrapped Intro", "Attendance Milestone", "Sound & Culture Radar", "Soundtrack of the Night", "Final Wrapped Badge"];

function blip(on, freq = 660) {
  if (!on) return;
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.2);
  } catch { /* audio blocked */ }
}

// Night-owl clock dial pointing at the peak time
function Dial() {
  const angle = (1 * 30 + 42 * 0.5) - 90; // 1:42 on a 12-hour dial
  const r = 90;
  const rad = (angle * Math.PI) / 180;
  return (
    <svg viewBox="0 0 220 220" className="mx-auto w-56" role="img" aria-label={`Peak time ${stats.peakTime}`}>
      <circle cx="110" cy="110" r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="14" />
      <motion.circle
        cx="110" cy="110" r={r} fill="none" strokeWidth="14" strokeLinecap="round"
        style={{ stroke: "var(--color-neon)" }}
        strokeDasharray={2 * Math.PI * r}
        initial={{ strokeDashoffset: 2 * Math.PI * r }}
        animate={{ strokeDashoffset: 2 * Math.PI * r * 0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        transform="rotate(-90 110 110)"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        return <circle key={i} cx={110 + Math.cos(a) * 70} cy={110 + Math.sin(a) * 70} r="2" fill="rgb(255 255 255 / 0.35)" />;
      })}
      <motion.line
        x1="110" y1="110" x2={110 + Math.cos(rad) * 62} y2={110 + Math.sin(rad) * 62}
        strokeWidth="5" strokeLinecap="round" style={{ stroke: "var(--color-brand-soft)" }}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
      />
      <circle cx={110 + Math.cos(rad) * 62} cy={110 + Math.sin(rad) * 62} r="7" style={{ fill: "var(--color-neon)" }} />
      <text x="110" y="100" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="2" fill="rgb(255 255 255 / 0.7)">PEAK RAVE TIME</text>
      <text x="110" y="128" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff" style={{ fontFamily: "var(--font-display)" }}>{stats.peakTime}</text>
      <text x="110" y="148" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.5" style={{ fill: "var(--color-neon)" }}>● LOCKED IN</text>
    </svg>
  );
}

const Cta = ({ children }) => (
  <p className="mt-8 flex items-center justify-center gap-2 text-sm font-bold tracking-widest text-neon uppercase">
    {children} <ArrowRight size={16} />
  </p>
);

export default function Wrapped() {
  const navigate = useNavigate();
  const { displayName, profile, user } = useAuth();
  const { colors } = useTheme();
  const name = displayName || me.name;
  const first = name.split(" ")[0];
  const handle = `@${name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")}`;
  const avatar = profile?.photoURL || user?.photoURL || me.avatar;
  const profileUrl = `${window.location.origin}/u/${handle.slice(1)}`;

  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [ai, setAi] = useState(null);
  const press = useRef({ y: 0, t: 0 });
  const LAST = 4;

  useEffect(() => {
    aiWrapped({ name, stats: { events: stats.events, hours: stats.hours, streakWeeks: stats.streakWeeks, topCategory: stats.topCategory } }).then(setAi);
  }, [name]);

  const go = useCallback((n) => setI((cur) => Math.max(0, Math.min(LAST, n(cur)))), []);

  // Soft sound cue when the slide changes (if sound is on)
  const prevI = useRef(0);
  useEffect(() => {
    if (prevI.current !== i) blip(sound, i > prevI.current ? 740 : 520);
    prevI.current = i;
  }, [i, sound]);

  // Auto-advance like stories
  useEffect(() => {
    if (paused || i === LAST) return;
    const t = setTimeout(() => go((c) => c + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  // Keyboard: ← → to move, Esc to exit
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go((c) => c + 1);
      if (e.key === "ArrowLeft") go((c) => c - 1);
      if (e.key === "Escape") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, navigate]);

  // Tap left/right, hold to pause, swipe down to exit
  const onDown = (e) => { press.current = { y: e.clientY, t: Date.now() }; setPaused(true); };
  const onUp = (e) => {
    setPaused(false);
    const dy = e.clientY - press.current.y;
    const held = Date.now() - press.current.t > 350;
    if (dy > 90) return navigate(-1);
    if (held) return;
    // Measure now — React clears e.currentTarget after the handler returns
    const box = e.currentTarget.getBoundingClientRect();
    const back = e.clientX - box.left < box.width / 3;
    go((c) => (back ? c - 1 : c + 1));
  };

  /* ───────── Share image (1080×1920) ───────── */
  const makeImage = async () => {
    const c = document.createElement("canvas");
    c.width = 1080; c.height = 1920;
    const x = c.getContext("2d");
    x.fillStyle = colors.ink || "#0b0b12"; x.fillRect(0, 0, 1080, 1920);
    const glow = (cx, cy, r, col) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, "transparent"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); };
    glow(150, 200, 900, `${colors.brand || "#7c3aed"}aa`); glow(950, 1700, 900, `${colors.hot || "#ff3d8b"}88`);
    x.textAlign = "center"; x.fillStyle = colors.neon || "#c6ff3d";
    x.font = "700 40px 'Space Grotesk', sans-serif"; x.fillText(`EVENTVERSE // WRAPPED • ${stats.term.toUpperCase()}`, 540, 220);
    x.fillStyle = "#fff"; x.font = "700 72px 'Space Grotesk', sans-serif"; x.fillText(name, 540, 560);
    x.globalAlpha = 0.7; x.font = "500 40px Inter, sans-serif"; x.fillText(handle, 540, 620); x.globalAlpha = 1;
    x.fillStyle = colors.neon || "#c6ff3d"; x.font = "700 120px 'Space Grotesk', sans-serif";
    x.fillText((ai?.vibeType || "Campus Explorer").toUpperCase(), 540, 820, 1000);
    x.font = "150px serif"; x.fillText(ai?.emoji || "✨", 540, 1000);
    x.fillStyle = "#fff"; x.font = "italic 500 44px Inter, sans-serif"; x.fillText(`"${ai?.tagline || ""}"`, 540, 1110, 960);
    [["ATTENDED", stats.events], ["CAMPUS RANK", `Top ${stats.rankPct}%`], ["STREAK", `${stats.streakWeeks}w`], ["NIGHT OWL", stats.afterMidnight]].forEach(([l, v], n) => {
      const cx = n % 2 ? 790 : 290, cy = 1330 + Math.floor(n / 2) * 230;
      x.fillStyle = "rgba(255,255,255,0.08)"; x.fillRect(cx - 230, cy - 110, 460, 200);
      x.fillStyle = "#fff"; x.font = "700 90px 'Space Grotesk', sans-serif"; x.fillText(String(v), cx, cy + 10);
      x.fillStyle = colors.neon || "#c6ff3d"; x.font = "700 30px Inter, sans-serif"; x.fillText(l, cx, cy + 60);
    });
    x.fillStyle = "#fff"; x.globalAlpha = 0.6; x.font = "500 36px Inter, sans-serif"; x.fillText("your campus. every vibe. one place.", 540, 1850);
    return new Promise((r) => c.toBlob(r, "image/png"));
  };
  const download = async () => {
    const blob = await makeImage();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "eventverse-wrapped.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast.success("Saved your Wrapped card 📸");
  };
  const share = async () => {
    const blob = await makeImage();
    const file = new File([blob], "eventverse-wrapped.png", { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "My EventVerse Wrapped" });
      else download();
    } catch { /* closed */ }
  };
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(profileUrl); toast.success("Link copied 🔗"); } catch { toast.error("Couldn't copy link"); }
  };

  /* ───────── Slides ───────── */
  const slides = [
    // 1 — Intro
    <div key="intro">
      <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-neon px-4 py-2 text-xs font-bold tracking-widest text-ink uppercase">
        <Sparkles size={14} /> EventVerse Campus Wrapped
      </span>
      <h1 className="mt-5 font-display text-5xl leading-[1.05] font-bold">
        Your {stats.term} on <span className="bg-gradient-to-r from-brand-soft to-hot bg-clip-text text-transparent">EventVerse</span> 🎁
      </h1>
      <p className="mt-4 text-xl text-white/80">You didn't just attend campus events. <b className="text-neon">You were the event.</b></p>
      <div className="relative mx-auto mt-8 grid h-48 w-56 place-items-center rounded-3xl bg-gradient-to-br from-brand/40 to-hot/30">
        <motion.span animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-8xl">🎁</motion.span>
        {["top-4 left-5", "top-8 right-6", "bottom-10 left-8"].map((p) => (
          <motion.span key={p} className={`absolute ${p} text-neon`} animate={{ scale: [0.6, 1.2, 0.6], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }}><Sparkles size={16} /></motion.span>
        ))}
        <span className="absolute -bottom-4 rounded-full bg-ink px-4 py-2 text-xs font-bold tracking-widest text-neon uppercase">VIP recap ticket</span>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {[`${stats.venues} venues unlocked 📍`, `${stats.sunrise} sunrise finishes 🌅`].map((t) => <span key={t} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">{t}</span>)}
        <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-neon">1 unforgettable term 🔥</span>
      </div>
      <p className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold">Tap anywhere to advance <ArrowRight size={16} className="text-neon" /></p>
    </div>,

    // 2 — Attendance
    <div key="count" className="text-center">
      <motion.p initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="font-display text-[7rem] leading-none font-bold text-neon">
        {stats.events}
      </motion.p>
      <p className="font-display text-3xl font-bold tracking-wide uppercase">Events attended</p>
      <p className="mt-1 text-sm font-bold tracking-widest text-white/60 uppercase">{stats.term} • Volume high</p>
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-left">
        <div className="flex items-start justify-between gap-2">
          <p className="flex items-center gap-2 font-display text-2xl font-bold text-neon"><Medal size={22} /> Top {stats.rankPct}% on campus! 🏆</p>
          <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[10px] font-bold text-neon uppercase">Elite</span>
        </div>
        <p className="mt-2 text-white/80">That's more live sets than {100 - stats.rankPct}% of students. Your bed barely saw you on Friday nights.</p>
      </div>
      <div className="mt-3 space-y-2 text-left">
        {stats.highlights.map((h, n) => (
          <motion.div key={h.text} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + n * 0.12 }} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-lg">{h.emoji}</span>
            <span className="font-display text-lg font-semibold">{h.text}</span>
          </motion.div>
        ))}
        <div className="flex items-center gap-3 rounded-2xl bg-brand/15 p-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/40"><MapPin size={18} /></span>
          <span className="flex-1 font-semibold">Scanned at {stats.gates} campus gates</span>
          <BadgeCheck size={20} className="text-white/60" />
        </div>
      </div>
      <Cta>Tap to see your vibe</Cta>
    </div>,

    // 3 — Vibe
    <div key="vibe">
      <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-neon uppercase"><Headphones size={18} /> Dominant archetype</p>
      <h2 className="mt-2 font-display text-5xl leading-tight font-bold">
        Your #1 vibe:<br /><span className="bg-gradient-to-r from-brand-soft via-hot to-neon bg-clip-text text-transparent">EDM & Raves</span> 🎧
      </h2>
      <p className="mt-3 text-lg text-white/75">Your eardrums survived <b className="text-white">140+ BPM</b> all term. Total main-stage stamina.</p>
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="flex justify-between text-xs font-bold tracking-widest uppercase">
          <span>Term sound spectrum</span><span className="text-neon">100% breakdown</span>
        </div>
        <div className="mt-3 flex h-9 gap-1 overflow-hidden rounded-full bg-ink/60 p-1">
          {stats.genres.map((g, n) => (
            <motion.span
              key={g.label}
              initial={{ width: 0 }} animate={{ width: `${g.pct}%` }} transition={{ delay: 0.2 + n * 0.12, duration: 0.7 }}
              className={`grid place-items-center overflow-hidden rounded-full text-xs font-bold ${g.tone.startsWith("from") ? `bg-gradient-to-r ${g.tone}` : g.tone} ${n === 1 ? "text-ink" : ""}`}
            >
              {g.pct >= 10 ? `${g.pct}%` : ""}
            </motion.span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {stats.genres.map((g) => (
            <div key={g.label} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${g.dot}`} />
              <span className="min-w-0 flex-1 truncate">{g.label}</span>
              <span className="shrink-0 text-xs font-bold text-neon">{g.count}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-full bg-white/5 p-2 pr-4">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand"><Users size={20} /></span>
        <span className="flex-1">
          <span className="block text-[10px] font-bold tracking-widest text-neon uppercase">Favorite campus crew</span>
          <span className="block font-display text-xl font-bold">{stats.topClub.name}</span>
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{stats.topClub.shows} shows</span>
      </div>
      <div className="mt-3 flex gap-3 rounded-3xl border border-white/10 bg-white/5 p-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-hot"><Sparkles size={18} /></span>
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-widest text-hot uppercase">Verse insight {ai && <AIBadge source={ai.source} />}</p>
          <p className="mt-1 text-white/85">{ai ? ai.story : "Crunching your semester…"}</p>
        </div>
      </div>
    </div>,

    // 4 — Night owl
    <div key="owl" className="text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold tracking-widest text-neon uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Circadian rhythm compromised 🌙
      </span>
      <h2 className="mt-3 font-display text-5xl font-bold">Night Owl 🦉</h2>
      <p className="mt-1 text-xl font-semibold text-neon">{stats.afterMidnight} events after midnight</p>
      <div className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-4">
        <Dial />
        <div className="mt-2 flex items-center gap-3 rounded-2xl bg-brand/15 p-3 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/40"><Moon size={18} /></span>
          <span className="flex-1">
            <span className="block text-[10px] font-bold tracking-widest text-white/60 uppercase">Latest curfew beaten</span>
            <span className="block font-semibold">{stats.latest.time} at {stats.latest.where}</span>
          </span>
          <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[10px] font-bold text-neon">MVP</span>
        </div>
      </div>
      <div className="mt-3 space-y-2 text-left">
        {stats.owl.map(({ Icon, label, text, tail }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10"><Icon size={18} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold tracking-widest text-white/60 uppercase">{label}</span>
              <span className="block truncate font-semibold">{text}</span>
            </span>
            <span className="font-bold text-neon">{tail}</span>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold glow-brand">Tap for your final persona badge <Sparkles size={16} /></p>
    </div>,

    // 5 — Finale
    <div key="final">
      <div className="rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-bold tracking-widest uppercase"><span className="text-neon">EventVerse // Wrapped</span><br /><span className="text-white/60">{stats.term} edition</span></p>
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold"><BadgeCheck size={13} className="text-neon" /> Official record</span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="relative">
            <span className="block rounded-full bg-gradient-to-br from-neon via-brand to-hot p-[3px]"><Avatar src={avatar} name={name} size={68} className="border-2 border-ink" /></span>
            <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-neon text-ink"><Zap size={12} /></span>
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 font-display text-2xl font-bold"><span className="truncate">{name}</span> <BadgeCheck size={18} className="shrink-0 text-neon" /></span>
            <span className="block truncate text-sm text-white/60">{handle} • {profile?.year || me.year}</span>
          </span>
        </div>
        <span className="mt-4 inline-block rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase">Verified archetype</span>
        {ai ? (
          <>
            <h2 className="mt-1 font-display text-4xl leading-tight font-bold">
              <span className="bg-gradient-to-r from-neon via-brand-soft to-hot bg-clip-text text-transparent">{ai.vibeType?.toUpperCase()}</span> {ai.emoji}
            </h2>
            <p className="mt-2 text-white/80 italic">"{ai.tagline}"</p>
          </>
        ) : (
          <p className="mt-2 animate-pulse font-display text-2xl">Generating your vibe type…</p>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { Icon: Ticket, label: "Attended", value: stats.events, sub: "Live experiences", tone: "text-neon" },
            { Icon: Trophy, label: "Campus rank", value: `Top ${stats.rankPct}%`, sub: "Nightlife regular", tone: "text-brand-soft" },
            { Icon: AudioLines, label: "Top genre", value: "#1 EDM", sub: "& campus raves", tone: "text-hot" },
            { Icon: Moon, label: "Night owl", value: stats.afterMidnight, sub: "Post-midnight sets", tone: "text-neon" },
          ].map(({ Icon, label, value, sub, tone }) => (
            <div key={label} className="rounded-2xl bg-white/5 p-3">
              <p className={`flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase ${tone}`}><Icon size={12} /> {label}</p>
              <p className={`mt-1 font-display text-2xl font-bold ${label === "Night owl" ? "text-neon" : ""}`}>{value}</p>
              <p className="text-xs text-white/60">{sub}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="rounded-lg bg-white p-1.5"><QRCodeSVG value={profileUrl} size={52} /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold tracking-widest uppercase">Scan to view profile</span>
            <span className="block truncate text-sm text-white/70">{profileUrl.replace(/^https?:\/\//, "")}</span>
          </span>
          <AIBadge source={ai?.source} />
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="fixed inset-0 z-[90] bg-ink">
      <div className="relative mx-auto flex h-full max-w-md flex-col overflow-hidden transition-[background] duration-700" style={{ background: `${glows[i]}, var(--color-ink)` }}>
        {/* Top: progress + header */}
        <div className="relative z-30 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
          <div className="flex gap-1.5">
            {slides.map((_, n) => (
              <span key={n} className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                <motion.span
                  key={`${n}-${i}-${paused}`}
                  className="block h-full rounded-full bg-neon"
                  initial={{ width: n < i ? "100%" : "0%" }}
                  animate={{ width: n <= i ? "100%" : "0%" }}
                  transition={{ duration: n === i && !paused && i !== LAST ? DURATION / 1000 : 0, ease: "linear" }}
                />
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Avatar src={avatar} name={name} size={40} />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold tracking-widest uppercase">Campus Wrapped</span>
              <span className="block truncate text-xs text-white/60">{titles[i]}</span>
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-neon">{i + 1} OF {slides.length}</span>
            <button onClick={() => setSound(!sound)} aria-label={sound ? "Mute" : "Sound on"} className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
              {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
            <button onClick={() => navigate(-1)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><X size={18} /></button>
          </div>
        </div>

        {/* Slide body — the whole area is the tap/hold/swipe zone */}
        <div
          className="relative z-10 min-h-0 flex-1 overflow-hidden select-none"
          onPointerDown={i === LAST ? undefined : onDown}
          onPointerUp={i === LAST ? undefined : onUp}
          onPointerCancel={() => setPaused(false)}
          role="button"
          tabIndex={-1}
          aria-label="Story: tap right for next, left for previous"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex h-full flex-col justify-center overflow-y-auto px-6 py-4"
            >
              {slides[i]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        {i === LAST ? (
          <div className="relative z-30 space-y-3 px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
            <button onClick={share} className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-soft py-4 text-lg font-bold"><Send size={18} /> Share to Story</button>
            <button onClick={download} className="flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-3.5 font-semibold"><Download size={18} /> Download Card</button>
            <div className="flex justify-center gap-6 text-sm font-semibold text-white/80">
              <button onClick={() => setI(0)} className="flex items-center gap-1.5"><RotateCcw size={15} /> Replay Wrapped</button>
              <button onClick={copyLink} className="flex items-center gap-1.5"><Copy size={15} /> Copy link</button>
            </div>
          </div>
        ) : (
          <p className="relative z-30 pb-[calc(env(safe-area-inset-bottom)+1rem)] text-center text-xs text-white/60">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-neon" /> Hold to pause • Swipe down to exit
          </p>
        )}
      </div>
    </div>
  );
}
