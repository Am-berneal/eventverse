import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, AudioLines, BadgeCheck, CalendarClock, Check, ChevronRight, CircleCheck, Clock, Code2, Copy, GraduationCap,
  MapPin, Paintbrush, QrCode, Rocket, ScanLine, Share2, ShieldCheck, Sparkles, Ticket, Trophy, UserPlus, Users, BarChart3, Music,
} from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import Avatar from "../components/Avatar";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";
import { allBadges } from "../data/socialData";
import { me, tickets, getEvent } from "../data/appData";

export const handleFor = (name = "") => name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "");

const clubs = [
  { id: "sound-lab", name: "Sound Lab", role: "Admin", Icon: AudioLines, tone: "bg-brand/30 text-brand-soft" },
  { id: "beats", name: "Campus EDM", role: "Member", Icon: Music, tone: "bg-hot/20 text-hot" },
  { id: "acm", name: "ASES Chapter", role: "Lead Core", Icon: Rocket, tone: "bg-white/10 text-white" },
  { id: "fashion", name: "Design Hub", role: "Member", Icon: Paintbrush, tone: "bg-neon/15 text-neon" },
  { id: "robotics", name: "Hack Club", role: "Hacker", Icon: Code2, tone: "bg-brand/30 text-brand-soft" },
  { id: "film", name: "BASIS", role: "Analyst", Icon: BarChart3, tone: "bg-white/10 text-white" },
];
const badgeTone = {
  Legendary: "from-neon/25 text-neon",
  Epic: "from-brand/30 text-brand-soft",
  Rare: "from-hot/20 text-hot",
  Special: "from-white/10 text-white",
};

// Simple barcode drawn from the pass id, so each user gets a unique-looking code
function Barcode({ code }) {
  const bars = [...code].flatMap((ch, i) => {
    const n = ch.charCodeAt(0);
    return [{ w: 1 + (n % 3), gap: 1 + ((n >> 2) % 2), key: i }];
  });
  let x = 0;
  return (
    <svg viewBox={`0 0 ${bars.reduce((s, b) => s + b.w + b.gap, 0)} 40`} className="h-16 w-full" preserveAspectRatio="none" role="img" aria-label={`Pass barcode ${code}`}>
      {bars.map((b) => {
        const r = <rect key={b.key} x={x} y="0" width={b.w} height="40" style={{ fill: "var(--color-brand-soft)" }} />;
        x += b.w + b.gap;
        return r;
      })}
    </svg>
  );
}

const Card = ({ className = "", children }) => <div className={`rounded-3xl border border-line bg-surface ${className}`}>{children}</div>;

