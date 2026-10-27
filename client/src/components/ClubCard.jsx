import { useState } from "react";
import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import Badge from "./Badge";

export default function ClubCard({ club }) {
  const [joined, setJoined] = useState(false);

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-brand/60">
      <div className="flex items-start justify-between">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand to-hot">
        <img src={club.logo} alt="" onError={(e) => (e.currentTarget.style.visibility = "hidden")} className="h-12 w-12 rounded-xl border border-line object-cover" />
        </div>
        <Badge tone={club.tone}>{club.badge}</Badge>
      </div>
      <Link to="/clubs/sound-lab" className="mt-4 font-display text-lg font-semibold hover:text-neon">
        {club.name}
      </Link>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{club.bio}</p>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <Users size={12} /> {club.members} members •{" "}
        <span className="text-neon">{club.upcoming} events soon</span>
      </p>
      <button
        onClick={() => setJoined(!joined)}
        className={`mt-5 rounded-full py-2.5 text-sm font-semibold transition ${
          joined ? "bg-brand text-white" : "border border-line bg-surface-2 hover:border-white/30"
        }`}
      >
        {joined ? "Joined ✓" : "Join Club"}
      </button>
    </article>
  );
}
