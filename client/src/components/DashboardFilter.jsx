import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Check, Clock, Flame, Users, Zap } from "lucide-react";
import Sheet from "./Sheet";

export const statusOf = (e) => (e.live ? "live" : e.status === "active" ? "upcoming" : e.status);
export const DEFAULT_FILTER = { statuses: [], range: "all", categories: [], minFill: 0, sort: "soonest" };

const statuses = [
  { id: "live", label: "Live", dot: "bg-hot" },
  { id: "upcoming", label: "Upcoming" },
  { id: "draft", label: "Draft" },
  { id: "past", label: "Past" },
];
const ranges = [
  { id: "week", label: "This week", test: (d) => d >= -7 && d <= 7 },
  { id: "month", label: "This month", test: (d) => d >= -31 && d <= 31 },
  { id: "all", label: "All time", test: () => true },
];
const categories = [
  { id: "rave", label: "🎵 Rave / EDM", on: "bg-neon text-ink" },
  { id: "hack", label: "💻 Hackathon", on: "bg-brand text-white" },
  { id: "music", label: "🎤 Live Music", on: "bg-brand text-white" },
  { id: "social", label: "🤝 Mixer / Social", on: "bg-brand text-white" },
  { id: "design", label: "🎨 Design Jam", on: "bg-brand text-white" },
  { id: "speaker", label: "⚡ Speaker Series", on: "bg-brand text-white" },
];
const sorts = [
  { id: "soonest", label: "Soonest", Icon: Clock },
  { id: "rsvps", label: "Most RSVPs", Icon: Users },
  { id: "fill", label: "Selling fast", Icon: Zap },
];

export function applyFilter(events, f) {
  const range = ranges.find((r) => r.id === f.range);
  const list = events.filter(
    (e) =>
      (!f.statuses.length || f.statuses.includes(statusOf(e))) &&
      range.test(e.days ?? 0) &&
      (!f.categories.length || f.categories.includes(e.category)) &&
      (e.capacity ? (e.rsvps / e.capacity) * 100 : 0) >= f.minFill
  );
  const by = {
    soonest: (a, b) => (a.days ?? 0) - (b.days ?? 0),
    rsvps: (a, b) => b.rsvps - a.rsvps,
    fill: (a, b) => b.rsvps / b.capacity - a.rsvps / a.capacity,
  };
  return [...list].sort(by[f.sort]);
}
export const activeCount = (f) =>
  f.statuses.length + f.categories.length + (f.range !== "all" ? 1 : 0) + (f.minFill > 0 ? 1 : 0) + (f.sort !== "soonest" ? 1 : 0);

export default function DashboardFilter({ open, onClose, events, value, onApply }) {
  const [f, setF] = useState(value);
  useEffect(() => { if (open) setF(value); }, [open, value]);

  const toggle = (key, id) => setF((p) => ({ ...p, [key]: p[key].includes(id) ? p[key].filter((x) => x !== id) : [...p[key], id] }));
  const count = applyFilter(events, f).length;
  const n = activeCount(f);
  const demand = f.minFill >= 75 ? "High demand" : f.minFill >= 40 ? "Filling up" : "Any";

  return (
    <Sheet open={open} onClose={onClose} title="Filter events">
      <div className="space-y-6">
        <section>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-widest text-muted uppercase">Event status</h3>
            <span className="rounded-full bg-neon/15 px-2.5 py-0.5 text-xs font-bold text-neon">{events.filter((e) => statusOf(e) !== "past" && statusOf(e) !== "draft").length} total active</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {statuses.map((s) => {
              const on = f.statuses.includes(s.id);
              const c = events.filter((e) => statusOf(e) === s.id).length;
              return (
                <button key={s.id} onClick={() => toggle("statuses", s.id)} aria-pressed={on} className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold ${on ? "bg-brand glow-brand" : "bg-surface-2"}`}>
                  {on ? <Check size={15} /> : s.dot && <span className={`h-2 w-2 rounded-full ${s.dot}`} />} {s.label}
                  <span className={`rounded-full px-1.5 text-xs ${on ? "bg-black/30" : "bg-white/10"}`}>{c}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-widest text-muted uppercase">Date range</h3>
            <span className="flex items-center gap-1 text-xs text-muted"><CalendarDays size={13} /> {ranges.find((r) => r.id === f.range).label}</span>
          </div>
          <div role="radiogroup" className="mt-3 grid grid-cols-3 rounded-2xl bg-surface-2 p-1">
            {ranges.map((r) => (
              <button key={r.id} role="radio" aria-checked={f.range === r.id} onClick={() => setF({ ...f, range: r.id })} className={`rounded-xl py-2.5 text-sm font-semibold ${f.range === r.id ? "bg-white/10" : "text-muted"}`}>{r.label}</button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-widest text-muted uppercase">Category</h3>
            <span className="text-xs font-semibold text-brand-soft">{f.categories.length ? `${f.categories.length} selected` : "All"}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((c) => {
              const on = f.categories.includes(c.id);
              return (
                <button key={c.id} onClick={() => toggle("categories", c.id)} aria-pressed={on} className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 font-semibold ${on ? c.on : "bg-surface-2"}`}>
                  {c.label} {on && <Check size={15} />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl bg-surface-2 p-4">
          <div className="flex items-center justify-between">
            <label htmlFor="min-fill" className="text-sm font-bold tracking-widest text-muted uppercase">Min capacity filled</label>
            <span className="flex items-center gap-1.5 rounded-full bg-ink/60 px-3 py-1 text-xs font-bold">
              {f.minFill >= 75 && <Flame size={13} className="text-hot" />} <span className={f.minFill >= 75 ? "text-hot" : "text-muted"}>{demand}</span> <span className="text-white">{f.minFill}%</span>
            </span>
          </div>
          <input
            id="min-fill" type="range" min="0" max="100" step="5" value={f.minFill}
            onChange={(e) => setF({ ...f, minFill: Number(e.target.value) })}
            className="mt-4 w-full accent-[var(--color-neon)]"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">{[0, 25, 50, 75, 100].map((v) => <span key={v} className={f.minFill === v ? "font-bold text-neon" : ""}>{v}%</span>)}</div>
        </section>

        <section>
          <h3 className="text-sm font-bold tracking-widest text-muted uppercase">Sort by</h3>
          <div role="radiogroup" className="mt-3 grid grid-cols-3 gap-2">
            {sorts.map(({ id, label, Icon }) => (
              <button key={id} role="radio" aria-checked={f.sort === id} onClick={() => setF({ ...f, sort: id })} className={`relative flex flex-col items-center gap-1.5 rounded-2xl border py-4 text-sm font-semibold ${f.sort === id ? "border-brand bg-brand/15" : "border-line bg-surface-2"}`}>
                {f.sort === id && <Check size={14} className="absolute top-2 right-2 rounded-full bg-brand-soft p-0.5 text-ink" />}
                <Icon size={20} className={id === "fill" ? "text-neon" : ""} /> {label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 -mx-5 mt-6 flex gap-3 bg-surface px-5 pt-3 pb-2">
        <button onClick={() => setF(DEFAULT_FILTER)} className="rounded-full bg-surface-2 px-6 py-4 font-semibold">Reset{n ? ` (${n})` : ""}</button>
        <button onClick={() => { onApply(f); onClose(); }} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-bold tracking-wide uppercase glow-brand">
          Show {count} event{count === 1 ? "" : "s"} <ArrowRight size={18} />
        </button>
      </div>
    </Sheet>
  );
}
