import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronDown, CloudCheck, Compass, Flame, MapPin, Sparkles, Tag, Users, Zap } from "lucide-react";
import Img from "../components/Img";
import { getEvent, getClub } from "../data/appData";
import { useAppStore } from "../context/AppStore";

// Small "why you should care" tags per event (would come from live inventory in production)
const alerts = {
  "solar-rave": [{ text: "🔥 Almost full", tone: "text-white/80" }],
  "midnight-hack": [{ text: "⚡ 3 friends going", tone: "text-neon" }],
  "blade-runner": [{ text: "🏷️ Price dropped ($8 → $5)", tone: "bg-neon/15 text-neon rounded-full px-2 py-0.5" }],
  "drone-derby": [{ text: "VIP passes open", tone: "bg-brand/30 text-brand-soft rounded-full px-2 py-0.5" }],
};
const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "week", label: "This Week", test: (e) => e.when === "week" || e.when === "today" },
  { id: "free", label: "Free", test: (e) => !e.price },
  { id: "paid", label: "Paid", test: (e) => e.price > 0 },
];
const sorts = { recent: "Recently saved", soonest: "Soonest first", spots: "Fewest spots left" };

export default function Saved() {
  const navigate = useNavigate();
  const { saved, toggleSave, campus } = useAppStore();
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("recent");
  const [preview, setPreview] = useState(false); // show the empty state on demand

  const events = saved.map((id) => getEvent(id)).filter(Boolean);
  const f = filters.find((x) => x.id === filter);
  let list = events.filter(f.test);
  if (sort === "soonest") list = [...list].reverse();
  if (sort === "spots") list = [...list].sort((a, b) => a.capacity - a.claimed - (b.capacity - b.claimed));
  const showEmpty = preview || events.length === 0;

  return (
    <section className="mx-auto max-w-2xl px-4 py-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <h1 className="font-display text-3xl font-bold">Saved 🔖</h1>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-2 text-sm font-semibold"><span className="h-2 w-2 rounded-full bg-neon" /> {events.length} saved</span>
        <span className="flex items-center gap-1.5 text-sm text-muted"><CloudCheck size={16} className="text-neon" /> {campus.short} hub synced</span>
        <label className="relative ml-auto">
          <span className="sr-only">Sort saved events</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none rounded-full border border-line bg-surface py-2 pr-9 pl-4 text-sm font-semibold outline-none">
            {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
        </label>
      </div>

      <div role="tablist" className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
        {filters.map((x) => (
          <button key={x.id} role="tab" aria-selected={filter === x.id} onClick={() => setFilter(x.id)} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold ${filter === x.id ? "bg-brand glow-brand" : "border border-line bg-surface"}`}>
            {x.label} ({events.filter(x.test).length})
          </button>
        ))}
      </div>

      <ul className="mt-5 space-y-4">
        <AnimatePresence initial={false}>
          {list.map((e) => {
            const left = e.capacity - e.claimed;
            const club = getClub(e.clubId);
            return (
              <motion.li key={e.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-3xl border border-line bg-surface p-4">
                <div className="flex gap-4">
                  <Link to={`/events/${e.id}`} className="relative h-28 w-28 shrink-0">
                    <Img src={e.image} className="h-full w-full" rounded="rounded-2xl" />
                    <span className="absolute top-2 left-2 text-[10px] font-bold text-neon uppercase drop-shadow">{e.genre}</span>
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-neon uppercase">{e.dateLabel}</p>
                      <button onClick={() => toggleSave(e.id)} aria-label={`Remove ${e.title} from saved`} className="-mt-1 -mr-1 p-1">
                        <BookmarkCheck size={20} className="fill-neon/20 text-neon" />
                      </button>
                    </div>
                    <Link to={`/events/${e.id}`} className="mt-1 block truncate font-display text-xl font-bold hover:text-neon">{e.title}</Link>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted"><MapPin size={13} /> {e.venue} • {club.short}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
                      {left <= 30 && <span className="rounded-full bg-hot/20 px-2 py-0.5 text-hot">{left} spots left</span>}
                      {(alerts[e.id] || []).map((a) => <span key={a.text} className={a.tone}>{a.text}</span>)}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-muted uppercase">{e.price ? "Ticket" : "Admission"}</p>
                    <p className="font-display text-lg font-bold text-neon">{e.price ? `$${e.price}` : "FREE (.edu)"}</p>
                  </div>
                  <Link to={`/events/${e.id}`} className="flex items-center gap-1.5 rounded-full bg-brand px-6 py-2.5 font-semibold glow-brand">RSVP <ArrowRight size={16} /></Link>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {events.length > 0 && list.length === 0 && (
        <p className="mt-4 rounded-2xl border border-dashed border-line py-10 text-center text-muted">No saved events match this filter.</p>
      )}

      {/* Empty state (also previewable) */}
      {events.length > 0 && (
        <div className="mt-8 flex items-center justify-between text-xs font-bold tracking-widest text-muted uppercase">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-brand-soft" /> Zero state experience</span>
          <button onClick={() => setPreview(!preview)} className="underline underline-offset-4">{preview ? "Hide" : "Preview"}</button>
        </div>
      )}
      {showEmpty && (
        <div className="mt-3 rounded-3xl border border-line bg-surface p-8 text-center">
          <span className="relative mx-auto grid h-24 w-24 place-items-center rounded-full bg-surface-2">
            <Bookmark size={36} className="text-brand-soft" />
            <Sparkles size={18} className="absolute -top-1 right-1 text-neon" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold">Tap 🔖 on any event to save it</h2>
          <p className="mt-2 text-white/70">Never miss a drop, ticket price cut, or secret rave lineup from your favorite campus clubs.</p>
          <Link to="/explore" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold glow-brand">
            Explore events <Compass size={18} />
          </Link>
        </div>
      )}
    </section>
  );
}
