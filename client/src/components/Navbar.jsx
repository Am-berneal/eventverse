import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, MapPin, Palette, Plus, Search, Zap } from "lucide-react";
import Logo from "./Logo";
import Avatar from "./Avatar";
import AccountSheet from "./AccountSheet";
import ThemeSheet from "./ThemeSheet";
import CampusSheet from "./CampusSheet";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";

// Title shown in the mobile app bar for each route
const titles = [
  [/^\/home/, "Home Feed"],
  [/^\/explore/, "Explore"],
  [/^\/events\/.+\/going/, "Who's Going"],
  [/^\/events\//, "Event"],
  [/^\/tickets\/./, "Your Pass"],
  [/^\/tickets/, "Tickets"],
  [/^\/clubs\/./, "Club"],
  [/^\/clubs/, "Clubs"],
  [/^\/dashboard/, "Dashboard"],
  [/^\/create/, "New Event"],
  [/^\/scanner/, "Scanner"],
  [/^\/profile/, "Profile"],
  [/^\/login/, "Log In"],
  [/^\/notifications/, "Notifications"],
  [/^\/settings/, "Settings"],
  [/^\/badges/, "Badges"],
  [/^\/saved/, "Saved"],
  [/^\/u\//, "Public Profile"],
  [/^\/dashboard\/live/, "Live Ops"],
  [/^\/(privacy|terms|conduct|safety|help)$/, "Info"],
];

export default function Navbar() {
  const [sheet, setSheet] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);
  const { user, profile, displayName, isAdmin } = useAuth();
  const { campus, unreadCount } = useAppStore();
  const [q, setQ] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const title = titles.find(([re]) => re.test(pathname))?.[1];

  const links = [
    { to: "/home", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/tickets", label: "My Tickets" },
    { to: "/clubs", label: "Campus Clubs" },
    ...(isAdmin ? [{ to: "/dashboard", label: "Dashboard" }] : []),
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? "text-neon" : "text-white/80 hover:text-white"}`;

  const avatarBtn = (
    <button onClick={() => setSheet(true)} aria-label="Account menu" className="rounded-full ring-2 ring-brand ring-offset-2 ring-offset-ink">
      <Avatar src={profile?.photoURL || user?.photoURL} name={displayName} size={34} />
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
        {/* ── Mobile app bar ── */}
        <nav className="flex h-16 items-center gap-3 px-4 md:hidden">
          {title ? (
            <Link to="/home" aria-label="Home" className="grid h-10 w-10 place-items-center rounded-full bg-brand glow-brand">
              <Zap size={19} className="fill-white" />
            </Link>
          ) : (
            <Logo />
          )}
          {title && <span className="truncate font-display text-xl font-bold">{title}</span>}

          <div className="ml-auto flex items-center gap-2.5">
            {user ? (
              <>
                <Link to="/notifications" aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`} className="relative grid h-10 w-10 place-items-center rounded-full bg-surface-2">
                  <Bell size={18} />
                  {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-hot px-1 text-[10px] font-bold">{unreadCount}</span>}
                </Link>
                {avatarBtn}
              </>
            ) : (
              <>
                <button aria-label="Change theme" onClick={() => setThemeOpen(true)} className="grid h-10 w-10 place-items-center rounded-full bg-surface-2">
                  <Palette size={18} />
                </button>
                {pathname !== "/login" && (
                  <Link to="/login" className="rounded-full bg-neon px-4 py-2 text-sm font-bold text-ink glow-neon">Log In</Link>
                )}
              </>
            )}
          </div>
        </nav>

        {/* ── Desktop bar ── */}
        <nav className="mx-auto hidden h-16 max-w-7xl items-center gap-4 px-4 md:flex">
          <Logo />
          <button onClick={() => setCampusOpen(true)} aria-label={`Campus: ${campus.name}. Change campus`} className="flex max-w-48 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs transition hover:border-brand">
            <MapPin size={12} className="shrink-0 text-neon" /> <span className="truncate">{campus.label || campus.name}</span> <ChevronDown size={12} className="shrink-0" />
          </button>
          <label className="hidden flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 lg:flex lg:max-w-xs">
            <Search size={14} className="text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search events, secret raves…"
              aria-label="Search events"
              onKeyDown={(e) => { if (e.key === "Enter") { navigate(`/explore${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); setQ(""); } }}
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </label>

          <div className="ml-auto flex items-center gap-6">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link to="/create" className="flex items-center gap-1 rounded-full border border-neon px-4 py-2 text-xs font-bold tracking-wide text-neon uppercase transition hover:bg-neon hover:text-ink">
                <Plus size={14} /> Create Event
              </Link>
            )}
            <button aria-label="Change theme" onClick={() => setThemeOpen(true)} className="text-white/80 hover:text-white">
              <Palette size={18} />
            </button>
            {user ? (
              <>
                <Link to="/notifications" aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`} className="relative text-white/80 hover:text-white">
                  <Bell size={18} />
                  {unreadCount > 0 && <span className="absolute -top-2 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-hot px-1 text-[9px] font-bold text-white">{unreadCount}</span>}
                </Link>
                {avatarBtn}
              </>
            ) : (
              <Link to="/login" className="rounded-full bg-neon px-4 py-2 text-sm font-semibold text-ink glow-neon">Log In</Link>
            )}
          </div>
        </nav>
      </header>

      <AccountSheet open={sheet} onClose={() => setSheet(false)} />
      <ThemeSheet open={themeOpen} onClose={() => setThemeOpen(false)} />
      <CampusSheet open={campusOpen} onClose={() => setCampusOpen(false)} />
    </>
  );
}
