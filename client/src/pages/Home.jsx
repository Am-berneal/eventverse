import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Radio, TrendingUp, Users, BadgeCheck } from "lucide-react";
import toast from "react-hot-toast";
import FeaturedEvent from "../components/FeaturedEvent";
import PassCard from "../components/PassCard";
import EventCard from "../components/EventCard";
import ClubCard from "../components/ClubCard";
import MobileHome from "../components/MobileHome";
import ForYou from "../components/ForYou";
import { useAuth } from "../context/AuthContext";
import { categories, events, featuredEvent, clubs } from "../data/mockData";
import { getEvent } from "../data/appData";

const timeTabs = [
  { id: "today", label: "Today" },
  { id: "weekend", label: "This Weekend" },
  { id: "next", label: "Next Week" },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [category, setCategory] = useState("all");
  const [timeTab, setTimeTab] = useState(null); // null = show all

  const filtered = useMemo(
    () =>
      events.filter(
        (e) =>
          (category === "all" || e.category === category) &&
          (!timeTab || e.when_filter === timeTab)
      ),
    [category, timeTab]
  );

  // Opens the event page, where the student can RSVP and get their QR pass
  const handleTicket = (event) => {
    navigate(getEvent(event.id) ? `/events/${event.id}` : "/events/solar-rave");
  };

  const handleShare = async (event) => {
    const url = `${window.location.origin}/events/${event.id}`;
    try {
      if (navigator.share) await navigator.share({ title: event.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied!");
      }
    } catch {
      /* user closed the share sheet */
    }
  };

  return (
    <>
      {/* Phones get the app-style feed from the Stitch mobile screen */}
      <div className="md:hidden">
        <MobileHome />
      </div>

      <div className="hidden md:block">
      {/* ───── Hero ───── */}
      <section className="hero-bg border-b border-line">
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-10">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-neon" /> 42 live events this week
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5">
              <Users size={12} className="text-neon" /> 1.8k students attending
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5">
              <Radio size={12} className="text-neon" /> Live venue check-in on
            </span>
          </div>

          <div className="mt-8 flex items-center gap-2">
            <span className="rounded bg-neon px-2 py-0.5 text-[10px] font-bold text-ink uppercase">
              Campus Hub
            </span>
            <span className="text-[10px] tracking-widest text-muted uppercase">Metro District</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
          >
            What's popping on campus tonight? 🔥
          </motion.h1>
          <p className="mt-4 max-w-xl text-white/70">
            Discover underground raves, hackathons, club formals, and rooftop acoustic sets. RSVP
            in one tap & flash your QR pass at the door.
          </p>

          {/* Category chips */}
          <div className="no-scrollbar mt-7 -mx-4 flex gap-2 overflow-x-auto px-4">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === c.id
                    ? "bg-brand text-white glow-brand"
                    : "border border-line bg-surface/70 text-white/80 hover:border-white/30"
                }`}
              >
                {c.label} ({c.emoji})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Featured + Pass ───── */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 lg:grid-cols-[1fr_340px]">
        <FeaturedEvent event={featuredEvent} onRsvp={handleTicket} onShare={handleShare} />
        <PassCard event={featuredEvent} userName={user?.displayName || "guest"} />
      </section>

      {/* ───── AI picks ───── */}
      {user && (
        <section className="mx-auto max-w-7xl px-4 pb-12">
          <ForYou />
        </section>
      )}

      {/* ───── Upcoming events ───── */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
          <TrendingUp size={13} /> Trending across quad & halls
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Upcoming Campus Events</h2>
          <div className="flex gap-1 rounded-full border border-line bg-surface p-1">
            {timeTabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTimeTab(timeTab === t.id ? null : t.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  timeTab === t.id ? "bg-neon/15 text-neon" : "text-white/70 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((e) => (
              <EventCard key={e.id} event={e} onGetTicket={handleTicket} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-7 rounded-2xl border border-dashed border-line py-14 text-center text-muted">
            No events match this vibe yet — try another filter 👀
          </div>
        )}
      </section>

      {/* ───── Clubs ───── */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
          <BadgeCheck size={13} /> Verified organizations
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Campus Clubs Spotlight</h2>
          <button
            onClick={() => navigate("/clubs")}
            className="flex items-center gap-1 text-xs font-bold text-neon"
          >
            Explore All 120+ Clubs <ArrowRight size={13} />
          </button>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clubs.map((c) => (
            <ClubCard key={c.id} club={c} />
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
