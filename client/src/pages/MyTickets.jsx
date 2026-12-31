import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, History, MapPin, QrCode, Radar, Ticket, Wallet, Zap, ArrowRight, Check } from "lucide-react";
import Img from "../components/Img";
import { me, tickets, getEvent } from "../data/appData";
import { useAppStore } from "../context/AppStore";
import { useAuth } from "../context/AuthContext";

const labelTone = {
  neon: "bg-neon/15 text-neon",
  brand: "bg-brand/25 text-brand-soft",
  muted: "bg-surface-2 text-muted",
};
const btnTone = {
  neon: "bg-neon text-ink",
  brand: "bg-brand text-white",
  muted: "bg-surface-2 text-white",
};

function Stub({ t }) {
  const past = t.status === "past";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={`overflow-hidden rounded-3xl border border-line bg-surface ${past ? "opacity-80" : ""}`}
    >
      <div className="flex gap-4 p-4">
        <div className="relative h-28 w-28 shrink-0">
          <Img src={t.image} className={`h-full w-full ${past ? "grayscale" : ""}`} rounded="rounded-2xl" />
          <span className="absolute bottom-2 left-2 text-xs font-bold uppercase">{t.tag}</span>
        </div>
        <div className="min-w-0">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${labelTone[t.tone]}`}>
            {past ? <Check size={11} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />} {t.label}
          </span>
          <h3 className="mt-2 truncate font-display text-xl font-semibold">{t.title}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/80"><Clock size={14} /> {t.when}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} /> {t.where}</p>
        </div>
      </div>

      <div className="relative flex items-center">
        <span className="absolute -left-3 h-6 w-6 rounded-full bg-ink" />
        <span className="mx-5 w-full border-t-2 border-dashed border-line" />
        <span className="absolute -right-3 h-6 w-6 rounded-full bg-ink" />
      </div>

      <div className="flex items-center gap-2 p-4">
        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${t.tone === "brand" ? "bg-brand/20 text-brand-soft" : "bg-surface-2"}`}>{t.lane}</span>
        <span className="hidden text-xs text-muted sm:inline">{t.seat}</span>
        {past ? (
          <Link to={`/events/${t.eventId}`} className="ml-auto rounded-full bg-surface-2 px-4 py-2 text-sm font-semibold">Event page</Link>
        ) : (
          <Link
            to={`/tickets/${t.id}`}
            state={{ eventId: undefined }}
            className={`ml-auto flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${btnTone[t.tone]}`}
          >
            <QrCode size={15} /> View QR <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export default function MyTickets() {
  const { user } = useAuth();
  const [tab, setTab] = useState("upcoming");
  const { myTickets } = useAppStore();
  // Passes you claimed (newest first), then the demo passes — one per event
  const claimed = myTickets.map((t) => {
    const e = getEvent(t.eventId);
    return {
      id: t.id, eventId: t.eventId, title: e.title, label: "Confirmed Pass", tone: "brand",
      tag: e.genre || e.category, when: e.dateLabel, where: e.venue, lane: "General Admission",
      seat: `Pass • #${t.id.slice(3, 8)}`, image: e.image, status: "upcoming",
    };
  });
  const upcoming = [...claimed, ...tickets.filter((t) => t.status === "upcoming" && !myTickets.some((m) => m.eventId === t.eventId))];
  const past = tickets.filter((t) => t.status === "past");
  const shown = tab === "upcoming" ? upcoming : past;

  return (
    <section className="mx-auto max-w-2xl px-4 py-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="flex items-center gap-2 font-display text-4xl font-bold">
            Passes & Stubs <span className="h-2.5 w-2.5 rounded-full bg-neon" />
          </h1>
          <p className="mt-1 text-sm">
            <b className="tracking-wider text-neon uppercase">{upcoming.length} active</b>
            <span className="text-muted"> • {user?.displayName || me.name} {me.studentId}</span>
          </p>
        </div>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-surface-2">
          <Wallet size={22} />
          <span className="absolute -right-0.5 -bottom-0.5 grid h-5 w-5 place-items-center rounded-full bg-neon text-ink"><Check size={12} /></span>
        </span>
      </div>

      {/* Tabs */}
      <div className="relative mt-5 grid grid-cols-2 rounded-full border border-line bg-surface p-1">
        {[
          { id: "upcoming", label: `Upcoming (${upcoming.length})`, Icon: Ticket },
          { id: "past", label: `Past (${past.length})`, Icon: History },
        ].map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setTab(id)} className="relative z-10 flex items-center justify-center gap-2 rounded-full py-3 font-semibold">
            {tab === id && <motion.span layoutId="tix-tab" className="absolute inset-0 -z-10 rounded-full bg-brand glow-brand" />}
            <Icon size={17} /> {label}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-4">
        <AnimatePresence mode="popLayout">
          {shown.map((t) => <Stub key={t.id} t={t} />)}
        </AnimatePresence>
      </div>

      {tab === "upcoming" && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/20 text-brand-soft"><Radar size={20} /></span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Campus Gate Radar</p>
            <p className="truncate text-sm text-muted">Fast-lane queues open 45m before doors</p>
          </div>
          <span className="rounded-md bg-neon/15 px-2 py-1 text-[10px] font-bold text-neon uppercase">Live Ops</span>
        </div>
      )}

      <div className="mt-8 rounded-3xl border border-line bg-gradient-to-b from-brand/15 to-surface p-8 text-center">
        <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-surface-2">
          <Radar size={32} className="text-brand-soft" />
          <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-neon" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold">Looking for your next move?</h2>
        <p className="mt-2 text-muted">Discover campus raves, hackathons, and secret pop-ups happening tonight around campus.</p>
        <Link to="/explore" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand">
          <Zap size={18} /> Explore Events ⚡
        </Link>
      </div>
    </section>
  );
}
