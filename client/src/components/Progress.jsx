import { motion } from "framer-motion";

// Violet → lime capacity bar used on Event Details, Dashboard and Scanner
export default function Progress({ value, max, className = "", solid = false }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={`h-2.5 overflow-hidden rounded-full bg-white/10 ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`h-full rounded-full ${solid ? "bg-neon" : "bg-gradient-to-r from-brand via-brand-soft to-neon"}`}
      />
    </div>
  );
}
