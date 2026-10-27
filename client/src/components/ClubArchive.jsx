import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BellRing, BellOff, ChevronLeft, ChevronRight, Disc3, Download, Flame, History, Images, MapPin, Share, SlidersHorizontal, Star, Users, X } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "./Sheet";
import Img from "./Img";
import { useAppStore } from "../context/AppStore";
import { useTheme } from "../context/ThemeContext";

const img = (seed, w = 600, h = 450) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

// Past events (from the Stitch "Campus Vault Memories" design)
const vault = [
  {
    id: "solar-rave-25", term: "Fall '26", date: "Oct 24", venue: "Frost Amphitheater", title: "Solar Rave '25", subtitle: "Resonance",
    attended: 312, rating: 4.8, reviews: 184, ids: 14, soldOut: true, hype: 99, hero: true,
    note: "Fall '25 official season finale • Held Oct 24",
    gallery: [["01:14 AM", "Stage Cam", "Midnight Drop"], ["11:52 PM", "Crowd Cam", "Laser Bloom"], ["12:30 AM", "Booth Cam", "B2B Set"], ["10:41 PM", "Gate B", "Doors Open"]],
    buzz: [
      { initials: "PS", name: "Priya Sharma", handle: "@priya.stanford", text: "The sound tuning in the bowl was insane. Best rave on campus this year hands down 🔥" },
      { initials: "AK", name: "Aarav K.", handle: "@aarav_k", text: "Visuals mapped onto the amphitheater columns were next level! Need the 1am tracklist asap." },
      { initials: "MC", name: "Maya Chen", handle: "@mayac", text: "Scanned with dynamic QR in under 10 seconds at the gate. Zero friction entry ops!" },
    ],
  },
  { id: "bassline", term: "Fall '26", date: "Sep 28", venue: "Old Union Lawn", title: "Bassline Sanctuary", attended: 240, rating: 4.9, reviews: 96, ids: 6, hype: 90 },
  { id: "neon-circuits", term: "Spring '26", date: "Apr 04", venue: "Huang Center", title: "Neon Circuits", attended: 188, rating: 4.7, reviews: 71, ids: 4, hype: 80 },
  { id: "patch-jam", term: "Fall '25", date: "Oct 12", venue: "CCRMA Courtyard", title: "Patch Jam & Dive", attended: 94, rating: 5.0, reviews: 40, ids: 2, hype: 85 },
  { id: "ambient-dawn", term: "Spring '26", date: "May 18", venue: "Lake Lagunita", title: "Ambient Dawn", attended: 165, rating: 4.9, reviews: 62, ids: 3, hype: 88 },
];
const terms = ["Fall '26", "Spring '26", "Fall '25", "All Time"];
const sorts = { hype: "Most hyped", recent: "Most recent", rating: "Top rated" };
const EARLIER = 13;

