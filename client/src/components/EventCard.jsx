import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Clock } from "lucide-react";
import Badge from "./Badge";

export default function EventCard({ event, onGetTicket }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      {/* Poster */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand/40 via-surface-2 to-hot/30">
        <img
          src={event.image}
          alt=""
          loading="lazy"
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/30" />

        <div className="absolute top-3 left-3 rounded-lg bg-black/60 px-2 py-1 text-center leading-none backdrop-blur">
          <div className="text-[9px] font-bold tracking-wider text-white/70">{event.day}</div>
          <div className="font-display text-lg font-bold">{event.date}</div>
        </div>
        <Badge tone={event.badge.tone} dot className="absolute top-3 right-3">
          {event.badge.text}
        </Badge>
        <Badge tone={event.tag.tone} className="absolute bottom-3 left-3">
          {event.tag.text}
        </Badge>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-1.5 text-xs text-muted">
          {event.club}
          <BadgeCheck size={13} className="text-neon" />
        </p>
        <h3 className="mt-2 font-display text-lg leading-snug font-semibold">{event.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <Clock size={12} /> {event.when} • {event.venue}
        </p>

        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            <p className="text-[10px] tracking-widest text-muted uppercase">{event.priceLabel}</p>
            <p className="text-sm font-bold text-neon">{event.price}</p>
          </div>
          <button
            onClick={() => onGetTicket(event)}
            className="flex items-center gap-1 rounded-full border border-line bg-surface-2 px-4 py-2 text-xs font-semibold transition hover:border-neon hover:text-neon"
          >
            Get QR Ticket <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
