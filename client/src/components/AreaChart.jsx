import { motion } from "framer-motion";

// Lightweight SVG area chart (no chart library needed)
export default function AreaChart({ data, labels = [], height = 180 }) {
  const W = 600;
  const H = height;
  const pad = 12;
  const max = Math.max(...data) * 1.1;
  const pts = data.map((v, i) => [
    pad + (i / (data.length - 1)) * (W - pad * 2),
    H - pad - (v / max) * (H - pad * 2),
  ]);

  // Smooth curve through the points
  const line = pts.reduce((d, [x, y], i, a) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = a[i - 1];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
  const area = `${line} L${pts.at(-1)[0]},${H} L${pts[0][0]},${H} Z`;
  const peakIdx = data.indexOf(Math.max(...data));
  const [peakX, peakY] = pts[peakIdx];

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="RSVPs over the last 30 days">
        <defs>
          <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--color-brand)", stopOpacity: 0.45 }} />
            <stop offset="100%" style={{ stopColor: "var(--color-brand)", stopOpacity: 0 }} />
          </linearGradient>
          <linearGradient id="lineStroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" style={{ stopColor: "var(--color-brand)" }} />
            <stop offset="60%" style={{ stopColor: "var(--color-brand-soft)" }} />
            <stop offset="100%" style={{ stopColor: "var(--color-neon)" }} />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#areaFill)" />
        <motion.path
          d={line}
          fill="none"
          stroke="url(#lineStroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <circle cx={peakX} cy={peakY} r="7" style={{ fill: "var(--color-neon)", stroke: "var(--color-ink)" }} strokeWidth="3" />
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-muted">
        {labels.map((l, i) => <span key={l} className={i === labels.length - 1 ? "font-semibold text-neon" : ""}>{l}</span>)}
      </div>
    </div>
  );
}
