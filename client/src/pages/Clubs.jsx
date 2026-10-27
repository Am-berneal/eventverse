import { useState } from "react";
import { Search, BadgeCheck } from "lucide-react";
import ClubCard from "../components/ClubCard";
import { clubs } from "../data/mockData";

export default function Clubs() {
  const [q, setQ] = useState("");
  const list = clubs.filter((c) => `${c.name} ${c.bio}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
        <BadgeCheck size={13} /> Verified organizations
      </p>
      <h1 className="mt-1 font-display text-4xl font-bold">Campus Clubs</h1>
      <label className="mt-5 flex max-w-md items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 focus-within:border-brand">
        <Search size={17} className="text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clubs…" className="w-full bg-transparent outline-none placeholder:text-muted" />
      </label>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c) => <ClubCard key={c.id} club={c} />)}
      </div>
    </section>
  );
}
