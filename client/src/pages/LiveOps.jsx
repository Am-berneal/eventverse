import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, BarChart3, CalendarClock, CircleCheck, Download, EllipsisVertical, Gauge, Hourglass, MapPin, Megaphone,
  Mic, Radio, ScanLine, Search, Send, ShieldCheck, Signal, Star, TrendingUp, TriangleAlert, Undo2, UserCheck, Zap, Flashlight,
} from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import Sheet from "../components/Sheet";
import Progress from "../components/Progress";
import AreaChart from "../components/AreaChart";
import ComingSoon from "./ComingSoon";
import { getEvent, getClub } from "../data/appData";
import { attendees } from "../data/socialData";
import { useAppStore } from "../context/AppStore";

const CAPACITY = 100;
const START = Date.now() - (1 * 3600 + 42 * 60 + 23) * 1000; // doors opened 1h42m ago
const pad = (n) => String(n).padStart(2, "0");
const clock = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s / 60) % 60))}:${pad(s % 60)}`;
};
const timeAt = (minsAfter10) => {
  const d = new Date(2026, 9, 24, 22, 0);
  d.setMinutes(d.getMinutes() + minsAfter10);
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};
// Check-ins every 15 min since doors (for the chart)
const series = [4, 9, 16, 28, 44, 52, 58, 61, 64];
const templates = [
  "📍 Gate A is moving faster — head there for quick entry!",
  "🌧️ Light rain expected — free ponchos at the info tent.",
  "🔊 Headliner goes on in 15 minutes!",
  "💧 Free water refill station is now open by the stage.",
];

const initialManifest = attendees.map((a, i) => ({
  ...a,
  status: i < 64 ? "in" : "pending",
  vip: i % 6 === 1,
  gate: ["Gate A", "Gate B", "Crew Gate"][i % 3],
  at: i < 64 ? timeAt(14 + i) : null,
  tickets: i % 9 === 0 ? 2 : 1,
}));

export default function LiveOps() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEvent(id);
  const { addNotification } = useAppStore();
  const [now, setNow] = useState(Date.now());
  const [manifest, setManifest] = useState(initialManifest);
  const [tab, setTab] = useState("in");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(5);
  const [menu, setMenu] = useState(null);
  const [broadcast, setBroadcast] = useState(false);
  const [msg, setMsg] = useState("");
  const [rerouted, setRerouted] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const checkedIn = manifest.filter((m) => m.status === "in");
  const pending = manifest.filter((m) => m.status === "pending");
  const vips = manifest.filter((m) => m.vip);
  const lists = { in: checkedIn, pending, vip: vips };
  const list = useMemo(
    () => lists[tab].filter((m) => `${m.name} ${m.major} ${m.id}`.toLowerCase().includes(q.toLowerCase())),
    [tab, q, manifest] // eslint-disable-line react-hooks/exhaustive-deps
  );

  if (!event) return <ComingSoon title="Event not found" />;
  const club = getClub(event.clubId);
  const pct = Math.round((checkedIn.length / CAPACITY) * 100);
  const gateA = checkedIn.filter((m) => m.gate === "Gate A").length;
  const gateB = checkedIn.filter((m) => m.gate !== "Gate A").length;

  const setStatus = (mid, status) => {
    setManifest((all) => all.map((m) => (m.id === mid ? { ...m, status, at: status === "in" ? new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : null, gate: status === "in" ? "Gate A" : m.gate } : m)));
    setMenu(null);
    toast(status === "in" ? "Checked in manually ✅" : "Check-in undone", { id: "ops" });
  };

  const sendBroadcast = () => {
    if (msg.trim().length < 4) return toast.error("Write a message first");
    addNotification({ type: "system", icon: "zap", tone: "neon", title: `📣 ${club.short}: live update`, body: msg.trim(), to: `/events/${event.id}` });
    toast.success(`Broadcast sent to ${checkedIn.length + pending.length} attendees 📣`);
    setMsg("");
    setBroadcast(false);
  };

  const exportCsv = () => {
    const rows = [["Name", "Major", "Year", "Status", "Gate", "Time", "VIP", "Tickets"], ...manifest.map((m) => [m.name, m.major, m.year, m.status === "in" ? "Checked in" : "Not arrived", m.status === "in" ? m.gate : "", m.at || "", m.vip ? "Yes" : "", m.tickets])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${event.id}-manifest.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast.success("Manifest exported 📄");
  };

  const signal = () => {
    setRerouted(true);
    addNotification({ type: "system", icon: "alarm", tone: "hot", title: "Gate B is busy — use Gate A", body: "Head to the North Amphitheater Lawn entrance for under 30 sec entry.", to: `/events/${event.id}` });
    toast.success("Staff signaled & attendees nudged to Gate A 🚦");
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-5 pb-28">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/dashboard")} aria-label="Back to dashboard" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <span className="text-[11px] font-bold tracking-widest text-muted uppercase">Admin hub</span>
        <span className="flex items-center gap-1.5 rounded-full bg-neon/15 px-2.5 py-1 text-[11px] font-bold text-neon"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" /> LIVE</span>
        <h1 className="font-display text-2xl font-bold">Live Event Ops</h1>
      </div>

      {/* Hero */}
      <div className="mt-4 rounded-3xl border border-line bg-gradient-to-br from-hot/15 via-surface to-surface p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-hot/20 px-2.5 py-1 text-[11px] font-bold text-hot uppercase"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hot" /> Live radar</span>
          <span className="flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-semibold"><BarChart3 size={12} /> {club.name}</span>
          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-xs font-bold text-neon" aria-label="Time since doors opened">⏱ {clock(now - START)}</span>
        </div>
        <h2 className="mt-3 flex flex-wrap items-center gap-2 font-display text-3xl font-bold">
          {event.title.split(":")[0]} <span className="rounded-md bg-neon px-2 py-0.5 text-xs text-ink">{pct}% CAP</span>
        </h2>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin size={14} /> {event.venueLong} • Doors {event.doors?.replace("Doors ", "") || "10:00 PM"}</p>
        <div className="relative mt-4 overflow-hidden rounded-2xl">
          <Img src={event.image} className="aspect-[21/8]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <span className="absolute bottom-2 left-3 text-[11px] font-bold text-white/90">AUDIO: 104 dB PEAK • NETWORK: SECURE</span>
        </div>
        <div className="mt-4 flex gap-2">
          <Link to="/scanner" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-neon py-3.5 font-bold text-ink glow-neon"><ScanLine size={18} /> Scanner</Link>
          <button onClick={() => setBroadcast(true)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-bold glow-brand"><Megaphone size={18} /> Broadcast</button>
          <button onClick={exportCsv} aria-label="Export manifest CSV" className="grid w-14 place-items-center rounded-full bg-surface-2"><Download size={18} /></button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-3xl border border-line bg-surface p-4">
          <p className="flex items-center justify-between text-xs font-bold tracking-widest text-muted uppercase">Checked in <UserCheck size={16} /></p>
          <p className="mt-2 font-display text-3xl font-bold"><span className="text-neon">{checkedIn.length}</span><span className="text-lg text-muted"> /{CAPACITY}</span></p>
          <Progress value={checkedIn.length} max={CAPACITY} solid className="mt-2 h-1.5" />
          <p className="mt-1 text-[11px] text-muted">{pct}% of capacity</p>
        </div>
        <div className="rounded-3xl border border-line bg-surface p-4">
          <p className="flex items-center justify-between text-xs font-bold tracking-widest text-muted uppercase">RSVPs <CalendarClock size={16} /></p>
          <p className="mt-2 font-display text-3xl font-bold">{manifest.length}<span className="text-lg text-muted"> sold</span></p>
          <p className="mt-1 flex items-center gap-1 text-xs text-neon"><TrendingUp size={12} /> +12 walk-ins allowed</p>
        </div>
        <div className="rounded-3xl border border-line bg-surface p-4">
          <p className="flex items-center justify-between text-xs font-bold tracking-widest text-muted uppercase">Pending <Hourglass size={16} /></p>
          <p className="mt-2 font-display text-3xl font-bold text-hot">{pending.length}<span className="text-lg text-muted"> out</span></p>
          <p className="mt-1 text-xs text-muted">Cut-off at 12:15 AM</p>
        </div>
        <div className="rounded-3xl border border-line bg-surface p-4">
          <p className="flex items-center justify-between text-xs font-bold tracking-widest text-muted uppercase">Velocity <Zap size={16} className="text-neon" /></p>
          <p className="mt-2 font-display text-3xl font-bold">18<span className="text-lg text-muted"> /min</span></p>
          <p className="mt-1 flex items-center gap-1 text-xs text-hot"><Gauge size={12} /> Surge load • peak 24/min</p>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-4 rounded-3xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold"><span className="h-2 w-2 rounded-full bg-neon" /> Check-ins over time</h3>
          <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-semibold">Velocity telemetry</span>
        </div>
        <p className="mt-2 w-fit rounded-xl bg-ink/60 px-3 py-1.5 text-sm"><TrendingUp size={14} className="mr-1 inline text-neon" /> Peak rush: <b className="text-neon">16 entries / 15m</b> at 10:45 PM</p>
        <div className="mt-3"><AreaChart data={[...series.slice(0, -1), checkedIn.length]} labels={["10:00", "10:30", "11:00", "11:30", "Now"]} height={170} /></div>
      </div>

      {/* Gates */}
      <div className="mt-4 rounded-3xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold"><Radio size={18} className="text-neon" /> Gate Velocity Balancer</h3>
          <span className="rounded-full bg-brand/30 px-2.5 py-1 text-[11px] font-bold text-brand-soft">Auto-reroute</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-neon/30 bg-neon/5 p-4">
            <p className="flex items-center justify-between font-display text-lg font-bold">Gate A <span className="flex items-center gap-1 rounded-full bg-neon/15 px-2 py-0.5 text-[10px] text-neon"><CircleCheck size={11} /> Flowing</span></p>
            <p className="text-xs text-muted">North Amphitheater Lawn</p>
            <p className="mt-2 text-sm">Processed <b>{gateA}</b> passes</p>
            <p className="text-xs text-muted">Avg wait <b className="text-neon">&lt; 30 sec</b></p>
          </div>
          <div className={`rounded-2xl border p-4 ${rerouted ? "border-line bg-surface-2" : "border-hot/40 bg-hot/10"}`}>
            <p className="flex items-center justify-between font-display text-lg font-bold">Gate B <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] ${rerouted ? "bg-white/10 text-white/80" : "bg-hot/20 text-hot"}`}><TriangleAlert size={11} /> {rerouted ? "Easing" : "Surge"}</span></p>
            <p className="text-xs text-muted">West Stage Arc Entry</p>
            <p className="mt-2 text-sm">Processed <b>{gateB}</b> passes</p>
            <p className="text-xs text-muted">Avg wait <b className="text-hot">{rerouted ? "~1-2 min" : "~3-4 min"}</b></p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-ink/50 p-3 text-sm">
          <Signal size={18} className="shrink-0 text-neon" />
          <span className="flex-1">{rerouted ? "Overflow routed to Gate A. Attendees were notified." : "Advise staff: direct Gate B overflow queue to Gate A path."}</span>
          <button onClick={signal} disabled={rerouted} className="rounded-full bg-neon px-3 py-1.5 text-xs font-bold text-ink disabled:opacity-40">{rerouted ? "Sent" : "Signal"}</button>
        </div>
      </div>

      {/* Manifest */}
      <div className="mt-6 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold">Live Manifest</h3>
        <span className="text-xs text-muted">{checkedIn.length} of {manifest.length} on-premise</span>
      </div>
      <label className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 focus-within:border-brand">
        <Search size={17} className="text-muted" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setShown(5); }} placeholder="Search by student, ticket #, or major…" aria-label="Search manifest" className="w-full bg-transparent outline-none placeholder:text-muted" />
        <Mic size={16} className="text-muted" />
      </label>
      <div role="tablist" className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
        {[["in", `Checked in (${checkedIn.length})`], ["pending", `Not yet (${pending.length})`], ["vip", `⭐ VIP (${vips.length})`]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setShown(5); }} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${tab === k ? "bg-white text-ink" : "border border-line bg-surface"}`}>{l}</button>
        ))}
      </div>

      <ul className="mt-3 space-y-2">
        <AnimatePresence initial={false}>
          {list.slice(0, shown).map((m) => (
            <motion.li key={m.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-2xl border border-line bg-surface p-3">
              <div className="flex items-center gap-3">
                <Img src={m.photo} className={`h-12 w-12 shrink-0 border-2 ${m.status === "in" ? "border-neon" : "border-line grayscale"}`} rounded="rounded-full" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5">
                    <span className="truncate font-semibold">{m.name}</span>
                    {m.vip && <span className="rounded bg-brand px-1.5 text-[10px] font-bold">VIP</span>}
                    {m.tag === "DJ Set" && <span className="rounded bg-hot px-1.5 text-[10px] font-bold">DJ</span>}
                  </p>
                  <p className="truncate text-xs text-muted">{m.major} {m.year} • #{m.id.toUpperCase()}</p>
                </div>
                <div className="shrink-0 text-right">
                  {m.status === "in" ? (
                    <>
                      <span className="rounded-full bg-neon/15 px-2 py-0.5 text-xs font-bold text-neon">✓ {m.at}</span>
                      <p className="mt-0.5 text-[11px] text-muted">{m.gate}</p>
                    </>
                  ) : (
                    <>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">⏳ Not arrived</span>
                      {m.tickets > 1 && <p className="mt-0.5 text-[11px] text-hot">Holds {m.tickets} tickets</p>}
                    </>
                  )}
                </div>
                <button onClick={() => setMenu(menu === m.id ? null : m.id)} aria-label={`Actions for ${m.name}`} aria-expanded={menu === m.id} className="grid h-9 w-7 shrink-0 place-items-center text-muted"><EllipsisVertical size={18} /></button>
              </div>
              {menu === m.id && (
                <div className="mt-3 flex gap-2 border-t border-line pt-3">
                  {m.status === "in" ? (
                    <button onClick={() => setStatus(m.id, "pending")} className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold"><Undo2 size={13} /> Undo check-in</button>
                  ) : (
                    <button onClick={() => setStatus(m.id, "in")} className="flex items-center gap-1.5 rounded-full bg-neon px-3 py-1.5 text-xs font-bold text-ink"><UserCheck size={13} /> Manual check-in</button>
                  )}
                  <button onClick={() => { setMenu(null); toast(`Ping sent to ${m.name.split(" ")[0]} 📲`); }} className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold"><Send size={13} /> Ping</button>
                  <button onClick={() => { setManifest((all) => all.map((x) => (x.id === m.id ? { ...x, vip: !x.vip } : x))); setMenu(null); }} className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold"><Star size={13} /> {m.vip ? "Remove VIP" : "Make VIP"}</button>
                </div>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {list.length === 0 && <p className="mt-3 rounded-2xl border border-dashed border-line py-8 text-center text-muted">No one here matches "{q}".</p>}
      {shown < list.length && (
        <button onClick={() => setShown((s) => s + 20)} className="mt-3 w-full rounded-2xl border border-line bg-surface py-3.5 font-semibold">
          View {Math.min(20, list.length - shown)} more of {list.length - shown} remaining
        </button>
      )}

      {/* Bottom scanner bar */}
      <div className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] z-40 mx-auto flex max-w-5xl items-center gap-3 rounded-3xl border border-line bg-surface/95 p-3 backdrop-blur-xl md:bottom-4">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-neon/15 text-neon"><ShieldCheck size={20} /></span>
        <span className="min-w-0 flex-1 text-sm">
          <b className="block">Auto-scanner ready</b>
          <span className="block truncate text-xs text-neon">{checkedIn.length} admitted • 0 duplicates</span>
        </span>
        <button onClick={() => toast("Torch works inside the Scanner view 🔦")} className="hidden items-center gap-1 text-sm font-semibold text-muted sm:flex"><Flashlight size={15} /> Torch</button>
        <Link to="/scanner" className="flex items-center gap-1.5 rounded-full bg-neon px-5 py-2.5 font-bold text-ink"><ScanLine size={17} /> Scan</Link>
      </div>

      <Sheet open={broadcast} onClose={() => setBroadcast(false)} title="📣 Broadcast to attendees">
        <p className="text-sm text-muted">Sends an in-app alert to everyone with a pass for {event.title.split(":")[0]} ({manifest.length} people).</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {templates.map((t) => (
            <button key={t} onClick={() => setMsg(t)} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-left text-xs hover:border-brand">{t}</button>
          ))}
        </div>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 200))} rows={4} placeholder="Write a short update…" aria-label="Broadcast message" className="mt-4 w-full rounded-2xl border border-line bg-ink/70 p-4 outline-none focus:border-brand" />
        <p className="mt-1 text-right text-xs text-muted">{msg.length}/200</p>
        <button onClick={sendBroadcast} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand"><Megaphone size={18} /> Send broadcast</button>
      </Sheet>
    </section>
  );
}
