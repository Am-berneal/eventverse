import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Compass, Flame, Heart, MapPin, Mic, Search, SlidersHorizontal, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import Img from "./Img";
import { useAuth } from "../context/AuthContext";
import { exploreEvents } from "../data/appData";
import ForYou from "./ForYou";
import { useAppStore } from "../context/AppStore";

const chips = [
  { id: "all", label: "All", emoji: "🔥" },
  { id: "tech", label: "Tech", emoji: "💻" },
  { id: "music", label: "Cultural", emoji: "🎭" },
  { id: "sports", label: "Sports", emoji: "⚡" },
  { id: "comedy", label: "Comedy", emoji: "🎤" },
];

const blurbs = {
  "solar-rave": "Bass drops, glow sticks & the whole quad lit up.",
  "midnight-hack": "Build autonomous agents till sunrise. Free pizza.",
  "blade-runner": "Cult classic on real 35mm film. Popcorn included.",
};
const perks = {
  "drone-derby": { text: "Free Boba & Pizza", tone: "bg-neon/15 text-neon" },
  "blade-runner": { text: "Popcorn Included", tone: "bg-hot/15 text-hot" },
  "spikeball-open": { text: "8 spots left", tone: "bg-neon text-ink" },
  "coho-laughs": { text: "Student ID Required", tone: "bg-surface-2 text-white/80" },
};
const distances = ["0.3 mi", "0.5 mi", "0.2 mi", "0.4 mi"];

