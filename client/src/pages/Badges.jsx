import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BadgeCheck, Lock, Share, Trophy } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "../components/Sheet";
import Progress from "../components/Progress";
import { allBadges, TOTAL_BADGES } from "../data/socialData";

const rarityTone = {
  Common: "bg-white/10 text-white/80",
  Rare: "bg-brand/25 text-brand-soft",
  Epic: "bg-hot/20 text-hot",
  Special: "bg-neon/15 text-neon",
  Legendary: "bg-[#ffb020]/20 text-[#ffc94d]",
};
const glow = {
  Common: "shadow-[0_0_30px_-12px_rgba(255,255,255,0.4)]",
  Rare: "shadow-[0_0_40px_-10px_var(--color-brand)]",
  Epic: "shadow-[0_0_40px_-10px_var(--color-hot)]",
  Special: "shadow-[0_0_40px_-10px_var(--color-neon)]",
  Legendary: "shadow-[0_0_50px_-8px_#ffb020]",
};

function Ring({ value, max }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 130 130" className="h-32 w-32 shrink-0" role="img" aria-label={`${value} of ${max} badges unlocked`}>
      <circle cx="65" cy="65" r={r} fill="none" strokeWidth="12" stroke="rgb(255 255 255 / 0.08)" />
      <motion.circle
        cx="65" cy="65" r={r} fill="none" strokeWidth="12" strokeLinecap="round" transform="rotate(-90 65 65)"
        style={{ stroke: "var(--color-neon)" }} strokeDasharray={c}
        initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / max) }} transition={{ duration: 1, ease: "easeOut" }}
      />
      <text x="65" y="64" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff" style={{ fontFamily: "var(--font-display)" }}>{value}</text>
      <text x="65" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(255 255 255 / 0.6)">OF {max}</text>
    </svg>
  );
}

