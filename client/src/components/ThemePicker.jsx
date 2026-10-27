import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { themes } from "../lib/themes";
import { useTheme } from "../context/ThemeContext";

const nameFont = { matcha: "Fraunces, Georgia, serif", brutalist: "'Space Mono', monospace" };
const tagTone = {
  neon: "bg-neon/15 text-neon",
  hot: "bg-hot/15 text-hot",
  brand: "bg-brand/25 text-brand-soft",
  muted: "bg-white/10 text-white/80",
  raw: "bg-[#e00000] text-white rounded-none",
};

/**
 * Theme list.
 * - instant (default): tapping a theme applies it right away.
 * - confirm: tapping previews it live; "Apply Vibe" keeps it, "Keep Current" reverts.
 */
export default function ThemePicker({ confirm = false, onDone }) {
  const { theme, setTheme } = useTheme();
  const [selected, setSelected] = useState(theme);
  const applied = useRef(false);

  // Live preview: swap the CSS variables without saving
  useEffect(() => {
    if (confirm) document.documentElement.dataset.theme = selected;
  }, [confirm, selected]);

  // Leaving without applying puts the saved theme back
  useEffect(() => () => {
    if (confirm && !applied.current) document.documentElement.dataset.theme = theme;
  }, [confirm, theme]);

  const pick = (t) => {
    if (confirm) return setSelected(t.id);
    if (t.id === theme) return;
    setTheme(t.id);
    toast(`${t.emoji} ${t.name} unlocked`, { id: "theme" });
  };

  const apply = () => {
    applied.current = true;
    const t = themes.find((x) => x.id === selected);
    setTheme(selected);
    if (selected !== theme) toast(`${t.emoji} ${t.name} applied`, { id: "theme" });
    onDone?.();
  };
  const keep = () => {
    document.documentElement.dataset.theme = theme;
    setSelected(theme);
    onDone?.();
  };

  const current = confirm ? selected : theme;

  return (
    <div>
      <div role="radiogroup" aria-label="Theme" className="grid gap-2.5">
        {themes.map((t) => {
          const active = t.id === current;
          const raw = t.id === "brutalist";
          return (
            <motion.button
              key={t.id}
              role="radio"
              aria-checked={active}
              whileTap={{ scale: 0.98 }}
              onClick={() => pick(t)}
              className={`flex items-center gap-3 border p-3 text-left transition ${raw ? "rounded-none" : "rounded-2xl"} ${
                active ? "border-neon bg-neon/10 shadow-[0_0_24px_-10px_var(--color-neon)]" : "border-line bg-surface-2 hover:border-white/30"
              }`}
            >
              {/* Mini preview of the theme */}
              <span
                className={`relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden ${raw ? "rounded-none" : "rounded-xl"}`}
                style={{ background: t.swatch[0] }}
              >
                {raw ? (
                  <span className="absolute inset-0 grid grid-cols-2">
                    <span style={{ background: t.swatch[1] }} /><span style={{ background: "#333" }} />
                    <span style={{ background: t.swatch[2] }} /><span style={{ background: t.swatch[0] }} />
                  </span>
                ) : (
                  <>
                    <span className="absolute -top-2 -left-2 h-9 w-9 rounded-full blur-md" style={{ background: t.swatch[1] }} />
                    <span className="absolute -right-2 -bottom-2 h-8 w-8 rounded-full blur-md" style={{ background: t.swatch[2] }} />
                  </>
                )}
                <span className="relative text-xl">{t.emoji}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-semibold" style={{ fontFamily: nameFont[t.id], fontStyle: t.id === "matcha" ? "italic" : undefined, textTransform: raw ? "uppercase" : undefined }}>
                    {t.name}
                  </span>
                  <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase ${tagTone[t.tagStyle]}`}>
                    {t.id === theme ? "Active theme" : t.tag}
                  </span>
                </span>
                <span className="block truncate text-xs text-muted" style={raw ? { fontFamily: nameFont.brutalist } : undefined}>{t.vibe}</span>
              </span>
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center border-2 ${raw ? "rounded-none" : "rounded-full"} ${active ? "border-neon bg-neon text-ink" : "border-line"}`}
                aria-hidden="true"
              >
                {active && <Check size={15} />}
              </span>
            </motion.button>
          );
        })}
      </div>

      {confirm && (
        <div className="mt-5 space-y-2">
          <button onClick={apply} className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand">
            Apply Vibe <Sparkles size={18} />
          </button>
          <button onClick={keep} className="w-full py-2 text-sm font-semibold text-muted hover:text-white">Keep Current</button>
        </div>
      )}
    </div>
  );
}
