import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, BadgeCheck, BarChart3, Camera, Ellipsis, GraduationCap, Mail,
  MapPin, MessagesSquare, Plus, Send, Share, Star, Users,
} from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import Badge from "../components/Badge";
import ClubArchive from "../components/ClubArchive";
import MessageSheet from "../components/MessageSheet";
import { getClub } from "../data/appData";

export default function ClubProfile() {
  const { id } = useParams();
  const club = getClub(id);
  const navigate = useNavigate();
  const [joined, setJoined] = useState(false);
  const [tab, setTab] = useState("upcoming");
  const clubEmail = `${club.id}@clubs.eventverse.app`;
  const [dmOpen, setDmOpen] = useState(false);
  const mail = (subject) => (window.location.href = `mailto:${clubEmail}?subject=${encodeURIComponent(subject)}`);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: club.name, url });
      else { await navigator.clipboard.writeText(url); toast.success("Club link copied 🔗"); }
    } catch { /* closed */ }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-5">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <span className="flex items-center gap-1.5 rounded-full bg-neon/15 px-3 py-1 text-[10px] font-bold tracking-wider text-neon uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Active Collective
        </span>
        <div className="flex gap-2">
          <button aria-label="Share" onClick={share} className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><Share size={16} /></button>
          <button aria-label="Report club" onClick={() => (window.location.href = `mailto:support@eventverse.app?subject=${encodeURIComponent(`Report: ${club.name}`)}`)} className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><Ellipsis size={18} /></button>
        </div>
      </div>

      {/* Banner + logo */}
      <div className="relative mt-4">
        <Img src={club.banner} className="aspect-[2.4/1]" rounded="rounded-3xl" />
        <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold backdrop-blur">
          <Star size={12} className="fill-neon text-neon" /> {club.rating}
        </span>
        <div className="absolute -bottom-10 left-4">
          <Img src={club.logo} className="h-24 w-24 border-4 border-ink" rounded="rounded-2xl" />
          <span className="absolute -right-2 -bottom-2 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-neon text-ink"><BadgeCheck size={16} /></span>
        </div>
        <div className="absolute right-3 -bottom-14 flex gap-2">
          {[
            { Icon: MessagesSquare, label: "Message club", go: () => setDmOpen(true) },
            { Icon: Camera, label: "Club Instagram", go: () => window.open(`https://instagram.com/${club.id.replace(/-/g, "")}`, "_blank", "noopener") },
            { Icon: Mail, label: "Email club", go: () => mail(`Question for ${club.name}`) },
          ].map(({ Icon, label, go }) => (
            <button key={label} aria-label={label} onClick={go} className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 transition hover:bg-brand"><Icon size={17} /></button>
          ))}
        </div>
      </div>

      <h1 className="mt-14 font-display text-3xl font-bold">{club.name}</h1>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><GraduationCap size={15} /> {club.dept}</p>
      <p className="mt-3 leading-relaxed text-white/80">{club.bio}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {club.tags.map((t) => <Badge key={t} tone="muted">{t}</Badge>)}
        <Badge tone="neon">Open to all</Badge>
      </div>

      <div className="mt-5 flex gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => { setJoined(!joined); if (!joined) toast.success(`Welcome to ${club.short}! 🎉`); }}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full py-4 font-bold tracking-wide uppercase ${joined ? "border border-brand bg-brand/20" : "bg-brand glow-brand"}`}
        >
          {joined ? "Joined ✓" : <><Plus size={18} /> Join Club / Follow</>}
        </motion.button>
        <button aria-label="Message club" onClick={() => setDmOpen(true)} className="grid w-16 place-items-center rounded-full bg-surface-2 transition hover:bg-brand"><Send size={18} /></button>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 rounded-2xl border border-line bg-surface py-5 text-center">
        <div><p className="font-display text-3xl font-bold">{club.stats.events}</p><p className="text-[10px] tracking-widest text-muted uppercase">Events</p></div>
        <div><p className="font-display text-3xl font-bold text-neon">{club.stats.members}</p><p className="text-[10px] tracking-widest text-muted uppercase">Members</p></div>
        <div><p className="font-display text-3xl font-bold text-brand-soft">{club.stats.dancers}</p><p className="text-[10px] tracking-widest text-muted uppercase">Attendees</p></div>
      </div>

      {/* Tabs */}
      <div className="mt-6 grid grid-cols-2 rounded-full border border-line bg-surface p-1">
        {[{ id: "upcoming", label: "Upcoming", count: club.upcoming.length }, { id: "past", label: "Past Archive", count: club.pastCount }].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className="relative z-10 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold uppercase">
            {tab === t.id && <motion.span layoutId="club-tab" className="absolute inset-0 -z-10 rounded-full bg-brand" />}
            {t.label}
            <span className="rounded-full bg-black/30 px-2 text-xs">{t.count}</span>
          </button>
        ))}
      </div>

      {tab === "upcoming" ? (
        <div className="mt-5 space-y-5">
          {club.upcoming.map((e) => (
            <article key={e.id} className="overflow-hidden rounded-3xl border border-line bg-surface">
              <div className="relative">
                <Img src={e.image} className="aspect-[2.2/1]" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">{e.badges.map((b) => <Badge key={b.text} tone={b.tone} dot={b.tone === "hot"}>{b.text}</Badge>)}</div>
                <span className="absolute right-3 bottom-3 rounded-lg bg-black/60 px-2 py-1 text-xs font-semibold backdrop-blur">{e.when}</span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-xl font-semibold">{e.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} className="text-neon" /> {e.venue}</p>
                <div className="mt-4 flex items-center justify-between">
                  {e.going ? (
                    <span className="flex items-center gap-1.5 text-xs text-muted"><Users size={14} /> +{e.going} going</span>
                  ) : (
                    <span className={`text-xs ${e.note?.includes("selling") ? "font-bold text-neon uppercase" : "text-muted"}`}>{e.note}</span>
                  )}
                  <Link
                    to={e.id === "solar-rave" ? `/events/${e.id}` : "/events/solar-rave"}
                    className={`flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold uppercase ${e.going ? "bg-brand-soft text-ink" : "bg-surface-2"}`}
                  >
                    {e.cta} {e.going && <ArrowRight size={14} />}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <ClubArchive />
      )}

      {/* Leadership */}
      <div className="mt-6 rounded-3xl border border-line bg-surface p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><BarChart3 size={18} className="text-brand-soft" /> Club Leadership</h3>
          <span className="text-[10px] font-bold tracking-wider text-muted uppercase">{club.leaders.term}</span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 font-bold">AP</span>
          <div className="flex-1">
            <p className="font-semibold">{club.leaders.names}</p>
            <p className="text-xs text-muted">{club.leaders.role}</p>
          </div>
          <button aria-label="Email leaders" onClick={() => mail(`For the ${club.short} board`)} className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 transition hover:bg-brand"><Mail size={16} /></button>
        </div>
      </div>
      <MessageSheet open={dmOpen} onClose={() => setDmOpen(false)} club={club} />
    </section>
  );
}
