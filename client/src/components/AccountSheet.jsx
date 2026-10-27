import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Settings, Trophy, Gift, ChevronRight, CircleUser, LayoutDashboard, LogIn, LogOut, Plus, ScanLine, Ticket, Users, Compass } from "lucide-react";
import toast from "react-hot-toast";
import Sheet from "./Sheet";
import Avatar from "./Avatar";
import ThemePicker from "./ThemePicker";
import { useAuth } from "../context/AuthContext";

export default function AccountSheet({ open, onClose }) {
  const { user, profile, displayName, isAdmin, logout, demoMode } = useAuth();
  const navigate = useNavigate();

  const go = (to) => { onClose(); navigate(to); };
  const onLogout = async () => {
    await logout();
    onClose();
    toast("Logged out 👋");
    navigate("/");
  };

  const links = [
    { to: "/profile", label: "My Profile", Icon: CircleUser },
    { to: "/tickets", label: "My Tickets", Icon: Ticket },
    { to: "/saved", label: "Saved Events", Icon: Bookmark },
    { to: "/badges", label: "Badges", Icon: Trophy },
    { to: "/wrapped", label: "Campus Wrapped 🎁", Icon: Gift },
    { to: "/settings", label: "Settings", Icon: Settings },
    { to: "/explore", label: "Explore", Icon: Compass },
    { to: "/clubs", label: "Campus Clubs", Icon: Users },
    ...(isAdmin
      ? [
          { to: "/dashboard", label: "Club Dashboard", Icon: LayoutDashboard },
          { to: "/create", label: "Create Event", Icon: Plus },
          { to: "/scanner", label: "Door Scanner", Icon: ScanLine },
        ]
      : []),
  ];

  return (
    <Sheet open={open} onClose={onClose} title={user ? "Your account" : "Welcome"}>
      {user ? (
        <>
          <div className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
            <Avatar src={profile?.photoURL || user.photoURL} name={displayName} size={52} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{displayName}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${isAdmin ? "bg-neon text-ink" : "bg-brand/30 text-brand-soft"}`}>
              {isAdmin ? "Club Admin" : "Student"}
            </span>
          </div>
          {demoMode && <p className="mt-2 text-center text-[11px] text-muted">🧪 Demo account — saved in this browser only</p>}
          <nav className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {links.map(({ to, label, Icon }) => (
              <button key={to} onClick={() => go(to)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-white/5">
                <Icon size={18} className="text-brand-soft" />
                <span className="flex-1 font-medium">{label}</span>
                <ChevronRight size={16} className="text-muted" />
              </button>
            ))}
          </nav>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Link to="/login" onClick={onClose} className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3.5 font-semibold">
            <LogIn size={17} /> Log in
          </Link>
          <Link to="/login" state={{ signup: true }} onClick={onClose} className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-semibold glow-brand">
            Sign up free
          </Link>
        </div>
      )}

      <h3 className="mt-6 mb-3 text-xs font-bold tracking-widest text-muted uppercase">Pick your vibe</h3>
      <ThemePicker />

      {user && (
        <button onClick={onLogout} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-hot/40 py-3.5 font-semibold text-hot transition hover:bg-hot/10">
          <LogOut size={17} /> Log out
        </button>
      )}
    </Sheet>
  );
}
