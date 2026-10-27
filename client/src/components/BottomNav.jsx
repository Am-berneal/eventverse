import { NavLink } from "react-router-dom";
import { Bookmark, Compass, Flame, Ticket, CircleUser } from "lucide-react";

const items = [
  { to: "/home", label: "Home", Icon: Flame },
  { to: "/explore", label: "Explore", Icon: Compass },
  { to: "/saved", label: "Saved", Icon: Bookmark },
  { to: "/tickets", label: "Tickets", Icon: Ticket },
  { to: "/profile", label: "Profile", Icon: CircleUser },
];

// Floating tab bar shown on phones only (like the Stitch mobile screens)
export default function BottomNav() {
  return (
    <nav className="fixed inset-x-3 bottom-safe z-50 rounded-3xl border border-line bg-surface/90 backdrop-blur-xl md:hidden">
      <ul className="grid grid-cols-5">
        {items.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-3 text-[10px] font-bold tracking-wider uppercase ${
                  isActive ? "text-neon" : "text-white/70"
                }`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
