import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import {
  AlarmClock, AudioLines, BellOff, CheckCheck, CircleCheck, Flame, QrCode, Radio, SlidersHorizontal,
  Sparkles, Ticket, Trash2, Users, Zap, Info,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppStore } from "../context/AppStore";

const filters = [
  { id: "all", label: "All" },
  { id: "tickets", label: "Tickets", Icon: Ticket },
  { id: "clubs", label: "Clubs", Icon: Users },
  { id: "drops", label: "Drops", Icon: Zap },
  { id: "system", label: "System", Icon: Info },
];
const icons = { ticket: Ticket, alarm: AlarmClock, flame: Flame, audio: AudioLines, check: CircleCheck, zap: Zap };
const tones = {
  brand: "bg-brand/25 text-brand-soft",
  hot: "bg-hot/15 text-hot",
  neon: "bg-neon/15 text-neon",
  muted: "bg-surface-2 text-white/80",
};
const ACTIONS_W = 176; // width of the Mute + Delete buttons revealed by swiping

function timeLabel(at) {
  const mins = Math.round((Date.now() - at) / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  if (mins < 60 * 24) {
    const d = new Date(at);
    return new Date().toDateString() === d.toDateString() ? `${Math.round(mins / 60)}h ago` : d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  return `${Math.round(mins / 1440)}d ago`;
}
function groupOf(at) {
  const d = new Date(at);
  const today = new Date();
  const yest = new Date(Date.now() - 86400000);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yest.toDateString()) return "Yesterday";
  return "This week";
}
const groupNote = { Today: "Campus & vicinity", Yesterday: "Campus", "This week": "Activity log" };

function Row({ n, onOpen, onMute, onDelete }) {
  const controls = useAnimationControls();
  const [open, setOpen] = useState(false);
  const dragged = useRef(false); // a swipe shouldn't also count as a tap
  const Icon = icons[n.icon] || Sparkles;

  const snap = (to) => {
    setOpen(to !== 0);
    controls.start({ x: to, transition: { type: "spring", stiffness: 400, damping: 36 } });
  };

  return (
    <motion.li layout exit={{ opacity: 0, height: 0, marginBottom: 0 }} className="relative overflow-hidden rounded-3xl">
      {/* Revealed actions */}
      <div className="absolute inset-y-0 right-0 flex" style={{ width: ACTIONS_W }} aria-hidden={!open}>
        <button onClick={onMute} tabIndex={open ? 0 : -1} className="flex flex-1 flex-col items-center justify-center gap-1 bg-surface-2 text-xs font-bold tracking-wider uppercase">
          <BellOff size={20} /> Mute
        </button>
        <button onClick={onDelete} tabIndex={open ? 0 : -1} className="flex flex-1 flex-col items-center justify-center gap-1 bg-[#b0102b] text-xs font-bold tracking-wider uppercase">
          <Trash2 size={20} /> Delete
        </button>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -ACTIONS_W, right: 0 }}
        dragElastic={0.08}
        dragDirectionLock
        animate={controls}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={(_, info) => {
          snap(info.offset.x < -60 || info.velocity.x < -300 ? -ACTIONS_W : 0);
          setTimeout(() => { dragged.current = false; }, 50);
        }}
        className={`relative flex cursor-pointer gap-4 border border-line p-4 ${n.unread ? "bg-surface" : "bg-surface/60"} rounded-3xl`}
        onClick={() => {
          if (dragged.current) return;
          open ? snap(0) : onOpen();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onOpen()}
        aria-label={`${n.unread ? "Unread: " : ""}${n.title}`}
      >
        <span className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tones[n.tone]}`}>
          <Icon size={24} />
          {n.unread && <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-neon" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className={`truncate font-display text-lg font-semibold ${n.unread ? "" : "text-white/75"}`}>{n.title}</p>
            <span className="shrink-0 pt-1 text-[11px] font-semibold text-muted">{timeLabel(n.at)}</span>
          </div>
          <p className={`mt-0.5 line-clamp-2 text-sm ${n.unread ? "text-white/80" : "text-muted"}`}>{n.body}</p>
          {(n.tag || n.action) && (
            <div className="mt-3 flex items-center justify-between gap-2">
              {n.tag && <span className="flex items-center gap-1.5 text-xs font-bold text-neon"><Radio size={13} /> {n.tag}</span>}
              {n.action && (
                <Link
                  to={n.action.to}
                  onClick={(e) => e.stopPropagation()}
                  className="ml-auto flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand to-hot px-4 py-2 text-sm font-bold glow-brand"
                >
                  {n.action.label} <QrCode size={15} />
                </Link>
              )}
            </div>
          )}
        </div>
        {n.thumb && <img src={n.thumb} alt="" className="h-16 w-16 shrink-0 self-center rounded-xl object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />}
      </motion.div>
    </motion.li>
  );
}

export default function Notifications() {
  const navigate = useNavigate();
  const { notifications, unreadCount, markRead, markAllRead, removeNotification, muteNotification, resetNotifications } = useAppStore();
  const [filter, setFilter] = useState("all");

  const list = notifications.filter((n) => filter === "all" || n.type === filter).sort((a, b) => b.at - a.at);
  const groups = list.reduce((acc, n) => {
    const g = groupOf(n.at);
    (acc[g] ||= []).push(n);
    return acc;
  }, {});
  const countFor = (id) => notifications.filter((n) => n.unread && (id === "all" || n.type === id)).length;

  const open = (n) => {
    markRead(n.id);
    const dest = n.to || n.action?.to;
    if (dest) navigate(dest);
  };
  const del = (n) => {
    removeNotification(n.id);
    toast("Notification deleted", { id: "notif" });
  };
  const mute = (n) => {
    muteNotification(n);
    toast("Muted — you won't see alerts like this 🔕", { id: "notif" });
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl font-bold">Notifications</h1>
        {unreadCount > 0 && <span className="rounded-full bg-neon px-2.5 py-1 text-xs font-bold text-ink">{unreadCount} New</span>}
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => { markAllRead(); toast.success("All caught up ✨"); }}
            disabled={!unreadCount}
            className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3.5 py-2 text-sm font-semibold text-neon disabled:text-muted"
          >
            <CheckCheck size={16} /> Mark all read
          </button>
          <Link to="/settings#notifications" aria-label="Notification settings" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2">
            <SlidersHorizontal size={17} />
          </Link>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4" role="tablist">
        {filters.map(({ id, label, Icon }) => {
          const c = countFor(id);
          return (
            <button
              key={id}
              role="tab"
              aria-selected={filter === id}
              onClick={() => setFilter(id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition ${filter === id ? "bg-brand glow-brand" : "border border-line bg-surface"}`}
            >
              {Icon && <Icon size={15} />} {label}
              {c > 0 && <span className={`rounded-full px-1.5 text-xs ${filter === id ? "bg-white/25" : "bg-brand/30 text-brand-soft"}`}>{c}</span>}
            </button>
          );
        })}
      </div>

      {list.length > 0 && <p className="mt-4 text-xs text-muted">Tip: swipe a notification left to mute or delete it.</p>}

      <AnimatePresence initial={false}>
        {Object.entries(groups).map(([g, items]) => (
          <motion.div key={g} layout className="mt-5">
            <div className="mb-3 flex items-center justify-between text-xs font-bold tracking-widest uppercase">
              <span className={`flex items-center gap-1.5 ${g === "Today" ? "text-neon" : "text-muted"}`}>
                {g === "Today" && <span className="h-1.5 w-1.5 rounded-full bg-neon" />} {g}
              </span>
              <span className="font-semibold tracking-normal text-muted normal-case">{groupNote[g]}</span>
            </div>
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {items.map((n) => (
                  <Row key={n.id} n={n} onOpen={() => open(n)} onDelete={() => del(n)} onMute={() => mute(n)} />
                ))}
              </AnimatePresence>
            </ul>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Caught up */}
      <div className="mt-8 rounded-3xl border border-line bg-surface p-8 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-surface-2"><Sparkles size={26} className="text-brand-soft" /></span>
        <h2 className="mt-4 font-display text-2xl font-semibold">{unreadCount ? `${unreadCount} still unread` : "You're all caught up ✨"}</h2>
        <p className="mt-2 text-sm text-muted">
          {list.length ? "Check back for spontaneous campus drops, flash raves, and guest speaker tickets." : "Nothing here yet for this filter."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link to="/settings#notifications" className="flex items-center gap-2 rounded-full bg-surface-2 px-5 py-2.5 text-sm font-semibold">
            <SlidersHorizontal size={15} /> Manage alert categories
          </Link>
          {notifications.length < 3 && (
            <button onClick={resetNotifications} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-muted">Restore demo alerts</button>
          )}
        </div>
      </div>
    </section>
  );
}
