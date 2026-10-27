import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, ArrowRight, Check, ChevronDown, GraduationCap, Heart, LayoutGrid, List, MapPin, Mic, Search, SlidersHorizontal, Users, Zap } from "lucide-react";
import Img from "../components/Img";
import AIBadge from "../components/AIBadge";
import CampusSheet from "../components/CampusSheet";
import { useAppStore } from "../context/AppStore";
import { aiSearch } from "../lib/ai";
import { exploreEvents, genres, popularClubs } from "../data/appData";

const timeChips = [
  { id: "week", label: "This Week", icon: true },
  { id: "today", label: "Today" },
  { id: "weekend", label: "This Weekend" },
  { id: "free", label: "Free Entry", dot: true },
];

function ExploreCard({ e, liked, onLike, list }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={`group overflow-hidden rounded-2xl border border-line bg-surface ${list ? "flex" : ""}`}
    >
      <Link to={`/events/${e.id}`} className={`relative block ${list ? "w-36 shrink-0" : ""}`}>
        <Img src={e.image} className={list ? "h-full" : "aspect-[4/5] sm:aspect-[4/3]"} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        <span className="absolute top-2.5 left-2.5 rounded-md bg-brand px-2 py-0.5 text-[10px] font-bold uppercase">{e.genre}</span>
        <div className="absolute bottom-2.5 left-2.5 flex gap-1.5">
          <span className="rounded-md bg-neon px-2 py-0.5 text-[10px] font-bold text-ink uppercase">
            {e.price ? `$${e.price} Pass` : "Free"}
          </span>
          {e.extra && <span className="rounded-md bg-hot px-2 py-0.5 text-[10px] font-bold">{e.extra}</span>}
        </div>
      </Link>
      <button
        onClick={() => onLike(e.id)}
        aria-label="Save event"
        className={`absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full bg-black/50 backdrop-blur ${list ? "hidden" : ""}`}
      >
        <Heart size={15} className={liked ? "fill-hot text-hot" : ""} />
      </button>
      <div className="p-3.5">
        <p className="text-[11px] font-semibold text-neon">{e.dateLabel}</p>
        <Link to={`/events/${e.id}`} className="mt-1 block font-display leading-snug font-semibold hover:text-neon">
          {e.title}
        </Link>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted"><MapPin size={12} /> {e.venue}</p>
      </div>
    </motion.article>
  );
}