function TrendingCard({ e, liked, onLike }) {
  const left = e.capacity - e.claimed;
  return (
    <article className="w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="relative">
        <Link to={`/events/${e.id}`}><Img src={e.image} className="aspect-[16/10]" /></Link>
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase">🔥 {left} spots left</span>
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase backdrop-blur">{e.genreLong || e.genre}</span>
        </div>
        <button onClick={() => onLike(e.id)} aria-label="Save" className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 backdrop-blur">
          <Heart size={16} className={liked ? "fill-hot text-hot" : ""} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-bold text-neon"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> {e.dateLabel.toUpperCase()}</span>
          <span className="flex items-center gap-1 text-muted"><MapPin size={12} /> {e.venue}</span>
        </div>
        <h3 className="mt-2 truncate font-display text-xl font-bold">{e.title}</h3>
        <p className="mt-1 truncate text-sm text-muted">{blurbs[e.id] || "One of the hottest events on campus this week."}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex -space-x-2">
            {["JD", "AK"].map((i, n) => (
              <span key={i} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-surface text-[10px] font-bold ${n ? "bg-hot" : "bg-surface-2"}`}>{i}</span>
            ))}
            <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-surface bg-brand text-[10px] font-bold">+{e.claimed}</span>
          </div>
          <Link to={`/events/${e.id}`} className="rounded-full bg-brand px-5 py-2 text-sm font-bold glow-brand">RSVP</Link>
        </div>
      </div>
    </article>
  );
}

export default function MobileHome() {
  const { displayName, user } = useAuth();
  const { campus } = useAppStore();
  const navigate = useNavigate();
  const [chip, setChip] = useState("all");
  const { isSaved, toggleSave } = useAppStore();

  const toggle = (setter) => (id) =>
    setter((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const list = exploreEvents.filter((e) => chip === "all" || e.category === chip);
  const trending = list.filter((e) => ["solar-rave", "midnight-hack", "blade-runner"].includes(e.id));
  const nearby = list.filter((e) => !["solar-rave", "midnight-hack"].includes(e.id));
  const first = displayName.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 18 ? "Hey" : "Evening";

  return (
    <div className="px-4 pt-4">
      {/* Greeting */}
      <h1 className="font-display text-3xl font-bold">
        {user ? `${greeting} ${first}` : "What's the move?"} 👋
      </h1>
      <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted">
        <Compass size={14} className="text-neon" /> {campus.name} • What's moving tonight
      </p>

      {/* Search */}
      <div className="mt-4 flex gap-2">
        <button onClick={() => navigate("/explore")} className="flex flex-1 items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-left text-muted">
          <Search size={18} /> <span className="flex-1 truncate">Search events, clubs, venues…</span> <Mic size={17} />
        </button>
        <button onClick={() => navigate("/explore")} aria-label="Filters" className="grid w-14 place-items-center rounded-2xl border border-line bg-surface">
          <SlidersHorizontal size={19} />
        </button>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
        {chips.map((c) => (
          <button
            key={c.id}
            onClick={() => setChip(c.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold tracking-wide uppercase transition ${
              chip === c.id ? "bg-brand glow-brand" : "border border-line bg-surface text-white/80"
            }`}
          >
            {c.label} {c.emoji}
          </button>
        ))}
      </div>

      {/* Trending carousel */}
      {trending.length > 0 && (
        <>
          <div className="mt-6 flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 font-display text-xl font-bold"><Flame size={20} className="text-hot" /> Trending This Week</h2>
            <Link to="/explore" className="flex items-center gap-0.5 text-xs font-bold tracking-wider text-brand-soft uppercase">See all <ArrowRight size={13} /></Link>
          </div>
          <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1">
            {trending.map((e) => <TrendingCard key={e.id} e={e} liked={isSaved(e.id)} onLike={(id) => toggleSave(id)} />)}
          </div>
        </>
      )}

      {/* AI recommendations */}
      {user && (
        <div className="mt-7">
          <ForYou compact />
        </div>
      )}

      {/* Upcoming near you */}
      <div className="mt-7 flex items-end justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">Upcoming Near You</h2>
          <p className="text-xs text-muted">Within 0.8 miles of campus</p>
        </div>
        <span className="rounded-md bg-neon/15 px-2 py-1 text-[10px] font-bold tracking-wider text-neon uppercase">Nearby</span>
      </div>
      <div className="mt-3 space-y-3">
        {nearby.map((e, i) => (
          <motion.div key={e.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div className="flex gap-3 rounded-2xl border border-line bg-surface p-3">
              <Link to={`/events/${e.id}`} className="relative h-24 w-24 shrink-0">
                <Img src={e.image} className="h-full w-full" rounded="rounded-xl" />
                <span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold">{distances[i % 4]}</span>
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-brand-soft">{e.dateLabel.toUpperCase()}</span>
                  {perks[e.id] && <span className={`truncate rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase ${perks[e.id].tone}`}>{perks[e.id].text}</span>}
                </div>
                <Link to={`/events/${e.id}`} className="mt-1 block truncate font-display text-lg font-semibold">{e.title}</Link>
                <p className="flex items-center gap-1 truncate text-xs text-muted"><MapPin size={12} /> {e.venue}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <span className="flex -space-x-1.5">
                      <span className="h-5 w-5 rounded-full border-2 border-surface bg-neon" />
                      <span className="h-5 w-5 rounded-full border-2 border-surface bg-brand" />
                    </span>
                    +{e.claimed} going
                  </span>
                  <button
                    aria-label="Bookmark"
                    onClick={() => toggleSave(e.id)}
                  >
                    <Bookmark size={18} className={isSaved(e.id) ? "fill-neon text-neon" : "text-muted"} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {nearby.length === 0 && <p className="rounded-2xl border border-dashed border-line py-8 text-center text-sm text-muted">No events nearby for this vibe yet 👀</p>}
      </div>

      {/* Heat index */}
      <div className="mt-5 flex items-center gap-3 rounded-3xl border border-neon/20 bg-gradient-to-r from-brand/30 to-neon/20 p-4">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-neon text-ink"><Wallet size={20} /></span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">Campus Heat Index</p>
          <p className="truncate text-sm text-white/70">White Plaza • Peak vibe in 2 hours</p>
        </div>
        <span className="font-display text-2xl font-bold text-neon">94%</span>
      </div>
    </div>
  );
}
