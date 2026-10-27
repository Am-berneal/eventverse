const tones = {
  neon: "bg-neon text-ink",
  hot: "bg-hot text-white",
  brand: "bg-brand text-white",
  dark: "bg-black/70 text-white border border-white/10",
  muted: "bg-surface-2 text-muted border border-line",
};

export default function Badge({ tone = "dark", children, dot = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${tones[tone]} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />}
      {children}
    </span>
  );
}