export default function Explore() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [campusOpen, setCampusOpen] = useState(false);
  const { campus, isSaved, toggleSave } = useAppStore();
  const [time, setTime] = useState("week");
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("trending");
  const [list, setList] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [ai, setAi] = useState(null); // AI-understood filters from Vibe Search
  const [thinking, setThinking] = useState(false);

  // ✨ Vibe Search: natural language → filters
  const runAI = async (e) => {
    e?.preventDefault();
    if (q.trim().length < 3) return;
    setThinking(true);
    const res = await aiSearch(q.trim());
    setAi(res);
    setThinking(false);
  };
  const clearAI = () => { setAi(null); setQ(""); };
  const tryPrompt = async (p) => {
    setQ(p);
    setThinking(true);
    setAi(await aiSearch(p));
    setThinking(false);
  };

  // Each thing the AI understood becomes a removable chip
  const catNames = { tech: "Tech 💻", music: "Music 🎧", film: "Film 🎬", sports: "Sports ⚡", comedy: "Comedy 🎤" };
  const whenNames = { today: "Tonight", weekend: "This Weekend", week: "This Week", next: "Next Week" };
  const aiChips = ai
    ? [
        ai.category && ai.category !== "all" && { key: "category", label: catNames[ai.category] || ai.category, clear: { category: "all" } },
        ai.when && ai.when !== "any" && { key: "when", label: whenNames[ai.when] || ai.when, clear: { when: "any" } },
        ai.freeOnly && { key: "free", label: "Free Entry 🎟️", clear: { freeOnly: false } },
        ...(ai.keywords || []).map((k) => ({ key: `kw-${k}`, label: `"${k}"`, clear: { keywords: ai.keywords.filter((x) => x !== k) } })),
      ].filter(Boolean)
    : [];

  const results = useMemo(() => {
    let r = exploreEvents.filter((e) => {
      const text = `${e.title} ${e.venue} ${e.genre}`.toLowerCase();
      if (ai) {
        if (ai.category && ai.category !== "all" && e.category !== ai.category) return false;
        if (ai.freeOnly && e.price !== 0) return false;
        if (ai.when === "today" && e.id !== "solar-rave") return false;
        if (ai.when && !["any", "today"].includes(ai.when) && e.when !== ai.when) return false;
        if (ai.keywords?.length && !ai.keywords.some((k) => text.includes(k))) return false;
        return true;
      }
      if (q && !text.includes(q.toLowerCase())) return false;
      if (genre !== "all" && e.category !== genre) return false;
      if (time === "free") return e.price === 0;
      if (time === "today") return e.when === "week" && e.id === "solar-rave";
      if (time === "weekend") return e.when === "weekend";
      return true;
    });
    if (sort === "popular") r = [...r].sort((a, b) => b.claimed - a.claimed);
    if (sort === "soonest") r = [...r]; // already in date order
    return r;
  }, [q, time, genre, sort, ai]);

  const toggleLike = (id) => toggleSave(id);

  return (
    <section className="mx-auto max-w-5xl px-4 py-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" /> Live campus radar
          </p>
          <h1 className="flex items-center gap-2 font-display text-4xl font-bold">
            Find Your Vibe <span className="rounded-md bg-brand/30 px-2 py-0.5 text-[10px] font-bold tracking-widest text-brand-soft uppercase">AI Beta</span>
          </h1>
        </div>
        <button onClick={() => setCampusOpen(true)} aria-label={`Campus: ${campus.name}. Change campus`} className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-2 text-sm transition hover:border-brand">
          <GraduationCap size={15} /> {campus.short} <ChevronDown size={14} />
        </button>
        <CampusSheet open={campusOpen} onClose={() => setCampusOpen(false)} />
      </div>

      {/* Search */}
      <div className="mt-5 flex gap-2">
        <form onSubmit={runAI} className="flex flex-1 items-center gap-2 rounded-2xl border border-line bg-surface py-2 pr-2 pl-4 focus-within:border-brand">
          <Search size={18} className="shrink-0 text-muted" />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); if (ai) setAi(null); }}
            placeholder='Try "free tech stuff this weekend"'
            aria-label="Search events or describe your vibe"
            className="w-full min-w-0 bg-transparent py-1.5 outline-none placeholder:text-muted"
          />
          {q.trim().length >= 3 ? (
            <button disabled={thinking} className="flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-brand to-hot px-3 py-2 text-xs font-bold glow-brand disabled:opacity-70">
              <Sparkles size={13} className={thinking ? "animate-spin" : ""} /> {thinking ? "Thinking" : "Ask AI"}
            </button>
          ) : (
            <Mic size={17} className="mr-2 shrink-0 text-muted" />
          )}
        </form>
        <button
          onClick={() => setShowFilters(!showFilters)}
          aria-label="Filters"
          className="relative grid w-14 place-items-center rounded-2xl border border-line bg-surface"
        >
          <SlidersHorizontal size={19} />
          {genre !== "all" && <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-neon" />}
        </button>
      </div>

      {/* What the AI understood */}
      <AnimatePresence>
        {ai && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 rounded-2xl border border-brand/40 bg-gradient-to-r from-brand/25 to-hot/15 px-4 py-3">
            <Sparkles size={16} className="shrink-0 text-neon" />
            <p className="min-w-0 flex-1 text-sm"><span className="text-muted">Showing:</span> <b>{ai.summary}</b></p>
            <AIBadge source={ai.source} />
            <button onClick={clearAI} aria-label="Clear AI search" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black/30"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Genre filter panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 flex flex-wrap gap-2 rounded-2xl border border-line bg-surface p-3">
              {genres.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGenre(g.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    genre === g.id ? "bg-neon text-ink" : "bg-surface-2 text-white/80"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI filter chips (tap to remove one) */}
      {ai && aiChips.length > 0 && (
        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
          {aiChips.map((c) => (
            <button
              key={c.key}
              onClick={() => setAi({ ...ai, ...c.clear })}
              aria-label={`Remove filter ${c.label}`}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-neon px-3.5 py-2 text-sm font-bold text-ink transition hover:brightness-95"
            >
              {c.label} <Check size={14} />
            </button>
          ))}
        </div>
      )}

      {/* Time chips */}
      <div className={`no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 ${ai ? "hidden" : ""}`}>
        {timeChips.map((c) => (
          <button
            key={c.id}
            onClick={() => setTime(c.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              time === c.id ? "bg-brand glow-brand" : c.dot ? "border border-neon text-neon" : "border border-line bg-surface text-white/80"
            }`}
          >
            {c.icon && <Zap size={14} />}
            {c.dot && <span className="h-1.5 w-1.5 rounded-full bg-neon" />}
            {c.label}
          </button>
        ))}
      </div>

      {!ai && (<>
      {/* Popular clubs */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
          <Users size={18} className="text-hot" /> Popular Clubs
        </h2>
        <Link to="/clubs" className="flex items-center gap-1 text-sm font-semibold text-neon">
          See All <ArrowRight size={14} />
        </Link>
      </div>
      <div className="no-scrollbar -mx-4 mt-4 flex gap-5 overflow-x-auto px-4">
        {popularClubs.map((c) => (
          <Link key={c.id} to={`/clubs/${c.id}`} className="shrink-0 text-center">
            <span className="relative mx-auto block h-20 w-20 rounded-full bg-gradient-to-br from-brand via-hot to-neon p-[2px]">
              <Img src={c.logo} className="h-full w-full border-2 border-ink" rounded="rounded-full" />
              {c.following && (
                <span className="absolute right-0 bottom-0 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-brand">
                  <Check size={12} />
                </span>
              )}
            </span>
            <p className="mt-2 text-sm font-semibold">{c.name}</p>
            <p className="text-xs text-muted">{c.fans} fans</p>
          </Link>
        ))}
      </div>

      </>)}

      {/* Events */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {ai ? (
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
            <Sparkles size={20} className="text-neon" /> <span><span className="text-neon">{results.length}</span> event{results.length === 1 ? "" : "s"} matched your vibe</span>
          </h2>
        ) : (
          <h2 className="font-display text-xl font-semibold">
            Events For You <span className="ml-1 text-xs font-bold text-muted">{results.length} HOT</span>
          </h2>
        )}
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-line bg-surface px-3 py-2 text-sm outline-none"
          >
            <option value="trending">Trending</option>
            <option value="popular">Most going</option>
            <option value="soonest">Soonest</option>
          </select>
          <div className="flex rounded-xl border border-line bg-surface p-1">
            <button onClick={() => setList(false)} aria-label="Grid view" className={`rounded-lg p-1.5 ${!list ? "bg-surface-2" : "text-muted"}`}>
              <LayoutGrid size={16} />
            </button>
            <button onClick={() => setList(true)} aria-label="List view" className={`rounded-lg p-1.5 ${list ? "bg-surface-2" : "text-muted"}`}>
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      <motion.div layout className={`mt-4 grid gap-4 ${list ? "grid-cols-1 md:grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
        <AnimatePresence mode="popLayout">
          {results.map((e) => (
            <div key={e.id} className="relative">
              <ExploreCard e={e} list={list} liked={isSaved(e.id)} onLike={toggleLike} />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <p className="mt-6 rounded-2xl border border-dashed border-line py-12 text-center text-muted">
          Nothing matches yet — try another vibe 👀
        </p>
      )}
      {/* Prompt ideas for Vibe Search */}
      <div className="mt-8 rounded-3xl border border-line bg-surface p-5">
        <p className="flex items-center gap-2 font-semibold"><Sparkles size={16} className="text-brand-soft" /> Try other prompt vibes:</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Free stuff tonight", "Chill comedy this weekend", "Hackathons next week", "Movie night 🎬"].map((p) => (
            <button key={p} onClick={() => tryPrompt(p)} disabled={thinking} className="rounded-full border border-line bg-surface-2 px-3.5 py-2 text-sm hover:border-brand disabled:opacity-50">
              "{p}"
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