export default function PublicProfile() {
  const { handle } = useParams();
  const navigate = useNavigate();
  const { user, profile, displayName } = useAuth();
  const { isFollowing, toggleFollow, campus } = useAppStore();

  const myName = displayName || me.name;
  const isMe = Boolean(user) && handleFor(myName) === handle;
  const name = isMe ? myName : handle.split(".").map((w) => w[0]?.toUpperCase() + w.slice(1)).join(" ");
  const avatar = isMe ? profile?.photoURL || user?.photoURL : `https://picsum.photos/seed/u-${handle}/300/300`;
  const major = isMe ? profile?.major || me.major : "Symbolic Systems";
  const year = isMe ? profile?.year || me.year : "'26";
  const fid = `u:${handle}`;
  const following = isFollowing(fid);
  const url = `${window.location.origin}/u/${handle}`;
  const top = allBadges.filter((b) => b.unlocked).slice(0, 4);
  const next = tickets.filter((t) => t.status === "upcoming");
  const passCode = `PASS-EV-2026-${campus.short}-${(handle.length * 7919) % 100000}`;

  const follow = () => {
    if (!user) { toast("Log in to follow people ✨"); return navigate("/login", { state: { from: { pathname: `/u/${handle}` } } }); }
    toggleFollow(fid);
    toast(following ? `Unfollowed ${name.split(" ")[0]}` : `Following ${name.split(" ")[0]} ✨`);
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: `${name} on EventVerse`, url });
      else { await navigator.clipboard.writeText(url); toast.success("Profile link copied 🔗"); }
    } catch { /* closed */ }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); toast.success("QR link copied 🔗"); } catch { toast.error("Couldn't copy"); }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-5">
      <div className="flex items-center gap-3 md:hidden">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <span><span className="block text-[10px] font-bold tracking-widest text-neon uppercase">EventVerse</span><span className="font-display text-xl font-bold">Public Profile</span></span>
      </div>

      <p className="mt-4 flex items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm text-muted md:mt-0">
        <QrCode size={16} className="text-neon" /> <span className="flex-1">Shared via <b className="text-white">EventVerse Wrapped QR</b> • {campus.name}</span>
        <span className="hidden items-center gap-1.5 text-[11px] font-bold text-neon uppercase sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Active campus pulse</span>
      </p>

      {/* Hero */}
      <Card className="relative mt-4 overflow-hidden">
        <div className="relative h-40 md:h-56">
          <Img src={`https://picsum.photos/seed/cover-${handle}/1400/500`} className="h-full w-full" />
          <span className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-brand/20" />
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-bold text-neon uppercase backdrop-blur">
            <ShieldCheck size={13} /> {campus.short} authenticated
          </span>
        </div>
        <div className="relative px-5 pb-5">
          <div className="-mt-16 flex flex-col gap-4 md:flex-row md:items-end">
            <span className="relative w-fit">
              <span className="block rounded-[28px] bg-gradient-to-br from-neon via-brand-soft to-hot p-[3px]">
                <Avatar src={avatar} name={name} size={120} className="rounded-[26px]! border-4 border-surface" />
              </span>
              <span className="absolute -right-2 -bottom-2 grid h-9 w-9 place-items-center rounded-full border-4 border-surface bg-neon text-ink"><BadgeCheck size={16} /></span>
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="flex flex-wrap items-center gap-2 font-display text-3xl font-bold md:text-4xl">
                {name}
                <span className="flex items-center gap-1 rounded-full bg-brand/30 px-2.5 py-1 text-[11px] font-bold tracking-wider text-brand-soft uppercase"><AudioLines size={12} /> Bass Prophet 🎧</span>
              </h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-semibold text-brand-soft">@{handle}</span>
                <span className="flex items-center gap-1 text-muted"><GraduationCap size={14} /> {isMe ? me.college : campus.name} • {major}, {year}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {isMe ? (
                <Link to="/profile" className="flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold glow-brand">Edit profile</Link>
              ) : (
                <button onClick={follow} aria-pressed={following} className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold ${following ? "bg-surface-2" : "bg-brand glow-brand"}`}>
                  {following ? <><Check size={17} /> Following</> : <><UserPlus size={17} /> Follow</>}
                </button>
              )}
              <button onClick={share} className="flex items-center gap-2 rounded-full bg-surface-2 px-4 py-3 font-semibold"><Share2 size={16} /> Share</button>
              <button onClick={copy} className="hidden items-center gap-2 rounded-full bg-surface-2 px-4 py-3 font-semibold sm:flex"><Copy size={16} /> Copy QR link</button>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[["24", "Events attended", ""], ["12", "Clubs active", "text-brand-soft"], ["5w 🔥", "Event streak", "text-neon"]].map(([v, l, tone]) => (
              <div key={l} className="rounded-2xl bg-ink/60 py-3 text-center">
                <p className={`font-display text-2xl font-bold ${tone}`}>{v}</p>
                <p className="text-[10px] font-bold tracking-widest text-muted uppercase">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-8">
          {/* Badges */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold"><Trophy size={20} className="text-neon" /> Top Badges <span className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-muted">{top.length} unlocked</span></h2>
              {isMe && <Link to="/badges" className="flex items-center gap-1 text-sm font-semibold text-brand-soft">Trophy vault <ChevronRight size={15} /></Link>}
            </div>
            <div className="no-scrollbar -mx-4 mt-3 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
              {top.map((b) => (
                <Link key={b.id} to={isMe ? `/badges?b=${b.id}` : "#"} onClick={(e) => { if (!isMe) { e.preventDefault(); toast(`${b.emoji} ${b.name} — ${b.desc}`); } }} className={`flex w-60 shrink-0 gap-3 rounded-3xl border border-line bg-gradient-to-br to-surface p-4 sm:w-auto ${badgeTone[b.rarity] || "from-white/5"}`}>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink/60 text-3xl">{b.emoji}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-bold text-white">{b.name}</span>
                    <span className="text-[11px] font-bold uppercase">{b.rarity}</span> <span className="text-xs text-muted">• {b.unlocked}</span>
                    <span className="mt-1 line-clamp-2 block text-xs text-white/70">{b.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Going next */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold"><Ticket size={20} className="text-neon" /> Going Next <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[11px] text-neon">{next.length} confirmed</span></h2>
              <span className="hidden text-xs text-muted sm:block">Synced with campus calendar</span>
            </div>
            <div className="mt-3 space-y-3">
              {next.map((t, i) => {
                const e = getEvent(t.eventId);
                return (
                  <Link key={t.id} to={`/events/${t.eventId}`} className="flex overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-brand">
                    <div className="relative w-28 shrink-0 sm:w-48">
                      <Img src={e?.image || t.image} className="h-full min-h-32 w-full" />
                      <span className="absolute top-2 left-2 rounded-full bg-neon px-2 py-0.5 text-[10px] font-bold text-ink uppercase">{i === 0 ? "Tonight" : "This Friday"}</span>
                    </div>
                    <div className="min-w-0 flex-1 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[10px] font-bold tracking-widest text-neon uppercase">{t.tag} presents</span>
                        <span className="flex shrink-0 items-center gap-1 rounded-full bg-neon/15 px-2 py-0.5 text-[10px] font-bold text-neon uppercase"><CircleCheck size={11} /> {i === 0 ? "Going" : "RSVP confirmed"}</span>
                      </div>
                      <p className="mt-1 truncate font-display text-xl font-bold">{t.title}</p>
                      <p className="mt-1 flex items-center gap-1 truncate text-sm text-muted"><Clock size={13} /> {t.when}</p>
                      <p className="flex items-center gap-1 truncate text-sm text-muted"><MapPin size={13} /> {t.where}</p>
                      <p className="mt-2 text-xs text-white/70">+{e?.claimed || 80} classmates attending</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Side column */}
        <aside className="min-w-0 space-y-5">
          <Card className="bg-gradient-to-br from-brand/30 via-surface to-hot/15 p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase">✨ Season recap</span>
              <span className="text-xs text-muted">2026</span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold">{name.split(" ")[0]}'s Fall '26 Wrapped</p>
            <p className="text-sm text-muted">Top 2% campus night owl • 24 events • #1 vibe: EDM & Raves</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[["#1", "EDM & Raves"], ["71h", "On campus"], ["Top 2%", "Social pulse"]].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-ink/50 p-2"><p className="font-display text-xl font-bold text-neon">{v}</p><p className="text-[10px] text-muted">{l}</p></div>
              ))}
            </div>
            <button onClick={() => (user ? navigate("/wrapped") : navigate("/login", { state: { from: { pathname: "/wrapped" } } }))} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-semibold glow-brand">
              {isMe ? "View my Wrapped 🚀" : "Get your own Wrapped 🚀"}
            </button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Users size={18} /> Campus Clubs</h3>
              <span className="text-xs text-muted">{clubs.length} joined</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {clubs.map(({ id, name: n, role, Icon, tone }) => (
                <Link key={n} to={`/clubs/${id}`} className="flex items-center gap-2 rounded-2xl bg-surface-2 p-2.5 transition hover:bg-white/10">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={16} /></span>
                  <span className="min-w-0"><span className="block truncate text-sm font-semibold">{n}</span><span className="block text-[10px] font-bold text-muted uppercase">{role}</span></span>
                </Link>
              ))}
            </div>
          </Card>

          {isMe && (
            <Card className="p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">Active scan code</span>
                <span className="flex items-center gap-1 text-xs font-semibold text-neon"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Ready for gate</span>
              </div>
              <div className="mt-3 rounded-2xl bg-ink p-4 text-center">
                <Barcode code={passCode} />
                <p className="mt-2 font-mono text-xs tracking-widest text-muted">{passCode}</p>
              </div>
              <Link to="/tickets" className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-soft"><ScanLine size={15} /> Open my passes</Link>
            </Card>
          )}

          <p className="flex items-center gap-3 rounded-3xl border border-line bg-surface p-4 text-sm text-muted">
            <CircleCheck size={20} className="shrink-0 text-neon" /> Verified {campus.short} .edu student • Profile visibility set by {isMe ? "you" : "the owner"} in Settings
          </p>
        </aside>
      </div>
    </section>
  );
}
