import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  BadgeCheck, Bell, ChevronRight, Cpu, Flame, GraduationCap, Landmark, Lock, LogOut,
  Moon, Palette, Pencil, Plus, Settings, Share, ShieldCheck, Shapes, Star, Ticket, Trophy, UserPen, Zap, Tag,
} from "lucide-react";
import toast from "react-hot-toast";
import Avatar from "../components/Avatar";
import Sheet from "../components/Sheet";
import ThemeSheet from "../components/ThemeSheet";
import { useTheme } from "../context/ThemeContext";
import Progress from "../components/Progress";
import { me } from "../data/appData";
import { handleFor } from "./PublicProfile";
import { useAuth } from "../context/AuthContext";

const toneText = { neon: "text-neon", brand: "text-brand-soft", hot: "text-hot" };
const toneBg = { neon: "bg-neon/10", brand: "bg-brand/20", hot: "bg-hot/15" };
const chipTone = {
  brand: "bg-brand/25 border-brand/40",
  neon: "bg-neon/15 border-neon/40 text-neon",
  hot: "bg-hot/15 border-hot/40 text-hot",
  muted: "bg-surface-2 border-line text-muted",
};
const badgeIcons = { ticket: Ticket, landmark: Landmark, cpu: Cpu, moon: Moon };

