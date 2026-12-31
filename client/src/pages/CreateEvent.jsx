import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeCheck, CalendarDays, Check, CircleCheck, Circle, Clapperboard, Clock, Copy, Dumbbell, Flame, ImagePlus,
  Megaphone, Mic2, Music, Palette, QrCode, Rocket, Save, SlidersHorizontal, Sparkles, Terminal, TrendingUp, Users, UtensilsCrossed, MapPin,
} from "lucide-react";
import toast from "react-hot-toast";
import { QRCodeSVG } from "qrcode.react";
import { isFirebaseConfigured } from "../lib/firebase";
import { api } from "../lib/api";
import { aiWrite } from "../lib/ai";
import AIBadge from "../components/AIBadge";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";
import { dashboard } from "../data/appData";

const categories = [
  { id: "music", label: "EDM & Music", Icon: Music },
  { id: "tech", label: "Tech & Hackathon", Icon: Terminal },
  { id: "social", label: "Cultural", Icon: Users },
  { id: "sports", label: "Sports & Rec", Icon: Dumbbell },
  { id: "film", label: "Arts & Cinema", Icon: Clapperboard },
  { id: "comedy", label: "Comedy", Icon: Mic2 },
  { id: "food", label: "Food", Icon: UtensilsCrossed },
  { id: "art", label: "Art & Fashion", Icon: Palette },
];
const rewrites = [
  { id: "hype", label: "Make it more hype 🔥" },
  { id: "shorter", label: "Shorter ⚡" },
  { id: "merch", label: "Emphasize free merch 🎁" },
];
const tones = [{ id: "hype", label: "Late-Night Hype" }, { id: "pro", label: "Sponsor Deck" }];
const channels = [
  { id: "instagram", label: "Instagram 📸" },
  { id: "whatsapp", label: "WhatsApp 💬" },
  { id: "linkedin", label: "LinkedIn 💼" },
];
const DRAFT_KEY = "ev-event-draft";
const EMPTY = { title: "", category: "music", description: "", date: "", time: "", endTime: "", venue: "", capacity: 100, paid: false, price: 5 };
const field = "w-full rounded-xl border border-line bg-ink/70 px-4 py-3 outline-none transition placeholder:text-muted focus:border-brand";
const label = "mb-2 block text-xs font-semibold tracking-wider uppercase";

const loadDraft = () => {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(DRAFT_KEY)) }; } catch { return EMPTY; }
};
const ago = (t) => {
  if (!t) return null;
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? "just now" : `${m} min ago`;
};

