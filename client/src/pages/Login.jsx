import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Redirect from "../components/Redirect";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Clock, ExternalLink, Info, ArrowLeft, BadgeCheck, Eye, EyeOff, FlaskConical, GraduationCap, Landmark, LifeBuoy,
  Lock, Mail, MailCheck, QrCode, ShieldCheck, ShieldUser, User, Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { authError } from "../lib/authErrors";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const inputWrap =
  "flex items-center gap-3 rounded-xl border border-line bg-ink/70 px-4 py-3.5 transition focus-within:border-brand";

const copy = {
  login: { title: "Welcome back.", sub: "Log in to unlock instant QR passes, claim student drops, and link with tonight's campus moves.", cta: "Authenticate Pass" },
  signup: { title: "Claim your pass.", sub: "Create your free account to RSVP in one tap and get your QR ticket instantly.", cta: "Claim Free Pass" },
  reset: { title: "Reset password.", sub: "Enter your campus email and we'll send you a reset link.", cta: "Send Reset Link" },
};

// Password strength: 0–4
const strength = (pw) =>
  [pw.length >= 6, pw.length >= 10, /[A-Z]/.test(pw) && /[a-z]/.test(pw), /\d|[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;
const strengthLabel = ["Too short", "Weak", "Okay", "Strong", "Unbreakable 💪"];

export default function Login() {
  const { user, loading, login, signup, loginWithGoogle, resetPassword, demoMode } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [role, setRole] = useState(location.state?.role || "student");
  const [mode, setMode] = useState(location.state?.signup ? "signup" : "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const submitted = useRef(false); // true once this page logged someone in
  const [cooldown, setCooldown] = useState(0); // seconds until "Resend" works again

  useEffect(() => {
    if (!cooldown) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => { setError(""); setResetSent(false); }, [mode]);

  // Already logged in → skip the login page
  if (!loading && user && !submitted.current) return <Redirect to={from || "/home"} replace />;

  const update = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError(""); };

  // Send admins to their dashboard unless they came from a specific page
  const goNext = (profile) => {
    const isAdmin = profile?.role === "clubAdmin";
    if (role === "clubAdmin" && !isAdmin) toast("This account is a student account 🎓", { icon: "ℹ️" });
    navigate(from || (isAdmin ? "/dashboard" : "/home"), { replace: true });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode !== "reset") submitted.current = true;
      if (mode === "reset") {
        await resetPassword(form.email);
        setResetSent(true);
        setCooldown(60);
        return;
      }
      const profile = mode === "login"
        ? await login(form.email, form.password, role)
        : await signup(form.name.trim(), form.email, form.password, role);
      toast.success(mode === "login" ? `Welcome back, ${profile.name.split(" ")[0]}! ⚡` : "Pass claimed! Welcome 🎉");
      goNext(profile);
    } catch (err) {
      submitted.current = false;
      setError(authError(err));
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    setBusy(true);
    setError("");
    try {
      submitted.current = true;
      const profile = await loginWithGoogle(role);
      toast.success("Signed in with Google ⚡");
      goNext(profile);
    } catch (err) {
      submitted.current = false;
      setError(authError(err));
    } finally {
      setBusy(false);
    }
  };

  const pwScore = strength(form.password);

  const resend = async () => {
    try {
      await resetPassword(form.email);
      setCooldown(60);
      toast.success("Sent another link 📬");
    } catch (err) {
      toast.error(authError(err));
    }
  };
  // Best-guess webmail link for the user's email domain
  const domain = form.email.split("@")[1] || "";
  const webmail = /gmail|googlemail/.test(domain) ? "https://mail.google.com"
    : /outlook|hotmail|live|msn/.test(domain) ? "https://outlook.live.com"
    : /yahoo/.test(domain) ? "https://mail.yahoo.com"
    : /\.edu|\.ac\./.test(domain) ? "https://outlook.office.com" : `mailto:${form.email}`;

  return (
    <section className="hero-bg relative overflow-hidden px-4 py-8 md:py-20">
      {/* Floating decorative chips (desktop) */}
      <div className="pointer-events-none hidden lg:block" aria-hidden="true">
        <span className="absolute top-16 left-[12%] flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-neon" />
          <b className="text-xs tracking-widest text-neon uppercase">Live drop now</b> • Solar Rave '26
        </span>
        <span className="absolute top-24 right-[10%] flex rotate-3 items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-semibold">
          <Zap size={15} className="text-hot" /> Club Admin Suite 2.0 Ready
        </span>
        <div className="absolute bottom-28 left-[10%] w-72 -rotate-3 rounded-2xl glass p-4">
          <div className="flex items-center justify-between text-[10px] font-bold tracking-widest text-brand-soft uppercase">
            Verified Student ID <BadgeCheck size={16} className="text-neon" />
          </div>
          <p className="mt-1 font-display text-xl font-semibold">Treehouse Pass</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><QrCode size={12} /> Encrypted QR Fast-Lane Entry</p>
        </div>
        <span className="absolute right-[12%] bottom-36 flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-neon" /> Over <b>14,280</b> students active tonight
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto w-full max-w-md rounded-3xl glass p-5 shadow-2xl shadow-black/40 sm:p-8"
      >
        {demoMode && (
          <p className="mb-5 flex items-start gap-2 rounded-xl border border-neon/30 bg-neon/10 p-3 text-xs text-white/90">
            <FlaskConical size={15} className="mt-0.5 shrink-0 text-neon" />
            <span><b className="text-neon">Demo mode:</b> any email + a 6+ character password works. Add Firebase keys in <code>client/.env</code> for real accounts.</span>
          </p>
        )}

        {resetSent ? (
          <div className="text-center">
            <span className="relative mx-auto grid h-24 w-24 place-items-center rounded-full bg-surface-2 shadow-[0_0_60px_-10px_var(--color-neon)]">
              <MailCheck size={38} className="text-neon" />
              <span className="absolute -right-1 -bottom-1 grid h-9 w-9 place-items-center rounded-full border-4 border-surface bg-neon text-ink"><Check size={16} /></span>
            </span>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-[11px] font-bold tracking-widest text-neon uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Reset link dispatched
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold">Check your inbox 📬</h1>
            <p className="mt-2 text-white/75">
              If an account exists for <b className="rounded-md bg-surface-2 px-1.5 py-0.5 text-neon">{form.email}</b>, a reset link is on its way.
            </p>
            <div className="mt-5 flex gap-3 rounded-2xl bg-ink/50 p-4 text-left">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-brand-soft" />
              <p className="text-sm text-white/80"><b className="block text-white">Security notice</b>Check your spam or junk folder if you don't see it within 2 minutes. The link only works once.</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={webmail} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-full bg-surface-2 py-3 text-sm font-semibold">
                Open webmail <ExternalLink size={14} />
              </a>
              <button onClick={resend} disabled={cooldown > 0} className="flex items-center justify-center gap-1.5 rounded-full border border-line py-3 text-sm font-semibold disabled:text-muted">
                <Clock size={14} /> {cooldown > 0 ? `Resend in 0:${String(cooldown).padStart(2, "0")}` : "Resend link"}
              </button>
            </div>
            <button onClick={() => { setResetSent(false); setMode("login"); }} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand">
              <ArrowLeft size={18} /> Return to Log In
            </button>
            <p className="mt-4 text-sm text-muted">
              Wrong email address?{" "}
              <button onClick={() => setResetSent(false)} className="font-semibold text-neon">Try another email</button>
            </p>
          </div>
        ) : (<>
        {mode === "reset" ? (
          <button onClick={() => setMode("login")} className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-white">
            <ArrowLeft size={15} /> Back to login
          </button>
        ) : (
          <div role="tablist" className="relative grid grid-cols-2 rounded-full border border-line bg-ink/80 p-1">
            {[
              { id: "student", label: "I'm a Student", Icon: GraduationCap },
              { id: "clubAdmin", label: "Club Admin", Icon: ShieldUser },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={role === id}
                onClick={() => setRole(id)}
                className="relative z-10 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
              >
                {role === id && (
                  <motion.span layoutId="role-pill" className="absolute inset-0 -z-10 rounded-full bg-brand glow-brand" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
                )}
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" /> {role === "clubAdmin" ? "Organizer access" : "Portal access"}
          </span>
          <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-brand-soft uppercase">Verified .edu</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <h1 className="mt-3 font-display text-4xl font-bold">{copy[mode].title}</h1>
            <p className="mt-2 text-white/70">{copy[mode].sub}</p>
          </motion.div>
        </AnimatePresence>

        {(
          <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate={false}>
            {mode === "signup" && (
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wider uppercase">
                  {role === "clubAdmin" ? "Your name (organizer)" : "Full name"}
                </label>
                <div className={inputWrap}>
                  <User size={17} className="text-muted" />
                  <input id="name" required minLength={2} autoComplete="name" value={form.name} onChange={update("name")} placeholder="Aarav Sharma" className="w-full bg-transparent outline-none placeholder:text-muted" />
                </div>
              </div>
            )}

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="email" className="text-xs font-semibold tracking-wider uppercase">Campus email</label>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-neon"><ShieldCheck size={12} /> Instant check</span>
              </div>
              <div className={inputWrap}>
                <Mail size={17} className="text-muted" />
                <input id="email" required type="email" inputMode="email" autoComplete="email" autoCapitalize="none" value={form.email} onChange={update("email")} placeholder="you@college.edu" className="w-full bg-transparent outline-none placeholder:text-muted" />
              </div>
              {mode === "reset" && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><Info size={13} /> The link expires shortly after it's sent, so use it soon.</p>
              )}
            </div>

            {mode !== "reset" && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-xs font-semibold tracking-wider uppercase">Password</label>
                  {mode === "login" && (
                    <button type="button" onClick={() => setMode("reset")} className="text-xs font-semibold text-brand-soft hover:text-white">Forgot password?</button>
                  )}
                </div>
                <div className={inputWrap}>
                  <Lock size={17} className="text-muted" />
                  <input
                    id="password" required minLength={6}
                    type={showPw ? "text" : "password"}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    value={form.password} onChange={update("password")}
                    placeholder="••••••••••"
                    className="w-full bg-transparent outline-none placeholder:text-muted"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="text-muted hover:text-white" aria-label={showPw ? "Hide password" : "Show password"}>
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {mode === "signup" && form.password && (
                  <div className="mt-2">
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <span key={i} className={`h-1.5 rounded-full transition ${i <= pwScore ? (pwScore >= 3 ? "bg-neon" : pwScore === 2 ? "bg-brand-soft" : "bg-hot") : "bg-white/10"}`} />
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-muted">{strengthLabel[pwScore]}</p>
                  </div>
                )}
              </div>
            )}

            <AnimatePresence>
              {error && (
                <motion.p role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="rounded-xl border border-hot/40 bg-hot/10 px-4 py-3 text-sm text-hot">
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button whileTap={{ scale: 0.98 }} disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand transition hover:brightness-110 disabled:opacity-60">
              {busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : <>{copy[mode].cta} <Zap size={18} /></>}
            </motion.button>
          </form>
        )}

        {mode === "reset" && (
          <p className="mt-5 text-center text-white/70">
            Remembered your password?{" "}
            <button onClick={() => setMode("login")} className="font-semibold text-brand-soft underline underline-offset-4">Log in</button>
          </p>
        )}

        {mode !== "reset" && (
          <>
            <div className="my-6 flex items-center gap-3 text-[11px] font-bold tracking-widest text-muted uppercase">
              <span className="h-px flex-1 bg-line" /> Or continue with <span className="h-px flex-1 bg-line" />
            </div>
            <button onClick={onGoogle} disabled={busy} className="flex w-full items-center justify-center gap-3 rounded-full bg-white/90 py-3.5 font-semibold text-ink transition hover:bg-white disabled:opacity-60">
              <GoogleIcon /> Continue with Google
            </button>
            <button onClick={() => toast("Campus SSO is coming soon 🏛️")} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white/80 hover:text-white">
              <Landmark size={15} /> Campus SSO Login
            </button>
            <p className="mt-6 text-center text-white/70">
              {mode === "login" ? "New to EventVerse? " : "Already have a pass? "}
              <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="font-semibold text-neon underline underline-offset-4">
                {mode === "login" ? "Claim student pass free" : "Log in"}
              </button>
            </p>
          </>
        )}

        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] font-semibold tracking-wider text-muted uppercase">
          <span className="flex items-center gap-1"><Lock size={10} /> Encrypted QR entry</span>
          <span className="flex items-center gap-1"><BadgeCheck size={10} /> Verified .edu only</span>
        </div>
        </>)}
      </motion.div>

      <div className="relative mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
        <span className="flex items-center gap-1.5"><LifeBuoy size={14} /> Lost phone at a venue?</span>
        <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Safety & Verified Check-in</span>
      </div>
    </section>
  );
}