function Recap({ e, onClose }) {
  const { notifyClubs, toggleNotifyClub } = useAppStore();
  const { colors } = useTheme();
  const [shot, setShot] = useState(0);
  const strip = useRef(null);
  const gallery = e.gallery || [["9:00 PM", "Crowd Cam", e.title], ["10:30 PM", "Stage Cam", "Peak Moment"], ["11:45 PM", "Gate", "Last Call"]];
  const notified = notifyClubs.includes("sound-lab");
  const buzz = e.buzz || [{ initials: "SL", name: "Sound Lab", handle: "@soundlab", text: `Thanks to all ${e.attended} of you who came out to ${e.title} 💜` }];

  useEffect(() => {
    strip.current?.children[shot]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [shot]);

  // A shareable 1080×1350 recap card
  const card = async () => {
    const c = document.createElement("canvas");
    c.width = 1080; c.height = 1350;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 1080, 1350);
    g.addColorStop(0, colors.brand || "#7c3aed"); g.addColorStop(0.6, colors.ink || "#0b0b12"); g.addColorStop(1, colors.hot || "#ff3d8b");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = colors.neon || "#c6ff3d"; x.font = "700 40px 'Space Grotesk', sans-serif"; x.fillText("EVENTVERSE • CAMPUS VAULT", 80, 140);
    x.fillStyle = "#fff"; x.font = "700 110px 'Space Grotesk', sans-serif"; x.fillText(e.title, 80, 420, 920);
    x.font = "500 44px Inter, sans-serif"; x.globalAlpha = 0.8; x.fillText(`${e.date} • ${e.venue}`, 80, 500); x.globalAlpha = 1;
    [[String(e.attended), "ATTENDED"], [`${e.rating}★`, "VIBE"], [String(e.ids), "UNRELEASED IDs"]].forEach(([v, l], i) => {
      x.fillStyle = "#fff"; x.font = "700 120px 'Space Grotesk', sans-serif"; x.fillText(v, 80 + i * 330, 900);
      x.fillStyle = colors.neon || "#c6ff3d"; x.font = "700 32px Inter, sans-serif"; x.fillText(l, 80 + i * 330, 960);
    });
    x.fillStyle = "#fff"; x.globalAlpha = 0.6; x.font = "500 36px Inter, sans-serif"; x.fillText("I was there. 💜", 80, 1250);
    return new Promise((r) => c.toBlob(r, "image/png"));
  };
  const share = async () => {
    const blob = await card();
    const file = new File([blob], `${e.id}-recap.png`, { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: `${e.title} recap` });
      else download(blob);
    } catch { /* closed */ }
  };
  const download = async (blob) => {
    const b = blob instanceof Blob ? blob : await card();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `${e.id}-memory-pass.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast.success("Memory pass saved 📸");
  };

  return (
    <div>
      <span className="rounded-full bg-neon/15 px-3 py-1 text-[11px] font-bold tracking-widest text-neon uppercase">Curated recap</span>
      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} /> {e.venue}</p>
      <h2 className="font-display text-3xl leading-tight font-bold">{e.title}{e.subtitle ? `: ${e.subtitle}` : ""}</h2>
      <p className="text-sm text-muted">{e.note || `${e.term} • Held ${e.date}`}</p>

      <div className="mt-5 flex items-center justify-between">
        <p className="flex items-center gap-2 font-semibold"><Images size={17} className="text-brand-soft" /> Night gallery ({gallery.length * 6} captures)</p>
        <div className="flex gap-1">
          <button onClick={() => setShot((s) => Math.max(0, s - 1))} aria-label="Previous photo" className="grid h-8 w-8 place-items-center rounded-full bg-surface-2"><ChevronLeft size={16} /></button>
          <button onClick={() => setShot((s) => Math.min(gallery.length - 1, s + 1))} aria-label="Next photo" className="grid h-8 w-8 place-items-center rounded-full bg-surface-2"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div ref={strip} className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5">
        {gallery.map(([time, cam, caption], i) => (
          <button key={i} onClick={() => setShot(i)} className={`relative w-[80%] shrink-0 snap-center overflow-hidden rounded-2xl border-2 ${shot === i ? "border-neon" : "border-transparent"}`}>
            <Img src={img(`${e.id}-shot-${i}`, 800, 520)} className="aspect-[16/10]" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute top-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-bold">{time}</span>
            <span className="absolute bottom-2 left-3 text-left">
              <span className="block text-[10px] font-bold tracking-widest text-neon uppercase">{cam}</span>
              <span className="block font-display text-lg font-bold">{caption}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-surface-2 p-3"><Users size={16} className="mx-auto text-brand-soft" /><p className="mt-1 font-display text-2xl font-bold">{e.attended}</p><p className="text-[10px] text-muted uppercase">{e.soldOut ? "100% sold out" : "Attended"}</p></div>
        <div className="rounded-2xl bg-surface-2 p-3"><Star size={16} className="mx-auto fill-neon text-neon" /><p className="mt-1 font-display text-2xl font-bold">{e.rating}</p><p className="text-[10px] text-muted uppercase">{e.reviews} vibe reviews</p></div>
        <div className="rounded-2xl bg-surface-2 p-3"><Disc3 size={16} className="mx-auto text-hot" /><p className="mt-1 font-display text-2xl font-bold">{e.ids}</p><p className="text-[10px] text-muted uppercase">Unreleased IDs</p></div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="font-display text-lg font-semibold">Top campus buzz</p>
        <span className="text-[11px] font-bold text-neon uppercase">Verified attendees</span>
      </div>
      <ul className="mt-2 space-y-2">
        {buzz.map((r) => (
          <li key={r.handle} className="rounded-2xl bg-surface-2 p-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-bold">{r.initials}</span>
              <span className="min-w-0 flex-1"><b className="text-sm">{r.name}</b> <span className="text-xs text-muted">{r.handle}</span></span>
              <span className="text-xs text-neon">★★★★★</span>
            </div>
            <p className="mt-2 text-sm text-white/85">“{r.text}”</p>
          </li>
        ))}
      </ul>

      <button
        onClick={() => { toggleNotifyClub("sound-lab"); toast(notified ? "Notifications off for the next one" : "We'll ping you when the next one drops 🔔"); }}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-4 text-lg font-semibold ${notified ? "border border-neon text-neon" : "bg-brand glow-brand"}`}
      >
        {notified ? <><BellOff size={18} /> Notified ✓ — tap to undo</> : <><BellRing size={18} /> Get notified for the next one</>}
      </button>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button onClick={share} className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3 font-semibold"><Share size={16} /> Share recap card</button>
        <button onClick={download} className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3 font-semibold"><Download size={16} /> Save memory pass</button>
      </div>
      <button onClick={onClose} className="mt-3 w-full py-2 text-sm font-semibold text-muted">Close</button>
    </div>
  );
}

