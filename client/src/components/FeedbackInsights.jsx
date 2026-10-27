import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageSquareText, Sparkles } from "lucide-react";
import AIBadge from "./AIBadge";
import { aiFeedback } from "../lib/ai";

// Demo feedback — in production, collect this with a 1-question form after check-out
export const sampleFeedback = [
  "DJ set was insane, best night of the semester 🔥",
  "Entry line took 40 minutes, way too long",
  "Loved the UV lasers and the vibes were perfect",
  "Ran out of water by 11pm, it got really hot near the stage",
  "Sound was amazing but the quad got super crowded",
  "Scanning at the gate was smooth once we got in",
  "Would love a chill-out zone, my ears needed a break",
  "Best rave on campus, can't wait for the next one",
  "Started 30 mins late, otherwise great",
  "Free merch was fire, the crowd energy was unreal",
  "Line at gate B was slow, gate A was quick",
  "Music was good but it ended too early",
];

const toneDot = { positive: "bg-neon", negative: "bg-hot", mixed: "bg-brand-soft" };

export default function FeedbackInsights({ eventTitle = "Solar Rave '25", feedback = sampleFeedback }) {
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const analyze = async () => {
    setBusy(true);
    setRes(await aiFeedback({ eventTitle, feedback }));
    setBusy(false);
  };

  const s = res?.sentiment;

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-widest text-muted uppercase">Post-event pulse</p>
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold"><Sparkles size={20} className="text-neon" /> AI Feedback Insights</h2>
          <p className="text-sm text-muted">{eventTitle} • {feedback.length} responses</p>
        </div>
        {res ? <AIBadge source={res.source} /> : (
          <button onClick={analyze} disabled={busy} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-hot px-4 py-2.5 text-sm font-semibold glow-brand disabled:opacity-70">
            <Sparkles size={15} className={busy ? "animate-spin" : ""} /> {busy ? "Analyzing…" : `Analyze ${feedback.length} responses`}
          </button>
        )}
      </div>

      <AnimatePresence>
        {res && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
            {/* Sentiment bar */}
            <div className="mt-5 flex items-center justify-between text-[11px] font-bold tracking-widest uppercase">
              <span className="text-muted">Sentiment distribution</span>
              <span className="text-neon">{Math.round(s.positive + s.neutral / 2)}% satisfaction</span>
            </div>
            <div className="mt-2 flex h-4 overflow-hidden rounded-full">
              <motion.span initial={{ width: 0 }} animate={{ width: `${s.positive}%` }} transition={{ duration: 0.7 }} className="bg-neon" />
              <motion.span initial={{ width: 0 }} animate={{ width: `${s.neutral}%` }} transition={{ duration: 0.7, delay: 0.1 }} className="bg-white/25" />
              <motion.span initial={{ width: 0 }} animate={{ width: `${s.negative}%` }} transition={{ duration: 0.7, delay: 0.2 }} className="bg-hot" />
            </div>
            <div className="mt-2 flex flex-wrap gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-neon" /> {s.positive}% positive</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white/25" /> {s.neutral}% neutral</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-hot" /> {s.negative}% negative</span>
            </div>
            <p className="mt-4 rounded-xl border-l-4 border-brand bg-brand/10 px-4 py-3 text-sm text-white/90 italic">"{res.summary}"</p>

            <p className="mt-5 text-xs font-bold tracking-widest text-muted uppercase">Top themes</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {res.themes?.map((t) => (
                <span key={t.label} className="flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm">
                  <span className={`h-2 w-2 rounded-full ${toneDot[t.tone] || "bg-white/40"}`} /> {t.label}
                  <b className="text-muted">{t.count}</b>
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs font-bold tracking-widest text-muted uppercase">Do better next time</p>
            <ol className="mt-2 space-y-2">
              {res.actions?.map((a, i) => (
                <li key={a} className="flex gap-3 rounded-xl bg-ink/50 p-3 text-sm">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold">{i + 1}</span> {a}
                </li>
              ))}
            </ol>
            <button onClick={analyze} disabled={busy} className="mt-4 text-sm font-semibold text-brand-soft">{busy ? "Re-analyzing…" : "↻ Re-analyze"}</button>
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => setShowRaw(!showRaw)} className="mt-4 flex w-full items-center justify-between border-t border-line pt-4 text-sm font-semibold text-muted">
        <span className="flex items-center gap-2"><MessageSquareText size={15} /> View raw feedback</span>
        <ChevronDown size={16} className={`transition ${showRaw ? "rotate-180" : ""}`} />
      </button>
      {showRaw && (
        <ul className="mt-3 space-y-2">
          {feedback.map((f) => <li key={f} className="rounded-xl bg-ink/50 px-3 py-2 text-sm text-white/80">"{f}"</li>)}
        </ul>
      )}
    </div>
  );
}