export default function Badges() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState("all");
  const openId = params.get("b");
  const open = allBadges.find((b) => b.id === openId);

  const unlocked = allBadges.filter((b) => b.unlocked);
  const locked = allBadges.filter((b) => !b.unlocked);
  const next = [...locked].sort((a, b) => b.progress[0] / b.progress[1] - a.progress[0] / a.progress[1])[0];
  const list = tab === "unlocked" ? unlocked : tab === "locked" ? locked : allBadges;

  const select = (id) => setParams(id ? { b: id } : {}, { replace: !id });

  useEffect(() => {
    if (openId && !open) setParams({}, { replace: true });
  }, [openId, open, setParams]);

  const share = async (b) => {
    const text = `I just unlocked the ${b.name} ${b.emoji} badge on EventVerse!`;
    try {
      if (navigator.share) await navigator.share({ title: "EventVerse badge", text, url: window.location.origin + `/badges?b=${b.id}` });
      else { await navigator.clipboard.writeText(text); toast.success("Copied — paste it anywhere ✨"); }
    } catch { /* closed */ }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <h1 className="font-display text-3xl font-bold">Badges</h1>
      </div>

      {/* Progress */}
      <div className="mt-5 flex flex-col items-center gap-5 rounded-3xl border border-line bg-gradient-to-br from-brand/20 via-surface to-surface p-5 sm:flex-row">
        <Ring value={unlocked.length} max={TOTAL_BADGES} />
        <div className="w-full min-w-0 flex-1">
          <p className="flex items-center gap-2 font-display text-2xl font-bold"><Trophy size={22} className="text-neon" /> {unlocked.length} unlocked</p>
          <p className="text-sm text-muted">{TOTAL_BADGES - allBadges.length} secret badges are hidden until you find them 👀</p>
          {next && (
            <button onClick={() => select(next.id)} className="mt-4 w-full rounded-2xl bg-ink/50 p-3 text-left">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">Next up: {next.emoji} {next.name}</span>
                <span className="text-xs text-muted">{next.progress[0]}/{next.progress[1]}</span>
              </div>
              <Progress value={next.progress[0]} max={next.progress[1]} className="mt-2 h-2" />
              <p className="mt-1.5 text-xs text-muted">{next.hint}</p>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div role="tablist" className="mt-5 grid grid-cols-3 rounded-full border border-line bg-surface p-1">
        {[["all", `All (${allBadges.length})`], ["unlocked", `Unlocked (${unlocked.length})`], ["locked", `Locked (${locked.length})`]].map(([id, l]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className="relative z-10 rounded-full py-2.5 text-sm font-semibold">
            {tab === id && <motion.span layoutId="badge-tab" className="absolute inset-0 -z-10 rounded-full bg-brand" />}
            {l}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((b) => (
            <motion.button
              layout
              key={b.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={() => select(b.id)}
              className={`flex flex-col items-center rounded-3xl border border-line p-4 text-center transition hover:border-brand ${b.unlocked ? "bg-surface" : "bg-surface/50"}`}
            >
              <span className={`relative grid h-20 w-20 place-items-center rounded-full bg-ink text-4xl ${b.unlocked ? glow[b.rarity] : "opacity-40 grayscale"}`}>
                {b.emoji}
                {!b.unlocked && <span className="absolute -right-1 -bottom-1 grid h-7 w-7 place-items-center rounded-full border-2 border-surface bg-surface-2"><Lock size={13} /></span>}
              </span>
              <p className={`mt-3 font-display font-semibold ${b.unlocked ? "" : "text-white/60"}`}>{b.name}</p>
              <span className={`mt-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase ${rarityTone[b.rarity]}`}>{b.rarity}</span>
              {b.unlocked ? (
                <p className="mt-2 text-[11px] text-muted">{b.unlocked}</p>
              ) : (
                <div className="mt-2 w-full">
                  <Progress value={b.progress[0]} max={b.progress[1]} className="h-1.5" />
                  <p className="mt-1 line-clamp-2 text-[11px] text-muted">{b.hint}</p>
                </div>
              )}
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Detail sheet */}
      <Sheet open={Boolean(open)} onClose={() => select(null)} title="" label={open ? `${open.name} badge` : "Badge"}>
        {open && (
          <div className="text-center">
            <motion.span
              initial={{ scale: 0.6, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }}
              className={`mx-auto grid h-32 w-32 place-items-center rounded-full bg-ink text-6xl ${open.unlocked ? glow[open.rarity] : "opacity-50 grayscale"}`}
            >
              {open.emoji}
            </motion.span>
            <div className="mt-5 flex justify-center gap-2">
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold tracking-widest uppercase ${rarityTone[open.rarity]}`}>{open.rarity} rarity</span>
              {open.top && <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[11px] font-bold text-neon uppercase">{open.top}</span>}
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold">{open.name}</h2>
            <p className="mt-1 text-sm text-muted">
              {open.unlocked ? <>Earned on {open.unlocked}{open.by ? ` • Verified by ${open.by}` : ""}</> : <>Locked • {open.progress[0]} of {open.progress[1]} done</>}
            </p>
            <div className="mt-5 rounded-2xl bg-ink/60 p-4">
              <p className="text-white/85">{open.desc}</p>
              {!open.unlocked && (
                <>
                  <Progress value={open.progress[0]} max={open.progress[1]} className="mt-3 h-2" />
                  <p className="mt-2 text-sm text-brand-soft">{open.hint}</p>
                </>
              )}
              <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-neon"><BadgeCheck size={15} /> {open.reward}</p>
            </div>
            {open.unlocked ? (
              <button onClick={() => share(open)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-hot py-4 text-lg font-semibold glow-brand">
                <Share size={18} /> Share Badge ✨
              </button>
            ) : (
              <button onClick={() => { select(null); navigate("/explore"); }} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand">
                Find events to unlock it
              </button>
            )}
            <button onClick={() => select(null)} className="mt-3 w-full py-2 text-sm font-semibold text-muted hover:text-white">Dismiss</button>
          </div>
        )}
      </Sheet>
    </section>
  );
}
