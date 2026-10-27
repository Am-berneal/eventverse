import { useEffect, useState } from "react";
import { ArrowLeftRight, BadgeCheck, ChevronRight, Info, LoaderCircle, Navigation, Search } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "./Sheet";
import { campuses } from "../data/socialData";
import { useAppStore } from "../context/AppStore";

// Distance in km between two coordinates (haversine)
const km = (a, b) => {
  const r = (d) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

function Mark({ c, big }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl font-display font-bold ${c.tone} ${big ? "h-16 w-16 text-2xl" : "h-14 w-14 text-lg"}`}>
      {c.short}
    </span>
  );
}

export default function CampusSheet({ open, onClose }) {
  const { campus, setCampusId } = useAppStore();
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState(campus.id);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (open) { setPicked(campus.id); setQ(""); }
  }, [open, campus.id]);

  const others = campuses
    .filter((c) => c.id !== campus.id)
    .filter((c) => `${c.name} ${c.city} ${c.short}`.toLowerCase().includes(q.toLowerCase()));

  const locate = () => {
    if (!navigator.geolocation) return toast.error("Location isn't available in this browser");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const here = { lat: coords.latitude, lng: coords.longitude };
        const nearest = [...campuses].sort((a, b) => km(here, a) - km(here, b))[0];
        setPicked(nearest.id);
        setLocating(false);
        toast(`📍 Nearest campus: ${nearest.name} (${Math.round(km(here, nearest))} km)`);
      },
      () => { setLocating(false); toast.error("Couldn't get your location — allow it in the browser"); },
      { timeout: 10000 }
    );
  };

  const confirm = () => {
    const c = campuses.find((x) => x.id === picked);
    setCampusId(picked);
    toast.success(picked === campus.id ? `Staying at ${c.name}` : `Switched to ${c.name} 🎓`);
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title="Choose your campus">
      <button onClick={locate} disabled={locating} className="flex w-full items-center gap-3 rounded-2xl bg-surface-2 p-3 text-left">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-neon/15 text-neon">
          {locating ? <LoaderCircle size={20} className="animate-spin" /> : <Navigation size={20} />}
        </span>
        <span className="flex-1 font-semibold">{locating ? "Finding you…" : "Use current location"}</span>
        <span className="rounded-full bg-neon/15 px-2.5 py-1 text-[10px] font-bold tracking-widest text-neon uppercase">Auto detect</span>
        <ChevronRight size={18} className="text-muted" />
      </button>

      <label className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-ink/60 px-4 py-3.5 focus-within:border-brand">
        <Search size={18} className="text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search colleges by name or city…" aria-label="Search colleges" className="w-full bg-transparent outline-none placeholder:text-muted" />
      </label>

      <div className="mt-5 flex items-center justify-between text-[11px] font-bold tracking-widest uppercase">
        <span className="flex items-center gap-1.5 text-muted"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Current affiliation</span>
        <span className="flex items-center gap-1 text-neon"><BadgeCheck size={13} /> .edu link active</span>
      </div>
      <button
        onClick={() => setPicked(campus.id)}
        aria-pressed={picked === campus.id}
        className={`mt-2 w-full rounded-3xl border p-4 text-left transition ${picked === campus.id ? "border-brand bg-brand/10" : "border-line bg-surface-2"}`}
      >
        <div className="flex items-center gap-3">
          <Mark c={campus} big />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-xl font-bold">{campus.name}</span>
            <span className="block text-sm text-muted">{campus.city}{campus.hub ? ` • ${campus.hub}` : ""}</span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-neon/15 px-2.5 py-1 text-[10px] font-bold text-neon uppercase"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Primary</span>
        </div>
        <p className="mt-3 text-sm"><b>{campus.active}</b> <span className="text-muted">students live</span></p>
      </button>

      <div className="mt-5 flex items-center justify-between text-[11px] font-bold tracking-widest text-muted uppercase">
        <span>Network campuses</span><span>{others.length} available</span>
      </div>
      <div role="radiogroup" aria-label="Campuses" className="mt-2 divide-y divide-line">
        {others.map((c) => (
          <button key={c.id} role="radio" aria-checked={picked === c.id} onClick={() => setPicked(c.id)} className="flex w-full items-center gap-3 py-3 text-left">
            <Mark c={c} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-lg font-semibold">{c.name}</span>
              <span className="block text-sm text-muted">{c.city} • <b className="text-neon">{c.active} active</b></span>
            </span>
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${picked === c.id ? "border-neon" : "border-line"}`}>
              {picked === c.id && <span className="h-3 w-3 rounded-full bg-neon" />}
            </span>
          </button>
        ))}
        {others.length === 0 && <p className="py-6 text-center text-sm text-muted">No campus matches "{q}" yet — we're expanding fast 🚀</p>}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-ink/50 p-3 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0 text-brand-soft" /> Switching your hub updates your live feed, club passes, and ticket drops.
      </p>
      <button onClick={confirm} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-bold tracking-wide uppercase glow-brand">
        <ArrowLeftRight size={19} /> {picked === campus.id ? "Keep this campus" : "Switch campus"}
      </button>
    </Sheet>
  );
}
