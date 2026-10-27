import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, MapPin, Menu, Plus, Search, X, LogOut } from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { campus } from "../data/mockData";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/tickets", label: "My Tickets" },
  { to: "/clubs", label: "Campus Clubs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-neon" : "text-white/80 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Logo />

        <button className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs md:flex">
          <MapPin size={12} className="text-neon" />
          {campus}
          <ChevronDown size={12} />
        </button>

        <label className="hidden flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 lg:flex lg:max-w-xs">
          <Search size={14} className="text-muted" />
          <input
            placeholder="Search events, secret raves…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </label>

        <div className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Link
            to="/create"
            className="hidden items-center gap-1 rounded-full border border-neon px-4 py-2 text-xs font-bold tracking-wide text-neon uppercase transition hover:bg-neon hover:text-ink sm:flex"
          >
            <Plus size={14} /> Create Event
          </Link>

          {user ? (
            <>
              <button className="relative text-white/80 hover:text-white" aria-label="Notifications">
                <Bell size={18} />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-hot" />
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="h-9 w-9 overflow-hidden rounded-full border-2 border-brand bg-surface-2"
                aria-label="Profile"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm font-bold">
                    {(user.displayName || user.email)[0].toUpperCase()}
                  </span>
                )}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-neon px-4 py-2 text-sm font-semibold text-ink glow-neon"
            >
              Log In
            </Link>
          )}

          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-ink px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/create" className="text-sm font-bold text-neon" onClick={() => setOpen(false)}>
              + Create Event
            </Link>
            {user && (
              <button
                onClick={() => { logout(); setOpen(false); }}
                className="flex items-center gap-2 text-left text-sm text-muted"
              >
                <LogOut size={14} /> Log out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