export default function ClubArchive() {
  const [term, setTerm] = useState("Fall '26");
  const [sort, setSort] = useState("hype");
  const [open, setOpen] = useState(null);
  const [showEarlier, setShowEarlier] = useState(false);

  let list = vault.filter((e) => term === "All Time" || e.term === term);
  list = [...list].sort((a, b) => (sort === "rating" ? b.rating - a.rating : sort === "hype" ? b.hype - a.hype : 0));
  const attended = list.reduce((n, e) => n + e.attended, 0);
  const avg = list.length ? (list.reduce((n, e) => n + e.rating, 0) / list.length).toFixed(1) : "—";
  const current = vault.find((e) => e.id === open);

  return (
    <div className="mt-5">
      <div role="tablist" aria-label="Term" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {terms.map((t) => (
          <button key={t} role="tab" aria-selected={term === t} onClick={() => setTerm(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${term === t ? "bg-neon text-ink" : "border border-line bg-surface"}`}>{t}</button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-surface p-3 text-center">
        <p><b className="block font-display text-xl">{list.length}</b><span className="text-[10px] text-muted uppercase">Events logged</span></p>
        <p><b className="block font-display text-xl text-neon">{attended.toLocaleString()}</b><span className="text-[10px] text-muted uppercase">Attended</span></p>
        <p><b className="block font-display text-xl text-brand-soft">{avg}</b><span className="text-[10px] text-muted uppercase">Avg vibe ★</span></p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <h3 className="font-display text-xl font-semibold">Campus Vault Memories</h3>
        <button onClick={() => setSort({ hype: "recent", recent: "rating", rating: "hype" }[sort])} className="flex items-center gap-1.5 text-sm font-semibold text-brand-soft">
          {sorts[sort]} <SlidersHorizontal size={14} />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {list.map((e, i) => (
            <motion.button
              layout
              key={e.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={() => setOpen(e.id)}
              className={`group relative overflow-hidden rounded-3xl border border-line text-left ${i === 0 ? "col-span-2" : ""}`}
            >
              <Img src={img(`vault-${e.id}`, 800, 600)} className={i === 0 ? "aspect-[16/9]" : "aspect-[4/5]"} />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              {e.hero && <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase"><Flame size={11} /> Recap open</span>}
              <span className="absolute top-3 right-3 rounded-lg bg-black/60 px-2 py-1 text-[11px] font-bold backdrop-blur">{e.date}</span>
              <span className="absolute inset-x-3 bottom-3">
                <span className="block text-[11px] text-white/70">{e.venue}</span>
                <span className="block font-display text-lg leading-tight font-bold group-hover:text-neon">{e.title}</span>
                <span className="mt-1 block text-xs text-white/80">{e.attended} attended • {e.rating} ⭐</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {list.length === 0 && <p className="mt-3 rounded-2xl border border-dashed border-line py-10 text-center text-muted">No events logged for {term} yet.</p>}

      <button onClick={() => setShowEarlier(!showEarlier)} className="mt-3 flex w-full items-center gap-3 rounded-3xl border border-line bg-surface p-4 text-left">
        <History size={20} className="text-brand-soft" />
        <span className="flex-1"><b className="block">+{EARLIER} earlier vaults</b><span className="text-sm text-muted">2023 – 2024</span></span>
        <ChevronRight size={18} className={`text-muted transition ${showEarlier ? "rotate-90" : ""}`} />
      </button>
      {showEarlier && (
        <p className="mt-2 rounded-2xl bg-surface p-4 text-sm text-muted">Older recaps are being digitized from the club's photo drive — they'll appear here as they're uploaded. 📼</p>
      )}

      <Sheet open={Boolean(current)} onClose={() => setOpen(null)} title="" label={current ? `${current.title} recap` : "Recap"}>
        {current && <Recap e={current} onClose={() => setOpen(null)} />}
      </Sheet>
    </div>
  );
}
