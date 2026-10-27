import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Sun, Wallet } from "lucide-react";
import toast from "react-hot-toast";

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function PassCard({ event, userName }) {
  const t = useCountdown(event.startsAt);
  const [bright, setBright] = useState(false);

  const units = [
    ["Days", t.days, "text-neon"],
    ["Hours", t.hours, ""],
    ["Mins", t.mins, ""],
    ["Secs", t.secs, "text-brand-soft"],
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="flex flex-col rounded-3xl glass p-5"
    >
      <div className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase">
        <span className="flex items-center gap-1.5 text-neon">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" /> Active Access Pass
        </span>
        <span className="text-muted">Pass #{event.passId}</span>
      </div>

      <p className="mt-5 text-[10px] tracking-widest text-muted uppercase">Up next tonight</p>
      <h3 className="font-display text-xl font-bold">{event.shortTitle}</h3>
      <p className="text-xs text-muted">{event.gate}</p>

      {/* Countdown */}
      <div className="mt-4 grid grid-cols-4 rounded-xl border border-line bg-ink/60 py-3 text-center">
        {units.map(([label, v, color]) => (
          <div key={label}>
            <div className={`font-display text-2xl font-bold tabular-nums ${color}`}>{pad(v)}</div>
            <div className="text-[9px] tracking-widest text-muted uppercase">{label}</div>
          </div>
        ))}
      </div>

      {/* QR */}
      <button
        onClick={() => setBright(!bright)}
        className={`mt-4 flex flex-col items-center rounded-2xl border border-line p-5 transition ${
          bright ? "bg-white" : "bg-surface-2"
        }`}
      >
        <div className="rounded-2xl bg-white p-3">
          <QRCodeSVG
            value={JSON.stringify({ pass: event.passId, event: event.id, holder: userName })}
            size={132}
            fgColor="#0b0b12"
            level="M"
          />
        </div>
        <span
          className={`mt-3 flex items-center gap-1.5 text-[11px] ${bright ? "text-ink" : "text-muted"}`}
        >
          <Sun size={12} /> Tap to brighten screen for door scanner
        </span>
      </button>

      <button
        onClick={() => toast("Wallet passes are coming soon 📲")}
        className="mt-4 flex items-center justify-center gap-2 rounded-full border border-line bg-surface-2 py-3 text-sm font-semibold transition hover:border-white/30"
      >
        <Wallet size={15} /> Add to Apple / Google Wallet
      </button>
    </motion.aside>
  );
}
