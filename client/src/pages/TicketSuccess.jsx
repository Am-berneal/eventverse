import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight, AudioLines, BadgeCheck, CalendarDays, Share, SunMedium, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import { getClub, getEvent, me, tickets } from "../data/appData";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";
import { googleCalUrl } from "./EventDetails";
import { useTheme } from "../context/ThemeContext";

function Confetti() {
  const { colors } = useTheme();
  const confettiColors = [colors.neon, colors.brand, colors.hot, colors.brandSoft];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden">
      {Array.from({ length: 28 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-1.5 rounded-sm"
          style={{ left: `${(i * 37) % 100}%`, background: confettiColors[i % 4] }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: 260, opacity: 0, rotate: 360 }}
          transition={{ duration: 1.8 + (i % 5) * 0.3, delay: (i % 7) * 0.08, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export default function TicketSuccess() {
  const { ticketId } = useParams();
  const { state } = useLocation();
  const { user } = useAuth();
  const [bright, setBright] = useState(false);
  const { colors } = useTheme();

  const { myTickets } = useAppStore();
  const saved = tickets.find((t) => t.id === ticketId) || myTickets.find((t) => t.id === ticketId);
  const event = getEvent(state?.eventId || saved?.eventId || "solar-rave");
  const club = getClub(event.clubId);
  const attendee = user?.displayName || me.name;
  const justBooked = Boolean(state?.eventId);

  const share = async () => {
    const text = `I'm going to ${event.title} 🎉`;
    try {
      if (navigator.share) await navigator.share({ title: "My EventVerse pass", text, url: window.location.origin + `/events/${event.id}` });
      else { await navigator.clipboard.writeText(text); toast.success("Copied!"); }
    } catch { /* closed */ }
  };

  return (
    <section className="relative mx-auto max-w-md px-4 py-6">
      {justBooked && <Confetti />}

      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/15 px-3 py-1.5 text-[11px] font-bold tracking-wider text-neon uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" /> RSVP Confirmed • Pass Active
        </span>
        <motion.h1
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="mt-3 font-display text-5xl font-bold"
        >
          You're in! 🎉
        </motion.h1>
        <p className="mt-2 text-white/70">Your pass has been secured and synced to your student ID.</p>
      </div>

      {/* Ticket */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface"
      >
        <div className="p-4">
          <div className="relative">
            <Img src={event.image} className="aspect-[16/9]" rounded="rounded-2xl" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2 text-[10px] font-bold uppercase">
              <span className="rounded bg-black/60 px-2 py-1 text-neon">{event.genreLong}</span>
              <span className="rounded bg-brand px-2 py-1">Verified Student</span>
            </div>
            <h2 className="absolute right-4 bottom-3 left-4 font-display text-2xl leading-tight font-bold">{event.title}</h2>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="flex items-center gap-2 font-display text-lg font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand"><AudioLines size={15} /></span>
              {club.name} <BadgeCheck size={16} className="text-neon" />
            </p>
            <span className="rounded-md bg-surface-2 px-2 py-1 text-[10px] font-bold text-muted uppercase">
              {event.price ? `$${event.price}` : "Free RSVP"}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 rounded-2xl bg-ink/60 p-4 text-sm">
            <div><dt className="text-[10px] tracking-widest text-muted uppercase">Date</dt><dd className="font-semibold">{event.longDate}</dd></div>
            <div><dt className="text-[10px] tracking-widest text-muted uppercase">Time</dt><dd className="font-semibold">{event.timeRange.split("(")[0]}</dd><dd className="text-xs text-muted">{event.doors}</dd></div>
            <div><dt className="text-[10px] tracking-widest text-muted uppercase">Location</dt><dd className="font-semibold">{event.venue}</dd><dd className="text-xs text-neon">{event.gate}</dd></div>
            <div><dt className="text-[10px] tracking-widest text-muted uppercase">Attendee</dt><dd className="font-semibold">{attendee}</dd><dd className="text-xs text-muted">ID: {me.studentId}</dd></div>
          </dl>
        </div>

        {/* Perforation */}
        <div className="relative flex items-center">
          <span className="absolute -left-4 h-8 w-8 rounded-full bg-ink" />
          <span className="mx-6 w-full border-t-2 border-dashed border-line" />
          <span className="absolute -right-4 h-8 w-8 rounded-full bg-ink" />
        </div>

        <div className="p-5">
          <div className="flex justify-between text-[11px] font-bold tracking-widest uppercase">
            <span className="text-muted">Entry Pass</span>
            <span className="text-brand-soft">#{ticketId}</span>
          </div>
          <button
            onClick={() => setBright(!bright)}
            className={`relative mx-auto mt-4 block w-fit rounded-3xl border-4 border-brand-soft/60 p-4 transition ${bright ? "bg-white" : "bg-ink"}`}
          >
            <QRCodeSVG
              value={JSON.stringify({ ticketId, eventId: event.id })}
              size={190}
              bgColor={bright ? "#ffffff" : colors.ink || "#0b0b12"}
              fgColor={bright ? "#0b0b12" : colors.brandSoft || "#c4b5fd"}
              level="M"
            />
            <motion.span
              className="absolute inset-x-4 h-0.5 bg-neon shadow-[0_0_12px_var(--color-neon)]"
              animate={{ top: ["15%", "85%", "15%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-muted">
            <SunMedium size={15} /> Tap to brighten screen • Scan at {event.gate.split("•")[0]}
          </p>
          <p className="mt-4 flex items-center justify-center gap-2 border-t border-line pt-4 text-[11px] font-bold tracking-widest uppercase">
            <span className="h-2 w-2 rounded-full bg-neon" /> Encrypted QR • Single Entry • Validated
          </p>
        </div>
      </motion.div>

      <button
        onClick={() => toast("Wallet passes are coming soon 📲")}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand"
      >
        <Wallet size={20} /> Add to Apple / Google Wallet
      </button>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <a href={googleCalUrl(event)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3.5 font-semibold">
          <CalendarDays size={17} /> Add to Cal
        </a>
        <button onClick={share} className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3.5 font-semibold">
          <Share size={17} className="text-neon" /> Share Stub
        </button>
      </div>
      <Link to="/tickets" className="mt-5 flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-soft">
        View all my active passes <ArrowRight size={14} />
      </Link>
    </section>
  );
}
