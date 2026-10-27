import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft, AtSign, Bell, BellRing, Bug, CalendarClock, ChevronRight, CircleHelp, Eye, FileText, GraduationCap,
  Link2, LogOut, Mail, Moon, Palette, Shield, ShieldCheck, Sparkles, Ticket, UserPen, Users, Wallet, Wand2, KeyRound,
} from "lucide-react";
import toast from "react-hot-toast";
import Avatar from "../components/Avatar";
import Toggle from "../components/Toggle";
import ThemeSheet from "../components/ThemeSheet";
import { useAuth } from "../context/AuthContext";
import { useAppStore } from "../context/AppStore";
import { useTheme } from "../context/ThemeContext";
import { me } from "../data/appData";

function Section({ id, Icon, title, children }) {
  return (
    <section id={id} className="mt-6 scroll-mt-24">
      <h2 className="mb-2 flex items-center gap-2 px-1 text-xs font-bold tracking-widest text-muted uppercase"><Icon size={14} /> {title}</h2>
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">{children}</div>
    </section>
  );
}

function Row({ Icon, title, sub, right, onClick, to, iconTone = "text-white/80" }) {
  const body = (
    <>
      {Icon && <Icon size={20} className={`shrink-0 ${iconTone}`} />}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        {sub && <span className="block truncate text-sm text-muted">{sub}</span>}
      </span>
      {right}
    </>
  );
  const cls = "flex w-full items-center gap-4 px-4 py-4 text-left";
  if (to) return <Link to={to} className={`${cls} transition hover:bg-white/5`}>{body}{!right && <ChevronRight size={18} className="text-muted" />}</Link>;
  if (onClick) return <button onClick={onClick} className={`${cls} transition hover:bg-white/5`}>{body}{!right && <ChevronRight size={18} className="text-muted" />}</button>;
  return <div className={cls}>{body}</div>;
}

const accounts = [
  { key: "google", name: "Google", sub: (u) => u?.email || "Sign-in & calendar sync", bg: "bg-white", text: "text-[#4285F4]", letter: "G" },
  { key: "spotify", name: "Spotify", sub: () => "Share your campus music vibe", bg: "bg-[#1DB954]", text: "text-black", letter: "♫" },
  { key: "instagram", name: "Instagram", sub: () => "Post Wrapped & event stories", bg: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]", text: "text-white", letter: "◎" },
  { key: "wallet", name: "Apple / Google Wallet", sub: () => "Auto-add RSVP passes", bg: "bg-surface-2", text: "text-white", Icon: Wallet },
];

