import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AudioLines, BadgeCheck, CalendarDays, ChevronDown, Clock, DoorOpen, Ellipsis, Eye, MapPin,
  Pencil, Plus, Radio, ScanLine, SlidersHorizontal, Ticket, TrendingUp, UserPlus, Users, Zap,
} from "lucide-react";
import Img from "../components/Img";
import Progress from "../components/Progress";
import AreaChart from "../components/AreaChart";
import DashboardFilter, { DEFAULT_FILTER, activeCount, applyFilter } from "../components/DashboardFilter";
import FeedbackInsights from "../components/FeedbackInsights";
import { dashboard } from "../data/appData";
import { useAppStore } from "../context/AppStore";

const statIcons = { calendar: CalendarDays, ticket: Ticket, scan: ScanLine, radio: Radio };
const ranges = { "30D": 30, "90D": 30, ALL: 30 }; // swap in real series per range later

export default function Dashboard() {
  const { myEvents } = useAppStore();
  // Events you published come first
  const d = { ...dashboard, events: [...myEvents, ...dashboard.events] };
  const [range, setRange] = useState("30D");
  const [tab, setTab] = useState("active");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const filtering = activeCount(filter) > 0;
  // With filters on, the sheet decides what's shown; otherwise the tabs do
  const list = filtering ? applyFilter(d.events, filter) : d.events.filter((e) => e.status === tab);
  const counts = Object.fromEntries(["active", "draft", "past"].map((k) => [k, d.events.filter((e) => e.status === k).length]));
  const newSignups = d.rsvpSeries.slice(-ranges[range]).reduce((a, b) => a + b, 0);

  return (
    <section className="mx-auto max-w-5xl px-4 py-6">
      {/* Club header */}
      <div className="flex items-center gap-3">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-2"><AudioLines size={24} className="text-brand-soft" /></span>
        <div className="flex-1">
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold">{d.club} <BadgeCheck size={18} className="text-neon" /></h1>
          <p className="text-sm text-muted">{d.affiliation}</p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-neon/15 px-3 py-1.5 text-[11px] font-bold text-neon uppercase sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Organizer
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 text-sm">
        <span className="flex items-center gap-2"><CalendarDays size={16} /> {d.term}</span>
        <span className="flex items-center gap-1 text-brand-soft">Last 30 Days <ChevronDown size={14} /></span>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {d.stats.map((s, i) => {
          const Icon = statIcons[s.icon];
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-start justify-between">
                <p className="text-sm text-white/80">{s.label}</p>
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2"><Icon size={15} /></span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold">{s.value}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-neon"><TrendingUp size={12} /> {s.delta}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Gate check-in */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neon/20 bg-neon/5 p-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2"><DoorOpen size={19} className="text-neon" /></span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-sm font-bold tracking-wider text-neon uppercase">Gate B Check-in <span className="h-1.5 w-1.5 rounded-full bg-neon" /></p>
          <p className="truncate text-sm text-white/80">Door scanner ready • <Link to="/dashboard/live/solar-rave" className="font-semibold text-neon underline-offset-2 hover:underline">Open Live Ops</Link></p>
        </div>
        <Link to="/scanner" className="flex items-center gap-1.5 rounded-xl bg-neon px-4 py-2.5 font-bold text-ink glow-neon">
          <ScanLine size={17} /> Scan
        </Link>
      </div>

      {/* Chart */}
      <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-widest text-muted uppercase">Velocity tracking</p>
            <h2 className="font-display text-2xl font-bold">RSVP Growth</h2>
            <p className="mt-1 flex items-center gap-1 text-sm text-neon"><Zap size={14} /> +{newSignups.toLocaleString()} new signups</p>
          </div>
          <div className="flex rounded-full bg-surface-2 p-1 text-xs font-bold">
            {Object.keys(ranges).map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`rounded-full px-3 py-1 ${range === r ? "bg-brand" : "text-muted"}`}>{r}</button>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <AreaChart data={d.rsvpSeries} labels={["Oct 01", "Oct 10", "Oct 20", "Today"]} />
        </div>
      </div>

      {/* AI feedback */}
      <div className="mt-4">
        <FeedbackInsights />
      </div>

      {/* Events */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold">Your Events <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-sm">{d.stats[0].value}</span></h2>
        <button onClick={() => setFilterOpen(true)} className="relative flex items-center gap-1.5 text-sm font-semibold text-brand-soft">
          Filter <SlidersHorizontal size={15} />
          {filtering && <span className="absolute -top-2 -right-3 grid h-5 w-5 place-items-center rounded-full bg-neon text-[10px] font-bold text-ink">{activeCount(filter)}</span>}
        </button>
      </div>
      {filtering ? (
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-brand/40 bg-brand/10 px-4 py-2.5 text-sm">
          <SlidersHorizontal size={15} className="text-brand-soft" />
          <span className="flex-1">Showing <b>{list.length}</b> filtered event{list.length === 1 ? "" : "s"}</span>
          <button onClick={() => setFilter(DEFAULT_FILTER)} className="font-semibold text-neon">Clear</button>
        </div>
      ) : (
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {[{ id: "active", label: `Active (${counts.active})` }, { id: "draft", label: `Drafts (${counts.draft})` }, { id: "past", label: `Past Archive (${counts.past})` }].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${tab === t.id ? "bg-white text-ink" : "border border-line bg-surface"}`}>{t.label}</button>
        ))}
      </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {list.map((e) => {
          const pct = e.capacity ? Math.round((e.rsvps / e.capacity) * 100) : 0;
          return (
            <article key={e.id} className="min-w-0 rounded-2xl border border-line bg-surface p-4">
              <div className="flex gap-3">
                <div className="relative h-20 w-20 shrink-0">
                  <Img src={e.image} className="h-full w-full" rounded="rounded-xl" />
                  {e.live && <span className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-neon"><span className="h-1 w-1 rounded-full bg-neon" /> LIVE</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate font-display text-lg font-semibold">{e.title}</h3>
                    <Ellipsis size={18} className="shrink-0 text-muted" />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80"><Clock size={12} /> {e.when}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted"><MapPin size={12} /> {e.venue}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-xs">
                <span className="text-muted">Capacity Status</span>
                <span className="font-semibold text-neon">{e.rsvps} / {e.capacity} RSVPs ({pct}%)</span>
              </div>
              <Progress value={e.rsvps} max={e.capacity} className="mt-2" />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {e.chips.map((c, i) => (
                  <span key={c} className={`rounded-md px-2 py-1 text-[11px] font-semibold ${i === 1 ? "bg-neon/15 text-neon" : "bg-surface-2 text-white/80"}`}>
                    {i === 0 && e.live && <Users size={11} className="mr-1 inline" />}{c}
                  </span>
                ))}
                <span className="ml-auto flex gap-2">
                  <Link to="/create" className="flex items-center gap-1 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold"><Pencil size={12} /> Edit</Link>
                  <Link to={e.live ? `/dashboard/live/${e.id}` : `/events/${e.id}`} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${e.live ? "bg-brand" : "bg-surface-2"}`}>
                    <Eye size={12} /> {e.live ? "Live View" : "View"}
                  </Link>
                </span>
              </div>
            </article>
          );
        })}
        {list.length === 0 && <p className="col-span-full rounded-2xl border border-dashed border-line py-10 text-center text-muted">Nothing here yet.</p>}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
        <div className="flex -space-x-2">
          {["AL", "DK"].map((i, n) => <span key={i} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-surface text-xs font-bold ${n ? "bg-neon text-ink" : "bg-brand"}`}>{i}</span>)}
          <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-surface bg-surface-2 text-xs">+4</span>
        </div>
        <div className="flex-1"><p className="font-semibold">Sound Lab Co-Organizers</p><p className="text-xs text-muted">6 officers active now</p></div>
        <UserPlus size={18} className="text-muted" />
      </div>

      {/* Floating create button */}
      <Link
        to="/create"
        className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+10.5rem)] z-40 flex items-center gap-2 rounded-full bg-brand px-6 py-4 font-semibold glow-brand md:bottom-24"
      >
        <Plus size={19} /> Create Event
      </Link>
      <DashboardFilter open={filterOpen} onClose={() => setFilterOpen(false)} events={d.events} value={filter} onApply={setFilter} />
    </section>
  );
}
