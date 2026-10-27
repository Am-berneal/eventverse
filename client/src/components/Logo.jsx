import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Logo({ size = "md" }) {
  const text = size === "lg" ? "text-2xl" : "text-lg";
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-hot">
        <Sparkles size={16} className="text-white" />
      </span>
      <span className={`font-display font-bold tracking-tight ${text}`}>
        Event<span className="text-neon">Verse</span>
      </span>
    </Link>
  );
}
