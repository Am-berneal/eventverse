import { NavLink } from "react-router-dom";
import { CircleHelp, FileText, Gavel, ShieldAlert, ShieldCheck } from "lucide-react";

const tabs = [
  { to: "/safety", label: "Safety Guidelines", Icon: ShieldAlert },
  { to: "/privacy", label: "Privacy Policy", Icon: ShieldCheck },
  { to: "/terms", label: "Terms of Service", Icon: FileText },
  { to: "/conduct", label: "Code of Conduct", Icon: Gavel },
  { to: "/help", label: "Help & FAQ", Icon: CircleHelp },
];

// Shared tab strip across all the trust & legal pages
export default function LegalTabs() {
  return (
    <nav aria-label="Trust & legal pages" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {tabs.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? "bg-brand glow-brand" : "border border-line bg-surface hover:border-white/30"}`}
        >
          <Icon size={15} /> {label}
        </NavLink>
      ))}
    </nav>
  );
}