function Step({ n, title, sub, Icon, children, badge }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-5 md:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2"><Icon size={19} className="text-brand-soft" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-semibold">{n}. {title}</h2>
          <p className="text-xs text-muted">{sub}</p>
        </div>
        {badge}
      </div>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export default function CreateEvent() {
  const navigate = useNavigate();
  const { displayName } = useAuth();
  const [f, setF] = useState(loadDraft);
  const [poster, setPoster] = useState(null);
  const [busy, setBusy] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const [, tick] = useState(0);

  const [vibe, setVibe] = useState("");
  const [tone, setTone] = useState("hype");
  const [writing, setWriting] = useState(null); // "write" | rewrite id
  const [copy, setCopy] = useState(null);
  const [channel, setChannel] = useState("instagram");
  const [copied, setCopied] = useState(false);
  const [previewTab, setPreviewTab] = useState("feed");

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  // Autosave the draft shortly after changes
  useEffect(() => {
    const t = setTimeout(() => {
      if (f.title || f.venue || f.description) {
        try { localStorage.setItem(DRAFT_KEY, JSON.stringify(f)); setSavedAt(Date.now()); } catch { /* storage full */ }
      }
    }, 1200);
    return () => clearTimeout(t);
  }, [f]);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30000);
    return () => clearInterval(t);
  }, []);

  const niceDate = f.date
    ? new Date(`${f.date}T${f.time || "19:00"}`).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    : "Pick a date";
  const words = f.description.trim() ? f.description.trim().split(/\s+/).length : 0;
  const catLabel = categories.find((c) => c.id === f.category)?.label;

  const checks = [
    { ok: Boolean(poster), label: "Poster uploaded" },
    { ok: f.title.trim().length >= 4 && Boolean(f.date), label: "Title & date set" },
    { ok: Boolean(f.venue.trim()) && Number(f.capacity) > 0, label: "Venue & capacity set" },
    { ok: words >= 15, label: "Description written (15+ words)" },
  ];
  const ready = checks.filter((c) => c.ok).length;

  // Rough reach estimate: category popularity × capacity, nudged by price and listing quality
  const reach = useMemo(() => {
    const base = { music: 1200, tech: 900, social: 700, sports: 650, film: 500, comedy: 600, food: 800, art: 450 }[f.category] || 600;
    const cap = Math.min(2, 0.6 + Number(f.capacity || 0) / 250);
    return Math.round(base * cap * (f.paid ? 0.8 : 1) * (words >= 15 ? 1.15 : 1) * (poster ? 1.1 : 1));
  }, [f.category, f.capacity, f.paid, words, poster]);
  const demand = reach > 1200 ? "High Demand" : reach > 700 ? "Solid Interest" : "Niche Crowd";

  const onPoster = (file) => {
    if (!file?.type?.startsWith("image/")) return toast.error("Please choose an image");
    if (file.size > 10 * 1024 * 1024) return toast.error("Max poster size is 10MB");
    setPoster(URL.createObjectURL(file));
    // Production: upload to Cloudinary here and keep the returned URL as posterUrl
  };

  const write = async (rewrite) => {
    if (!f.title.trim()) return toast.error("Add an event title first");
    if (rewrite && !f.description.trim()) return toast.error("Write a description first");
    setWriting(rewrite || "write");
    const res = await aiWrite({
      title: f.title, category: f.category, venue: f.venue || "campus", date: f.date ? niceDate : "soon",
      vibe, price: f.paid ? f.price : 0, tone, rewrite, current: rewrite ? f.description : undefined,
    });
    setF((prev) => ({ ...prev, description: res.description }));
    setCopy(res);
    setWriting(null);
    toast.success(rewrite ? "Rewritten ✨" : "Copy drafted ✍️ — edit anything you like");
  };

  const copyCaption = async () => {
    try {
      await navigator.clipboard.writeText(copy.captions[channel]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy — select the text instead");
    }
  };

  const saveDraft = () => {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(f)); setSavedAt(Date.now()); toast.success("Draft saved 💾"); } catch { toast.error("Couldn't save draft"); }
  };
  const discard = () => {
    if (!confirm("Discard this event draft?")) return;
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    setF(EMPTY); setPoster(null); setCopy(null); setSavedAt(null);
    toast("Draft discarded");
  };

  const { addEvent } = useAppStore();

  const publish = async (e) => {
    e.preventDefault();
    if (ready < 3) return toast.error("Finish the readiness checklist first");
    setBusy(true);
    try {
      const body = {
        title: f.title, category: f.category, description: f.description, venue: f.venue,
        startsAt: `${f.date}T${f.time || "19:00"}`, capacity: Number(f.capacity), price: f.paid ? Number(f.price) : 0,
      };
      const res = isFirebaseConfigured ? await api("/events", { method: "POST", body }) : null;
      // Show it on the dashboard right away
      const starts = new Date(body.startsAt);
      addEvent({
        id: res?.id || `my-${Date.now()}`, title: f.title, when: niceDate, venue: f.venue,
        rsvps: 0, capacity: body.capacity, chips: ["New"], image: poster, status: "active",
        category: f.category, days: Math.max(0, Math.round((starts - Date.now()) / 86400000)),
      });
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      toast.success("Event published 🚀");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 pb-32 md:pb-10">
      {/* Header + actions */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link to="/dashboard" className="hover:text-white">Events</Link> / <span className="text-brand-soft">Create New Event</span>
            {savedAt && <span className="flex items-center gap-1 text-neon"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Draft saved {ago(savedAt)}</span>}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">Create New <span className="text-brand-soft">Campus Event</span></h1>
          <p className="mt-1 text-sm text-muted">Publish instantly, sync QR ticket batches, and power up AI discovery feeds.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={discard} className="rounded-full bg-surface-2 px-4 py-2.5 text-sm font-semibold">Discard</button>
          <button type="button" onClick={saveDraft} className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm font-semibold"><Save size={15} /> Save as Draft</button>
          <motion.button whileTap={{ scale: 0.97 }} form="create-event" disabled={busy} className="hidden items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-semibold glow-brand disabled:opacity-60 md:flex">
            {busy ? "Publishing…" : "Publish Event"} <Rocket size={17} />
          </motion.button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <form id="create-event" onSubmit={publish} className="min-w-0 space-y-6">
          {/* 1. Essentials */}
          <Step n={1} title="Core Event Essentials" sub="The logistics students see first" Icon={SlidersHorizontal} badge={<span className="rounded-md bg-brand/25 px-2 py-1 text-[10px] font-bold text-brand-soft uppercase">Step 01 / 03</span>}>
            <div>
              <span className={label}>Event poster artwork</span>
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); onPoster(e.dataTransfer.files[0]); }}
                className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-line bg-ink/50 p-4 transition hover:border-brand"
              >
                <span className="grid aspect-[4/3] w-32 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand/40 via-surface-2 to-hot/30 sm:w-40">
                  {poster ? <img src={poster} alt="Poster preview" className="h-full w-full object-cover" /> : <ImagePlus size={26} className="text-white/70" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-semibold">{poster ? "Replace artwork" : "Drop high-res poster here"}</span>
                  <span className="mt-1 block text-xs text-muted">16:9 or 4:5 ratio • JPG, PNG, WebP up to 10MB</span>
                  <span className="mt-3 inline-block rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold">Browse files</span>
                </span>
                <input type="file" accept="image/*" hidden onChange={(e) => onPoster(e.target.files[0])} />
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="ev-title" className={label}>Event title</label>
                <span className="mb-2 text-[11px] text-muted">{f.title.length} / 80</span>
              </div>
              <div className="relative">
                <input id="ev-title" required maxLength={80} value={f.title} onChange={set("title")} placeholder="Solar Rave '25: Sub-Bass Resonance" className={`${field} pr-11`} />
                {f.title.trim().length >= 4 && <BadgeCheck size={19} className="absolute top-1/2 right-3.5 -translate-y-1/2 text-neon" />}
              </div>
            </div>

            <div>
              <span className={label}>Campus category</span>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Category">
                {categories.map(({ id, label: l, Icon }) => (
                  <button
                    type="button" key={id} role="radio" aria-checked={f.category === id}
                    onClick={() => setF({ ...f, category: id })}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${f.category === id ? "bg-brand glow-brand" : "border border-line bg-surface-2 hover:border-white/30"}`}
                  >
                    <Icon size={13} /> {l}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="ev-date" className={label}><CalendarDays size={12} className="mr-1 inline" />Date</label>
                <input id="ev-date" required type="date" value={f.date} onChange={set("date")} className={`${field} [color-scheme:dark]`} />
              </div>
              <div>
                <label htmlFor="ev-time" className={label}><Clock size={12} className="mr-1 inline" />Doors</label>
                <input id="ev-time" type="time" value={f.time} onChange={set("time")} className={`${field} [color-scheme:dark]`} />
              </div>
              <div>
                <label htmlFor="ev-end" className={label}>Ends</label>
                <input id="ev-end" type="time" value={f.endTime} onChange={set("endTime")} className={`${field} [color-scheme:dark]`} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
              <div>
                <label htmlFor="ev-venue" className={label}><MapPin size={12} className="mr-1 inline" />Campus venue</label>
                <input id="ev-venue" required value={f.venue} onChange={set("venue")} placeholder="Memorial Quad (Gate B)" className={field} />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="ev-cap" className={label}>Capacity cap</label>
                  <span className="mb-2 text-[11px] font-semibold text-neon">{f.capacity || 0} spots</span>
                </div>
                <input id="ev-cap" required type="number" min="1" max="20000" value={f.capacity} onChange={set("capacity")} className={field} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-ink/50 p-4">
              <div className="flex-1">
                <p className="font-display text-lg font-semibold">Ticket model</p>
                <p className="text-xs text-muted">{f.paid ? `Paid pass at $${f.price || 0}` : "Free RSVP with student ID + QR pass"}</p>
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-muted">
                Paid tier
                <input type="checkbox" checked={f.paid} onChange={set("paid")} className="peer sr-only" />
                <span className="relative h-7 w-12 rounded-full bg-surface-2 transition peer-checked:bg-neon after:absolute after:top-1 after:left-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
              </label>
              {f.paid && <input type="number" min="1" aria-label="Price in dollars" value={f.price} onChange={set("price")} className={`${field} w-24`} />}
            </div>
          </Step>

          {/* 2. AI vibe engine */}
          <Step n={2} title="AI Vibe Engine" sub="High-conversion campus copy, tuned for student culture" Icon={Sparkles} badge={copy && <AIBadge source={copy.source} />}>
            <div>
              <label htmlFor="vibe" className={label}>Describe the vibe (keywords)</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input id="vibe" value={vibe} onChange={(e) => setVibe(e.target.value)} placeholder="neon, underground, heavy bass, free merch" className={field} />
                <button type="button" onClick={() => write()} disabled={Boolean(writing)} className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-hot px-5 py-3 font-semibold glow-brand disabled:opacity-70">
                  <Sparkles size={16} className={writing === "write" ? "animate-spin" : ""} /> {writing === "write" ? "Writing…" : "Write with AI"}
                </button>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="ev-desc" className={label}>Description</label>
                <span className="mb-2 text-[11px] text-muted">{words} words</span>
              </div>
              <textarea id="ev-desc" rows={5} value={f.description} onChange={set("description")} placeholder="What's the vibe? Lineup, perks, dress code…" className={field} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold tracking-widest text-muted uppercase">Quick rewrites:</span>
              {rewrites.map((r) => (
                <button type="button" key={r.id} onClick={() => write(r.id)} disabled={Boolean(writing) || !f.description.trim()} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold transition hover:border-brand disabled:opacity-40">
                  {writing === r.id ? "Rewriting…" : r.label}
                </button>
              ))}
            </div>
          </Step>

          {/* 3. Social kit */}
          <Step n={3} title="AI Multi-Channel Social Kit" sub="Promo copy ready to post on every campus channel" Icon={Megaphone}>
            <div className="flex gap-1 rounded-full bg-surface-2 p-1 text-xs font-bold">
              {channels.map((c) => (
                <button type="button" key={c.id} onClick={() => setChannel(c.id)} className={`flex-1 rounded-full py-2 ${channel === c.id ? "bg-brand" : "text-muted"}`}>{c.label}</button>
              ))}
            </div>
            {copy ? (
              <>
                <div className="rounded-2xl bg-ink/60 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold tracking-widest text-muted uppercase">{channels.find((c) => c.id === channel).label.split(" ")[0]} copy</p>
                    <button type="button" onClick={copyCaption} className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold">
                      {copied ? <><Check size={13} className="text-neon" /> Copied</> : <><Copy size={13} /> Copy caption</>}
                    </button>
                  </div>
                  <p className="mt-3 text-sm whitespace-pre-line text-white/90">{copy.captions?.[channel]}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {copy.perks?.map((p) => <span key={p} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold">{p}</span>)}
                </div>
              </>
            ) : (
              <p className="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted">Hit <b className="text-white">Write with AI</b> above to generate captions for every channel ✨</p>
            )}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-ink/50 p-3">
              <span className="flex-1 text-sm text-muted">Target audience tone:</span>
              {tones.map((t) => (
                <button type="button" key={t.id} onClick={() => setTone(t.id)} aria-pressed={tone === t.id} className={`rounded-full px-3 py-1.5 text-xs font-bold ${tone === t.id ? "bg-brand" : "bg-surface-2 text-muted"}`}>{t.label}</button>
              ))}
            </div>
          </Step>
        </form>

        {/* Right column */}
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 font-display text-lg font-semibold"><span className="h-2 w-2 rounded-full bg-neon" /> Live Preview</p>
            <div className="flex rounded-full bg-surface-2 p-1 text-[11px] font-bold">
              {[["feed", "Student Feed Card"], ["pass", "Ticket Pass"]].map(([id, l]) => (
                <button key={id} onClick={() => setPreviewTab(id)} className={`rounded-full px-3 py-1 ${previewTab === id ? "bg-brand" : "text-muted"}`}>{l}</button>
              ))}
            </div>
          </div>

          {previewTab === "feed" ? (
            <div className="overflow-hidden rounded-3xl border border-line bg-surface p-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-brand/50 via-surface-2 to-hot/40">
                {poster && <img src={poster} alt="" className="h-full w-full object-cover" />}
                <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase"><Music size={11} /> {catLabel}</span>
                <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold text-neon uppercase">{f.paid && f.price ? `$${f.price} pass` : "Free pass"} • {f.capacity || 0} left</span>
                <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold"><MapPin size={10} /> {f.venue || "Venue"}</span>
              </div>
              <div className="p-2 pt-4">
                <h3 className="font-display text-2xl leading-tight font-bold">{f.title || "Your event title"}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted">Hosted by <b className="text-white">{dashboard.club}</b> <BadgeCheck size={14} className="text-neon" /></p>
                <p className="mt-1 text-xs font-semibold text-neon">{niceDate}</p>
                <p className="mt-2 line-clamp-2 text-sm text-white/70">{f.description || "Your AI-written description will show here."}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted">0 / {f.capacity || 0} going</span>
                  <span className="rounded-full bg-brand px-5 py-2 text-sm font-semibold">{f.paid ? "Get Pass" : "RSVP Free"}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-line bg-surface">
              <div className="p-5">
                <p className="text-[10px] font-bold tracking-widest text-muted uppercase">Entry pass preview</p>
                <h3 className="mt-1 font-display text-xl font-bold">{f.title || "Your event title"}</h3>
                <p className="text-sm text-muted">{niceDate} • {f.venue || "Venue"}</p>
                <p className="mt-2 text-xs">Attendee: <b>{displayName || "Student Name"}</b></p>
              </div>
              <div className="relative flex items-center"><span className="absolute -left-3 h-6 w-6 rounded-full bg-ink" /><span className="mx-5 w-full border-t-2 border-dashed border-line" /><span className="absolute -right-3 h-6 w-6 rounded-full bg-ink" /></div>
              <div className="grid place-items-center p-5">
                <div className="rounded-2xl bg-white p-3"><QRCodeSVG value={`preview:${f.title || "event"}`} size={120} /></div>
                <p className="mt-2 flex items-center gap-1 text-xs text-muted"><QrCode size={12} /> Single-entry encrypted QR</p>
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold">Publishing Readiness</p>
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${ready === 4 ? "bg-neon/15 text-neon" : "bg-surface-2 text-muted"}`}>{ready} / 4 complete</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {checks.map((c) => (
                <li key={c.label} className={`flex items-center gap-2 text-sm ${c.ok ? "" : "text-muted"}`}>
                  {c.ok ? <CircleCheck size={17} className="text-neon" /> : <Circle size={17} />} {c.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold tracking-widest text-muted uppercase">Predictive reach</p>
              <span className={`flex items-center gap-1 font-display font-bold ${reach > 1200 ? "text-neon" : "text-brand-soft"}`}><TrendingUp size={16} /> {demand}</span>
            </div>
            <p className="mt-2"><span className="font-display text-4xl font-bold">~{reach.toLocaleString()}</span> <span className="text-sm text-muted">students likely to see it</span></p>
            <p className="mt-1 text-xs text-muted">Estimated from category interest, capacity, price and how complete your listing is.</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div animate={{ width: `${Math.min(100, (reach / 2400) * 100)}%` }} className="h-full rounded-full bg-gradient-to-r from-brand to-neon" />
            </div>
            <p className="mt-3 flex items-center gap-1 text-xs text-hot"><Flame size={12} /> Tip: a poster + 15-word description boosts reach ~25%</p>
          </div>
        </aside>
      </div>

      {/* Mobile publish bar */}
      <div className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] z-40 md:hidden">
        <motion.button whileTap={{ scale: 0.98 }} form="create-event" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand disabled:opacity-60">
          {busy ? "Publishing…" : `Publish Event (${ready}/4)`} <Rocket size={18} />
        </motion.button>
      </div>
    </section>
  );
}
