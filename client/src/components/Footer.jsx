import { Link } from "react-router-dom";
import Logo from "./Logo";

const cols = [
  {
    title: "Campus & Clubs",
    links: [["Club Partnerships", "/clubs"], ["Student Org Portal", "/dashboard"], ["Host an Event", "/create"], ["Help Center", "/help"]],
  },
  {
    title: "Quick Links",
    links: [["Discover Tonight", "/explore"], ["My Passes", "/tickets"], ["Campus Wrapped", "/wrapped"], ["Safety Guidelines", "/safety"]],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo size="lg" />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            No boring nights. Verified collegiate nightlife, spontaneous campus pop-ups, and
            student communities tuned for real-time connection.
          </p>
          <p className="mt-4 text-xs font-bold tracking-widest text-neon uppercase">
            Built by students. Zero curfew.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-display text-sm font-semibold tracking-wider uppercase">{c.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([l, to]) => (
                <li key={l}>
                  <Link to={to} className="text-sm text-muted transition hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-muted">
          <span>© {new Date().getFullYear()} EventVerse. Made with 💜 by students.</span>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/conduct" className="hover:text-white">Conduct</Link>
          </div>
          <span className="flex items-center gap-1.5 font-semibold tracking-wider uppercase">
            <span className="h-2 w-2 rounded-full bg-neon" /> Live on 48 campuses
          </span>
        </div>
      </div>
    </footer>
  );
}
