import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bookmark, Clock, RefreshCw, Sparkles, Target } from "lucide-react";
import toast from "react-hot-toast";
import Img from "./Img";
import AIBadge from "./AIBadge";
import { aiRecommend } from "../lib/ai";
import { exploreEvents, me } from "../data/appData";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";

// "Picked for you" — AI recommendations with a one-line reason each
export default function ForYou({ compact = false }) {
  const { profile } = useAuth();
  const [state, setState] = useState({ loading: true, picks: [], source: null });
  const { isSaved, toggleSave } = useAppStore();

  const interests = (profile?.interests?.length ? profile.interests : me.interests).map((i) => i.text || i);

  const load = async () => {
    setState((s) => ({ ...s, loading: true }));
    const res = await aiRecommend({ interests, events: exploreEvents });
    const picks = (res.picks || [])
      .map((p) => ({ ...p, event: exploreEvents.find((e) => e.id === p.id) }))
      .filter((p) => p.event);
    setState({ loading: false, picks, source: res.source });
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section>
      <div className="flex items-center justify-between gap-2">
        <h2 className={`flex items-center gap-2 font-display font-bold ${compact ? "text-xl" : "text-3xl md:text-4xl"}`}>
          <Target size={compact ? 19 : 26} className="text-neon" /> Picked For You
        </h2>
        <div className="flex items-center gap-2">
          <AIBadge source={state.source} />
          <button onClick={load} aria-label="Refresh picks" className="grid h-8 w-8 place-items-center rounded-full bg-surface-2">
            <RefreshCw size={14} className={state.loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>
      <p className="mt-1 text-sm text-muted">Based on your interests — the more you RSVP, the smarter this gets.</p>
      {state.loading && (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-brand-soft"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-soft" /> Updating AI picks in real-time…</p>
      )}

      <div className={`mt-4 ${compact ? "no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4" : "grid gap-4 sm:grid-cols-3"}`}>
        {state.loading
          ? [0, 1, 2].map((i) => (
              <div key={i} className={`rounded-3xl border border-line bg-surface p-3 ${compact ? "w-[78%] shrink-0" : ""}`} aria-hidden="true">
                <div className="aspect-[16/10] animate-pulse rounded-2xl bg-surface-2" />
                <div className="mt-3 h-3 w-2/3 animate-pulse rounded-full bg-neon/30" />
                <div className="mt-2 h-4 w-5/6 animate-pulse rounded-full bg-surface-2" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded-full bg-surface-2" />
              </div>
            ))
          : state.picks.map(({ event: e, reason }, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`relative ${compact ? "w-[78%] shrink-0 snap-start" : ""}`}
              >
                <article className="overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-brand">
                  <Link to={`/events/${e.id}`} className="relative block">
                    <Img src={e.image} className="aspect-[16/10]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-neon px-2 py-0.5 text-[10px] font-bold text-ink uppercase">{e.genreLong || e.genre}</span>
                  </Link>
                  <button
                    onClick={() => toggleSave(e.id)}
                    aria-label={isSaved(e.id) ? "Unsave" : "Save"}
                    className="absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full bg-black/55 backdrop-blur"
                  >
                    <Bookmark size={15} className={isSaved(e.id) ? "fill-neon text-neon" : ""} />
                  </button>
                  <div className="p-4">
                    <p className="flex items-center gap-1 text-xs font-semibold text-neon"><Sparkles size={12} /> {reason}</p>
                    <Link to={`/events/${e.id}`} className="mt-1 block truncate font-display text-lg font-bold hover:text-neon">{e.title}</Link>
                    <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted"><Clock size={11} /> {e.dateLabel} • {e.venue}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-neon uppercase">{e.price ? `$${e.price} pass` : "Free"} • {e.capacity - e.claimed} left</span>
                      <Link to={`/events/${e.id}`} className="rounded-full bg-brand px-4 py-1.5 text-xs font-bold glow-brand">RSVP</Link>
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
      </div>
    </section>
  );
}
