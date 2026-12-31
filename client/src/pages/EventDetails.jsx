import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, BadgeCheck, Bookmark, CalendarCheck, CalendarDays, Flame, Headphones,
  Map, MapPin, Navigation, Plus, Share2, Ticket, Timer, Users,
} from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import Progress from "../components/Progress";
import ComingSoon from "./ComingSoon";
import { getClub, getEvent, tickets } from "../data/appData";
import { useAuth } from "../context/AuthContext";
import { isFirebaseConfigured } from "../lib/firebase";
import { api } from "../lib/api";
import { useAppStore } from "../context/AppStore";

const goingAvatars = ["g1", "g2", "g3", "g4"].map((s) => `https://picsum.photos/seed/${s}/80/80`);

export const googleCalUrl = (e) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&location=${encodeURIComponent(e.venueLong || e.venue)}&details=${encodeURIComponent("Your EventVerse pass is in the app 🎟️")}`;

export default function EventDetails() {
  const { id } = useParams();
  const event = getEvent(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isSaved, toggleSave, ticketFor, addTicket } = useAppStore();
  const [following, setFollowing] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!event) return <ComingSoon title="Event not found" />;

  const club = getClub(event.clubId);
  const left = event.capacity - event.claimed;
  const pct = Math.round((event.claimed / event.capacity) * 100);
  const myPass = ticketFor(event.id) || tickets.find((t) => t.eventId === event.id && t.status === "upcoming");

  const rsvp = async () => {
    if (!user) {
      toast("Log in to claim your pass 🎟️");
      return navigate("/login", { state: { from: { pathname: `/events/${event.id}` } } });
    }
    // Already going → open the existing pass instead of creating a second one
    if (myPass) return navigate(`/tickets/${myPass.id}`);
    // Demo mode → ticket saved on this device so you can see the flow without Firebase
    if (!isFirebaseConfigured) {
      const id = `EV-${Date.now().toString().slice(-5)}-DEMO`;
      addTicket({ id, eventId: event.id });
      return navigate(`/tickets/${id}`, { state: { eventId: event.id } });
    }
    setBusy(true);
    try {
      const { ticket } = await api(`/events/${event.id}/rsvp`, { method: "POST" });
      addTicket({ id: ticket.id, eventId: event.id });
      navigate(`/tickets/${ticket.id}`, { state: { eventId: event.id } });
    } catch (err) {
      // The server says we already have one → go to it
      if (err.ticketId) {
        addTicket({ id: err.ticketId, eventId: event.id });
        return navigate(`/tickets/${err.ticketId}`);
      }
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: event.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied!");
      }
    } catch { /* closed */ }
  };

  const infoRows = [
    {
      Icon: CalendarDays, tone: "bg-brand/20 text-brand-soft",
      title: event.longDate, sub: event.timeRange,
      action: <a href={googleCalUrl(event)} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1.5 text-xs font-semibold"><CalendarCheck size={13} /> Add</a>,
    },
    {
      Icon: MapPin, tone: "bg-neon/15 text-neon",
      title: event.venueLong, sub: event.address, extra: `${event.distance} • On Campus`,
      action: <a href={`https://www.google.com/maps/search/${encodeURIComponent(event.venueLong + " " + event.address)}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1.5 text-xs font-semibold"><Map size={13} /> Map</a>,
    },
    {
      Icon: Ticket, tone: "bg-hot/20 text-hot",
      title: "General Student RSVP", sub: "Student ID tap at gate",
      action: <span className="rounded-full bg-neon px-3 py-1 text-xs font-bold text-ink">{event.price ? `$${event.price}` : "FREE"}</span>,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl md:px-4 md:py-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Poster */}
        <div className="relative min-w-0 lg:sticky lg:top-24 lg:self-start">
          <Img src={event.image} className="aspect-[4/3] md:rounded-3xl lg:aspect-[4/5]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/40 md:rounded-3xl lg:hidden" />
          <div className="absolute inset-x-4 top-4 flex justify-between">
            <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-11 w-11 place-items-center rounded-full bg-black/50 backdrop-blur">
              <ArrowLeft size={19} />
            </button>
            <div className="flex gap-2">
              <button onClick={() => toggleSave(event.id)} aria-label="Save" className="grid h-11 w-11 place-items-center rounded-full bg-black/50 backdrop-blur">
                <Bookmark size={18} className={isSaved(event.id) ? "fill-neon text-neon" : ""} />
              </button>
              <button onClick={share} aria-label="Share" className="grid h-11 w-11 place-items-center rounded-full bg-black/50 backdrop-blur">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="min-w-0 px-4 pb-32 md:px-0 lg:pb-8">
          <div className="-mt-6 flex flex-wrap gap-2 lg:mt-0">
            <span className="relative flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-bold uppercase"><Headphones size={13} /> {event.genreLong}</span>
            {left <= 20 && <span className="relative flex items-center gap-1.5 rounded-full bg-hot px-3 py-1.5 text-xs font-bold uppercase"><Flame size={13} /> {left} spots left</span>}
            <span className="relative flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-bold text-neon uppercase"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Live RSVP</span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase">
            <span className="rounded bg-neon/15 px-2 py-0.5 text-neon">{event.official}</span>
            <span className="text-muted">• {event.ageLimit}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl leading-tight font-bold md:text-4xl">{event.title}</h1>

          {/* Organizer */}
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
            <Img src={club.logo} className="h-12 w-12 shrink-0" rounded="rounded-full" />
            <Link to={`/clubs/${club.id}`} className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-semibold">{event.clubName || club.name} <BadgeCheck size={15} className="text-neon" /></p>
              <p className="truncate text-xs text-muted">Official Student Org • {club.stats.members} members</p>
            </Link>
            <button
              onClick={() => setFollowing(!following)}
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-bold uppercase ${following ? "bg-brand" : "bg-surface-2"}`}
            >
              {following ? "Following" : <><Plus size={13} /> Follow</>}
            </button>
          </div>

          {/* Info rows */}
          <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
            {infoRows.map(({ Icon, tone, title, sub, extra, action }) => (
              <div key={title} className="flex items-center gap-3 p-4">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={19} /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted">{sub}</p>
                  {extra && <p className="text-xs font-semibold text-neon">{extra}</p>}
                </div>
                {action}
              </div>
            ))}
          </div>

          {/* Capacity */}
          <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase"><span className="h-2 w-2 rounded-full bg-neon" /> Live pass capacity</span>
              {pct >= 75 && <span className="rounded-md bg-hot/20 px-2 py-0.5 text-[11px] font-bold text-hot">High Demand</span>}
            </div>
            <div className="mt-3 flex items-end justify-between">
              <p><span className="font-display text-3xl font-bold">{event.claimed}</span><span className="text-muted"> /{event.capacity} claimed</span></p>
              <p className="font-semibold text-neon">{pct}% Full</p>
            </div>
            <Progress value={event.claimed} max={event.capacity} className="mt-3" />
            <div className="mt-3 flex justify-between text-xs">
              <span className="flex items-center gap-1 text-hot"><Timer size={13} /> {pct >= 75 ? "Selling out fast" : "Filling up"}</span>
              <span className="text-neon">Only {left} passes remain</span>
            </div>
          </div>

          {/* Who's going */}
          <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-semibold"><Users size={17} className="text-brand-soft" /> Who's Going</p>
              <Link to={`/events/${event.id}/going`} className="text-xs font-semibold text-brand-soft">View All ({event.claimed})</Link>
            </div>
            <Link to={`/events/${event.id}/going`} className="mt-3 flex items-center gap-3">
              <div className="flex -space-x-3">
                {goingAvatars.map((a) => <Img key={a} src={a} className="h-10 w-10 border-2 border-surface" rounded="rounded-full" />)}
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-surface bg-brand text-xs font-bold">+{Math.max(0, event.claimed - 4)}</span>
              </div>
              <p className="text-sm text-white/80"><b>Aarav, Maya, Jay</b> and {Math.max(0, event.claimed - 3)} other classmates are going</p>
            </Link>
          </div>

          {/* About */}
          <h2 className="mt-8 font-display text-2xl font-bold">About This Event</h2>
          {event.about.map((p) => <p key={p} className="mt-3 leading-relaxed text-white/75">{p}</p>)}
          <div className="mt-4 flex flex-wrap gap-2">
            {event.perks.map((p) => <span key={p} className="rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold">{p}</span>)}
          </div>

          {/* Map + gate */}
          <div className="mt-8 flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-bold">Stage Map & Entry</h2>
            <span className="text-xs text-muted">{event.doors}</span>
          </div>
          <div className="relative mt-3 h-44 overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_30%_40%,#2a2a3a_0,transparent_40%),radial-gradient(circle_at_70%_70%,#22222f_0,transparent_45%)] bg-surface">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#ffffff14_1px,transparent_1px),linear-gradient(90deg,#ffffff14_1px,transparent_1px)] [background-size:28px_28px]" />
            <span className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand glow-brand"><MapPin size={22} /></span>
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-ink/80 px-3 py-2 text-xs backdrop-blur">
              <span className="flex items-center gap-1.5"><Navigation size={13} className="text-neon" /> Entry: {event.gate}</span>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent(event.venueLong)}`} target="_blank" rel="noreferrer" className="font-semibold text-brand-soft">Directions</a>
            </div>
          </div>

          {/* Desktop RSVP */}
          <div className="mt-8 hidden items-center justify-between rounded-2xl border border-line bg-surface p-4 lg:flex">
            <div>
              <p className="text-xs text-muted uppercase">Access</p>
              <p className="font-display text-2xl font-bold text-neon">{event.price ? `$${event.price}` : "FREE"}</p>
            </div>
            <motion.button whileTap={{ scale: 0.97 }} onClick={rsvp} disabled={busy} className="flex items-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold glow-brand disabled:opacity-60">
              <Ticket size={18} /> {busy ? "Claiming…" : myPass ? "View my pass" : "RSVP Now"}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile sticky RSVP bar */}
      <div className="fixed inset-x-3 bottom-24 z-40 flex items-center justify-between rounded-2xl border border-line bg-surface/95 p-3 backdrop-blur-xl lg:hidden">
        <div className="pl-1">
          <p className="text-[10px] text-muted uppercase">Access: <b className="font-display text-lg text-neon">{event.price ? `$${event.price}` : "FREE"}</b></p>
          <p className="flex items-center gap-1 text-xs text-hot"><Flame size={12} /> {left} Left</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={rsvp} disabled={busy} className="flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold glow-brand disabled:opacity-60">
          <Ticket size={18} /> {busy ? "Claiming…" : myPass ? "View my pass" : "RSVP Now"}
        </motion.button>
      </div>
    </div>
  );
}