export default function Profile() {
  const { user, profile, displayName, isAdmin, logout, updateUserProfile } = useAuth();
  const { current: theme } = useTheme();
  const navigate = useNavigate();
  const [interests, setInterests] = useState(me.interests);
  const [sheet, setSheet] = useState(null); // "edit" | "theme" | null
  const [draft, setDraft] = useState({ name: "", major: "", year: "" });
  const [params, setParams] = useSearchParams();

  const name = displayName || me.name;
  const avatar = profile?.photoURL || user?.photoURL;
  const major = profile?.major || me.major;
  const year = profile?.year || me.year;

  const openEdit = () => {
    setDraft({ name, major, year });
    setSheet("edit");
  };
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile({ name: draft.name.trim(), major: draft.major.trim(), year: draft.year.trim() });
      toast.success("Profile updated ✨");
      setSheet(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  // /profile?edit=1 (from Settings) opens the edit sheet directly
  useEffect(() => {
    if (params.get("edit")) {
      openEdit();
      setParams({}, { replace: true });
    }
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const addTag = () => {
    const t = prompt("Add an interest (e.g. 🎮 Esports)");
    if (t) setInterests([...interests, { text: t }]);
  };

  const settings = [
    { Icon: UserPen, title: "Edit Profile", sub: "Name, major & year", tone: "brand", onClick: openEdit },
    { Icon: Bell, title: "Notifications", sub: "Drops, line skips & host alerts", tone: "neon", pill: "Push & SMS", onClick: () => navigate("/settings#notifications") },
    { Icon: Palette, title: "Theme & Display", sub: "Pick your Gen Z vibe", tone: "hot", note: `${theme.emoji} ${theme.name}`, onClick: () => setSheet("theme") },
    { Icon: ShieldCheck, title: "Connected Accounts", sub: "Google, Spotify, Instagram, Wallet", tone: "neon", note: "Active ✓", onClick: () => navigate("/settings#connected") },
    { Icon: SettingsIcon, title: "All Settings", sub: "Privacy, quiet hours, help & more", tone: "brand", onClick: () => navigate("/settings") },
  ];

  const onLogout = async () => {
    await logout();
    toast("Logged out 👋");
    navigate("/");
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Profile</h1>
        <div className="flex gap-2">
          <button aria-label="Theme" onClick={() => setSheet("theme")} className="grid h-11 w-11 place-items-center rounded-full bg-surface-2"><Palette size={19} /></button>
          <Link to="/settings" aria-label="Settings" className="grid h-11 w-11 place-items-center rounded-full bg-surface-2"><SettingsIcon size={19} /></Link>
        </div>
      </div>

      {/* Identity card */}
      <div className="rounded-3xl border border-line bg-gradient-to-br from-brand/20 via-surface to-surface p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full bg-neon/10 px-3 py-1 text-[10px] font-bold tracking-wider text-neon uppercase">
            <BadgeCheck size={12} /> .edu verified
          </span>
          <span className="flex gap-2">
            <Link to={`/u/${handleFor(name)}`} className="rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold">View public profile</Link>
            <button
              aria-label="Share profile"
              onClick={async () => {
                const url = `${window.location.origin}/u/${handleFor(name)}`;
                try {
                  if (navigator.share) await navigator.share({ title: `${name} on EventVerse`, url });
                  else { await navigator.clipboard.writeText(url); toast.success("Profile link copied 🔗"); }
                } catch { /* closed */ }
              }}
              className="grid h-9 w-9 place-items-center rounded-full bg-surface-2"
            >
              <Share size={15} />
            </button>
          </span>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <div className="relative">
            <span className="block rounded-full bg-gradient-to-br from-brand via-hot to-neon p-[3px]">
              <Avatar src={avatar} name={name} size={96} className="border-4 border-surface" />
            </span>
            <span className="absolute right-0 bottom-0 grid h-8 w-8 place-items-center rounded-full border-2 border-surface bg-neon text-ink"><Zap size={15} /></span>
          </div>
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              {name} <span className="rounded-md bg-neon px-1.5 py-0.5 text-[10px] font-bold text-ink">{isAdmin ? "ADMIN" : me.plan}</span>
            </h2>
            <p className="text-sm text-white/80">{major} • {year}</p>
            <p className="truncate text-xs text-muted">{user?.email}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><GraduationCap size={14} /> {me.college} • {me.studentId}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {me.tags.map((t) => (
            <span key={t.text} className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${chipTone[t.tone]}`}>
              <Star size={11} /> {t.text}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-line bg-surface p-4 text-center">
          <p className="font-display text-3xl font-bold text-brand-soft">{me.stats.events}</p>
          <p className="text-[10px] tracking-widest text-muted uppercase">Events</p>
          <p className="mt-2 rounded-full bg-brand/20 py-0.5 text-[11px] text-brand-soft">+{me.stats.eventsThisMonth} this month</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-4 text-center">
          <p className="font-display text-3xl font-bold text-neon">{me.stats.clubs}</p>
          <p className="text-[10px] tracking-widest text-muted uppercase">Clubs</p>
          <p className="mt-2 text-[11px] text-muted">SoundLab • ACM</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-4 text-center">
          <p className="flex items-center justify-center gap-1 font-display text-3xl font-bold text-hot">{me.stats.streakWeeks}w <Flame size={18} /></p>
          <p className="text-[10px] tracking-widest text-muted uppercase">Streak</p>
          <p className="mt-2 rounded-full bg-hot/15 py-0.5 text-[11px] text-hot">Weekend Warrior</p>
        </div>
      </div>

      {/* Campus Wrapped */}
      <Link to="/wrapped" className="mt-4 flex items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-brand via-hot to-brand p-4 transition hover:brightness-110">
        <span className="text-4xl">🎁</span>
        <span className="flex-1">
          <span className="block font-display text-xl font-bold">Your Campus Wrapped</span>
          <span className="block text-sm text-white/85">Your semester recap + AI vibe type is ready</span>
        </span>
        <ChevronRight size={20} />
      </Link>

      {/* Interests */}
      <div className="mt-8 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><Shapes size={19} /> My Interests</h3>
        <button onClick={addTag} className="flex items-center gap-1 text-sm font-semibold text-neon"><Pencil size={14} /> Edit</button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {interests.map((i) => (
          <span key={i.text} className={`rounded-full border px-3.5 py-2 text-sm ${i.tone ? chipTone[i.tone] : "border-line bg-surface"}`}>{i.text}</span>
        ))}
        <button onClick={addTag} className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-muted hover:text-white"><Plus size={14} /> Add Tag</button>
      </div>

      {/* Badges */}
      <div className="mt-8 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Trophy size={19} className="text-neon" /> Badges
          <span className="rounded-md bg-surface-2 px-2 py-0.5 text-[10px] text-muted">8 Unlocked</span>
        </h3>
        <Link to="/badges" className="text-sm font-semibold text-brand-soft">View All</Link>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {me.badges.map((b, i) => {
          const Icon = badgeIcons[b.icon];
          return (
            <motion.button
              key={b.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => navigate(`/badges?b=${b.title.toLowerCase().replace(/\s+/g, "-")}`)}
              className="rounded-2xl border border-line bg-surface p-4 text-left transition hover:border-brand"
            >
              <div className="flex items-start justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${toneBg[b.tone]} ${toneText[b.tone]}`}><Icon size={22} /></span>
                <span className={`rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-bold uppercase ${toneText[b.tone]}`}>{b.rarity}</span>
              </div>
              <p className="mt-3 font-semibold">{b.title}</p>
              <p className="text-sm text-muted">{b.sub}</p>
              <p className="mt-2 flex items-center gap-1 text-[11px] text-muted"><Lock size={11} /> {b.date}</p>
            </motion.button>
          );
        })}
      </div>
      <Link to="/badges?b=connector" className="mt-3 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-brand">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface-2"><Lock size={18} className="text-muted" /></span>
        <div className="flex-1">
          <div className="flex justify-between">
            <p className="font-semibold">{me.quest.title}</p>
            <span className="text-xs text-muted">{me.quest.done}/{me.quest.total} Completed</span>
          </div>
          <p className="text-sm text-muted">{me.quest.sub}</p>
          <Progress value={me.quest.done} max={me.quest.total} className="mt-2 h-1.5" />
        </div>
      </Link>

      {/* Settings */}
      <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-semibold"><Tag size={18} /> Account & Settings</h3>
      <div className="mt-3 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
        {settings.map(({ Icon, title, sub, tone, pill, note, onClick }) => (
          <button key={title} onClick={onClick || (() => toast(`${title} — coming soon`))} className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-white/5">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${toneBg[tone]} ${toneText[tone]}`}><Icon size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold">{title}</span>
              <span className="block truncate text-sm text-muted">{sub}</span>
            </span>
            {pill && <span className="rounded-full bg-neon px-2.5 py-1 text-[11px] font-bold text-ink">{pill}</span>}
            {note && <span className="text-xs font-semibold text-muted">{note}</span>}
            <ChevronRight size={18} className="text-muted" />
          </button>
        ))}
        <button onClick={onLogout} className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-hot/5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-hot/15 text-hot"><LogOut size={20} /></span>
          <span className="flex-1">
            <span className="block text-lg font-semibold text-hot">Log Out</span>
            <span className="block text-sm text-muted">Switch student account</span>
          </span>
          <ChevronRight size={18} className="text-muted" />
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-neon" /> Connected to Campus Node #04
        <br />EventVerse v1.0.0
      </p>

      <ThemeSheet open={sheet === "theme"} onClose={() => setSheet(null)} />

      <Sheet open={sheet === "edit"} onClose={() => setSheet(null)} title="Edit profile">
        <form onSubmit={saveEdit} className="space-y-4">
          {[
            ["name", "Display name", "Amberneal Singh"],
            ["major", "Major", "Computer Science"],
            ["year", "Year", "Class of 2028"],
          ].map(([k, label, ph]) => (
            <label key={k} className="block">
              <span className="mb-2 block text-xs font-semibold tracking-wider uppercase">{label}</span>
              <input
                required={k === "name"}
                value={draft[k]}
                onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
                placeholder={ph}
                className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 outline-none focus:border-brand"
              />
            </label>
          ))}
          <button className="w-full rounded-full bg-brand py-3.5 font-semibold glow-brand">Save changes</button>
        </form>
      </Sheet>
    </section>
  );
}