export default function Settings() {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const { user, profile, displayName, isAdmin, logout, resetPassword } = useAuth();
  const { settings, setSetting, connected, toggleConnected, campus } = useAppStore();
  const { current: theme } = useTheme();
  const [themeOpen, setThemeOpen] = useState(false);

  // Jump to a section when linked as /settings#notifications etc.
  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 150);
  }, [hash]);

  const name = displayName || me.name;
  const email = user?.email || "you@college.edu";
  const t = (key) => ({ on: settings[key], onChange: (v) => { setSetting(key, v); toast(v ? "Turned on ✅" : "Turned off", { id: key }); } });

  const sendReset = async () => {
    try {
      await resetPassword(email);
      toast.success(`Reset link sent to ${email} 📬`);
    } catch (err) {
      toast.error(err.message);
    }
  };
  const onLogout = async () => {
    await logout();
    toast("Logged out 👋");
    navigate("/");
  };
  const deleteAccount = async () => {
    if (!window.confirm("Delete your EventVerse account? Your tickets and RSVPs will be forfeited. This can't be undone.")) return;
    try {
      ["ev-settings", "ev-connected", "ev-follows", "ev-notifications", "ev-muted-types", "ev-event-draft"].forEach((k) => localStorage.removeItem(k));
    } catch { /* ignore */ }
    await logout();
    toast("Account deleted. We'll miss you 💜");
    navigate("/");
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ArrowLeft size={18} /></button>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
      </div>

      {/* Identity */}
      <Link to="/profile" className="mt-5 flex items-center gap-4 rounded-3xl border border-line bg-gradient-to-r from-brand/30 via-surface to-surface p-4">
        <span className="relative">
          <Avatar src={profile?.photoURL || user?.photoURL} name={name} size={64} />
          <span className="absolute right-0 bottom-0 h-4 w-4 rounded-full border-2 border-surface bg-neon" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-2xl font-bold">{name}</span>
          <span className="block truncate text-sm text-muted">{email}</span>
          <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-surface-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-brand-soft uppercase">
            <GraduationCap size={12} /> {campus.short} {isAdmin ? "Organizer" : "Cohort"} {profile?.year || me.year}
          </span>
        </span>
        <ChevronRight size={18} className="text-muted" />
      </Link>

      <Section id="account" Icon={Users} title="Account">
        <Row Icon={UserPen} title="Edit profile" sub="Name, major & year" to="/profile?edit=1" />
        <Row Icon={AtSign} title="Email" sub={email} onClick={() => toast("Email changes need re-verification — contact support from Help center", { icon: "✉️" })} />
        <Row Icon={KeyRound} title="Password" sub="Send yourself a reset link" onClick={sendReset} />
        <Row
          Icon={ShieldCheck}
          iconTone="text-neon"
          title="Student ID verification"
          sub="Verified .edu campus credential"
          right={<span className="rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase">✓ Verified</span>}
        />
      </Section>

      <Section id="notifications" Icon={Bell} title="Notifications">
        <Row Icon={CalendarClock} title="Event reminders" right={<Toggle label="Event reminders" {...t("eventReminders")} />} />
        <Row Icon={Sparkles} title="New drops from followed clubs" right={<Toggle label="New drops from followed clubs" {...t("clubDrops")} />} />
        <Row Icon={Users} title="Friends going" right={<Toggle label="Friends going" {...t("friendsGoing")} />} />
        <Row Icon={Ticket} title="Ticket updates" right={<Toggle label="Ticket updates" {...t("ticketUpdates")} />} />
        <Row Icon={Mail} title="Email digest" sub="Weekly roundup every Monday" right={<Toggle label="Email digest" {...t("emailDigest")} />} />
        <Row
          Icon={Moon}
          title="Quiet hours"
          sub="11 PM – 8 AM (local time)"
          right={
            <span className="flex items-center gap-3">
              <span className={`text-[10px] font-bold uppercase ${settings.quietHours ? "text-neon" : "text-muted"}`}>{settings.quietHours ? "Active" : "Off"}</span>
              <Toggle label="Quiet hours" {...t("quietHours")} />
            </span>
          }
        />
        <Row Icon={BellRing} title="Open notifications" to="/notifications" />
      </Section>

      <Section id="connected" Icon={Link2} title="Connected accounts">
        {accounts.map((a) => {
          const on = connected[a.key];
          return (
            <Row
              key={a.key}
              title={a.name}
              sub={on ? a.sub(user) : "Not connected"}
              right={
                <button
                  onClick={() => { toggleConnected(a.key); toast(on ? `${a.name} disconnected` : `${a.name} connected ✅`); }}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase ${on ? "bg-surface-2 text-white/80" : "bg-brand"}`}
                >
                  {on ? "Disconnect" : "Connect"}
                </button>
              }
              Icon={() => (
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-bold ${a.bg} ${a.text}`}>
                  {a.Icon ? <a.Icon size={18} /> : a.letter}
                </span>
              )}
            />
          );
        })}
      </Section>

      <Section id="appearance" Icon={Palette} title="Appearance">
        <Row
          Icon={Palette}
          title="Theme"
          sub="Pick your campus vibe"
          onClick={() => setThemeOpen(true)}
          right={<span className="flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold">{theme.emoji} {theme.name} <ChevronRight size={14} /></span>}
        />
        <Row Icon={Wand2} title="Reduce motion" sub="Calms animations, glows & pulse effects" right={<Toggle label="Reduce motion" {...t("reduceMotion")} />} />
      </Section>

      <Section id="privacy" Icon={Shield} title="Privacy">
        <Row Icon={Eye} title={`Show me in "Who's going"`} sub="Friends see your RSVP status" right={<Toggle label="Show me in Who's going" {...t("showInGoing")} />} />
        <div className="px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-4 font-semibold"><Shield size={20} className="text-white/80" /> Profile visibility</span>
            <span className="text-xs font-semibold text-neon">{settings.visibility === "public" ? "Anyone with the link" : "Campus protected"}</span>
          </div>
          <div role="radiogroup" aria-label="Profile visibility" className="mt-3 grid grid-cols-2 rounded-full bg-ink/70 p-1">
            {[["public", "Public"], ["campus", "Campus only"]].map(([id, l]) => (
              <button key={id} role="radio" aria-checked={settings.visibility === id} onClick={() => setSetting("visibility", id)} className={`rounded-full py-2.5 text-sm font-semibold ${settings.visibility === id ? "bg-brand" : "text-muted"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section id="support" Icon={CircleHelp} title="Support & legal">
        <Row Icon={CircleHelp} title="Help center" to="/help" />
        <Row Icon={Bug} title="Report a problem" onClick={() => (window.location.href = `mailto:support@eventverse.app?subject=${encodeURIComponent("Bug report")}&body=${encodeURIComponent(`Account: ${email}\nPage: \nWhat happened: `)}`)} />
        <Row Icon={FileText} title="Terms of Service" to="/terms" />
        <Row Icon={ShieldCheck} title="Privacy Policy" to="/privacy" />
      </Section>

      <button onClick={onLogout} className="mt-6 flex w-full items-center justify-center gap-2 rounded-3xl border border-line bg-surface py-4 text-lg font-semibold text-hot transition hover:bg-hot/10">
        <LogOut size={19} /> Log out
      </button>
      <div className="mt-4 text-center">
        <button onClick={deleteAccount} className="text-sm font-bold text-hot/80 hover:text-hot">Delete account</button>
        <p className="mt-1 text-xs text-muted">Irreversible. All tickets and RSVP passes will be forfeited.</p>
        <p className="mt-6 text-[11px] font-bold tracking-widest text-muted uppercase">EventVerse v1.0 ({campus.short} edition) • Zero curfew</p>
      </div>

      <ThemeSheet open={themeOpen} onClose={() => setThemeOpen(false)} />
    </section>
  );
}
