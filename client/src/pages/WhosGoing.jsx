import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BadgeCheck, Check, ChevronDown, ChevronRight, EyeOff, MapPin, Search, ShieldCheck, SlidersHorizontal, Star, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import ComingSoon from "./ComingSoon";
import { getClub, getEvent } from "../data/appData";
import { attendees, friendsGoing } from "../data/socialData";
import { useAppStore } from "../context/AppStore";
import { useAuth } from "../context/AuthContext";

const PAGE = 6;
const tagTone = { Admin: "bg-brand text-white", VIP: "bg-neon text-ink", "DJ Set": "bg-surface-2 text-white/80" };
const tabs = [
  { id: "all", label: "All", test: () => true },
  { id: "mutual", label: "Mutual Clubs", test: (a) => Boolean(a.shared) },
  { id: "cohort", label: "Same Cohort '26", test: (a) => a.year === "'26" },
  { id: "following", label: "Following", test: (a, f) => f(a.id) },
];

export default function WhosGoing() {
  const { id } = useParams();
  const event = getEvent(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFollowing, toggleFollow, settings } = useAppStore();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");
  const [shown, setShown] = useState(PAGE);
  const [sort, setSort] = useState("relevant");

  // The store keeps the ids you've toggled, so demo "already following" people can be unfollowed too
  const following = (a) => a.following !== isFollowing(a.id);
  const isF = (aid) => following(attendees.find((a) => a.id === aid));

  const activeTab = tabs.find((x) => x.id === tab);
  let list = attendees
    .filter((a) => activeTab.test(a, isF))
    .filter((a) => `${a.name} ${a.major} ${a.shared || ""}`.toLowerCase().includes(q.toLowerCase()));
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

  if (!event) return <ComingSoon title="Event not found" />;
  const club = getClub(event.clubId);
  const counts = Object.fromEntries(tabs.map((t) => [t.id, attendees.filter((a) => t.test(a, isF)).length]));

  const follow = (a) => {
    const was = following(a);
    toggleFollow(a.id);
    toast(was ? `Unfollowed ${a.name.split(" ")[0]}` : `Following ${a.name.split(" ")[0]} ✨`, { id: "follow" });
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <h1 className="flex-1 font-display text-3xl font-bold">Who's Going</h1>
        <button
          onClick={() => { setSort(sort === "relevant" ? "name" : "relevant"); toast(sort === "relevant" ? "Sorted A → Z" : "Sorted by relevance", { id: "sort" }); }}
          aria-label="Change sort"
          className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>

      {/* Event card */}
      <Link to={`/events/${event.id}`} className="mt-4 flex gap-4 rounded-3xl border border-line bg-gradient-to-r from-brand/20 via-surface to-surface p-3">
        <div className="relative h-24 w-28 shrink-0">
          <Img src={event.image} className="h-full w-full" rounded="rounded-2xl" />
          <span className="absolute top-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-neon">LIVE TONIGHT</span>
        </div>
        <div className="min-w-0 flex-1 py-1">
          <p className="flex items-center gap-1 truncate text-sm text-muted">{club.name} <BadgeCheck size={13} className="shrink-0 text-neon" /></p>
          <p className="truncate font-display text-2xl font-bold">{event.title.split(":")[0]}</p>
          <p className="flex items-center gap-1 truncate text-sm text-muted"><MapPin size={13} className="text-hot" /> {event.venue}</p>
          <p className="mt-1 text-xs font-semibold">
            <span className="text-neon">● {event.claimed} going</span> <span className="text-muted">•</span> <span className="text-neon">{event.capacity - event.claimed} spots left</span>
          </p>
        </div>
      </Link>

      {/* Search */}
      <label className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 focus-within:border-brand">
        <Search size={18} className="text-muted" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search attendees by name, major, club…" aria-label="Search attendees" className="w-full bg-transparent outline-none placeholder:text-muted" />
      </label>

      {/* Friends */}
      <div className="mt-6 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="h-2 w-2 rounded-full bg-brand-soft" /> Friends Going <span className="rounded-md bg-brand/30 px-2 text-sm text-brand-soft">{friendsGoing.length}</span>
        </h2>
        <button onClick={() => { setTab("mutual"); setShown(PAGE); }} className="flex items-center gap-0.5 text-sm font-semibold text-brand-soft">View mutuals <ChevronRight size={15} /></button>
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-4 overflow-x-auto px-4">
        {friendsGoing.map((f) => (
          <button key={f.id} onClick={() => toast(`${f.name} is going 🎉 — say hi at the gate!`)} className="shrink-0 text-center">
            <span className={`relative block rounded-full p-[3px] ${f.ring === "neon" ? "bg-neon" : "bg-brand-soft"}`}>
              <Img src={f.photo} className="h-16 w-16 border-2 border-ink" rounded="rounded-full" />
              <span className={`absolute right-0 bottom-0 h-4 w-4 rounded-full border-2 border-ink ${f.ring === "neon" ? "bg-neon" : "bg-brand-soft"}`} />
            </span>
            <span className="mt-1.5 block text-xs font-semibold">{f.name}</span>
          </button>
        ))}
      </div>

      {/* All */}
      <div className="mt-7 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">All Attendees <span className="text-base text-muted">({attendees.length})</span></h2>
        <span className="flex items-center gap-1 text-[11px] font-bold tracking-widest text-neon uppercase"><ShieldCheck size={13} /> Campus verified</span>
      </div>
      <div role="tablist" className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => { setTab(t.id); setShown(PAGE); }}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${tab === t.id ? "bg-white text-ink" : "border border-line bg-surface"}`}
          >
            {t.label} ({counts[t.id]})
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        <AnimatePresence initial={false}>
          {list.slice(0, shown).map((a) => {
            const f = following(a);
            return (
              <motion.li key={a.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 rounded-3xl border border-line bg-surface p-3">
                <span className="relative shrink-0">
                  <Img src={a.photo} className="h-14 w-14 border-2 border-line" rounded="rounded-full" />
                  {a.online && <span className="absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-surface bg-neon" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate font-display text-lg font-bold">{a.name}</span>
                    {a.tag && <span className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${tagTone[a.tag]}`}>{a.tag === "Admin" ? <ShieldCheck size={11} /> : a.tag === "VIP" ? <Star size={11} /> : null} {a.tag}</span>}
                  </p>
                  <p className="truncate text-sm text-muted">{a.major} {a.year}</p>
                  <span className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${a.shared ? "bg-neon/10 text-neon" : "bg-surface-2 text-white/70"}`}>
                    {a.shared ? `Both in ${a.shared}` : a.mutual ? `${a.mutual} mutual friend${a.mutual > 1 ? "s" : ""}` : "New face 👋"}
                  </span>
                </div>
                <button
                  onClick={() => follow(a)}
                  aria-pressed={f}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${f ? "bg-surface-2 text-white/80" : "bg-brand glow-brand"}`}
                >
                  {f ? <><Check size={15} /> Following</> : <><UserPlus size={15} /> Follow</>}
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {list.length === 0 && <p className="mt-4 rounded-2xl border border-dashed border-line py-10 text-center text-muted">No one matches "{q}" 👀</p>}
      {shown < list.length && (
        <button onClick={() => setShown((s) => s + 20)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-3xl border border-line bg-surface py-4 font-semibold">
          Show {Math.min(20, list.length - shown)} more of {list.length - shown} <ChevronDown size={17} />
        </button>
      )}

      <Link to="/settings#privacy" className="mt-5 flex items-center gap-4 rounded-3xl border border-line bg-surface p-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2"><EyeOff size={20} /></span>
        <span className="flex-1">
          <span className="block">Only students who chose to be visible are shown.</span>
          <span className="block text-sm font-semibold text-brand-soft">
            {user ? `You're ${settings.showInGoing ? "visible" : "hidden"} — manage in Settings → Privacy` : "Manage your visibility in Settings → Privacy"}
          </span>
        </span>
        <ChevronRight size={18} className="text-muted" />
      </Link>
    </section>
  );
}
