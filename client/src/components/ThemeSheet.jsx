import Sheet from "./Sheet";
import ThemePicker from "./ThemePicker";

// "Pick Your Vibe" sheet: preview themes live, then apply or keep the current one
export default function ThemeSheet({ open, onClose }) {
  const header = (
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="font-display text-2xl font-bold">Pick Your Vibe</span>
        <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[10px] font-bold tracking-widest text-neon uppercase">Curated</span>
      </div>
      <p className="mt-1 text-sm text-muted">Re-skin your whole campus feed, glows and passes. Tap to preview.</p>
    </div>
  );
  return (
    <Sheet open={open} onClose={onClose} title={header} label="Pick your vibe">
      {open && <ThemePicker confirm onDone={onClose} />}
    </Sheet>
  );
}
