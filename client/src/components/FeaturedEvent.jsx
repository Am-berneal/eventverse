import { motion } from "framer-motion";
import { Calendar, MapPin, Music, Share2, Wallet, Zap } from "lucide-react";
import Badge from "./Badge";

export default function FeaturedEvent({ event, onRsvp, onShare }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-[420px] overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand/50 via-ink to-hot/30"
    >
      <img src={event.image} alt="" onError={(e) => (e.currentTarget.style.visibility = "hidden")} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand/20 to-transparent" />

      <div className="relative flex h-full min-h-[420px] flex-col p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="hot" dot>Selling Fast • {event.claimed}% Claimed</Badge>
          <Badge tone="neon">Free Student RSVP</Badge>
          <Badge tone="dark" className="ml-auto hidden sm:inline-flex">
            Dress Code: {event.dressCode}
          </Badge>
        </div>

        <div className="mt-auto">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-neon uppercase">
            <Music size={12} /> {event.club} • {event.coHost}
          </p>
          <h2 className="mt-2 max-w-xl font-display text-3xl leading-tight font-bold md:text-4xl">
            {event.title}
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-neon" /> {event.dateLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-neon" /> {event.venue}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-neon">
            <Wallet size={13} /> Instant Apple & Google Wallet Pass
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => onRsvp(event)}
              className="flex items-center gap-2 rounded-full bg-neon px-6 py-3 text-sm font-bold text-ink glow-neon"
            >
              <Zap size={16} /> RSVP & Claim Pass (Instant QR)
            </motion.button>
            <button
              onClick={() => onShare(event)}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-5 py-3 text-sm font-semibold backdrop-blur transition hover:border-white/40"
            >
              <Share2 size={15} /> Save & Share
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
