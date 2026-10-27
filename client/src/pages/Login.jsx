import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, EyeOff, GraduationCap, Landmark, Lock, Mail, ShieldCheck,
  ShieldUser, User, Zap, QrCode, BadgeCheck, LifeBuoy,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

// Friendlier messages for common Firebase errors
const errorText = (err) => {
  const code = err?.code || "";
  if (code.includes("invalid-credential") || code.includes("wrong-password"))
    return "Wrong email or password";
  if (code.includes("user-not-found")) return "No account with that email";
  if (code.includes("email-already-in-use")) return "That email already has an account";
  if (code.includes("weak-password")) return "Password needs at least 6 characters";
  if (code.includes("popup-closed")) return "Google sign-in was closed";
  return err?.message || "Something went wrong";
};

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

export default function Login() {
  const { login, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";

  const [role, setRole] = useState("student");
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "login") await login(form.email, form.password);
      else await signup(form.name, form.email, form.password, role);
      toast.success(mode === "login" ? "Welcome back! ⚡" : "Pass claimed! Welcome 🎉");
      navigate(role === "clubAdmin" ? "/dashboard" : redirectTo, { replace: true });
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    setBusy(true);
    try {
      await loginWithGoogle(role);
      toast.success("Signed in with Google ⚡");
      navigate(role === "clubAdmin" ? "/dashboard" : redirectTo, { replace: true });
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="hero-bg relative overflow-hidden px-4 py-14 md:py-20">
      {/* Floating decorative chips (desktop) */}
      <div className="pointer-events-none hidden lg:block">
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
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <QrCode size={12} /> Encrypted QR Fast-Lane Entry
          </p>
        </div>
        <span className="absolute right-[12%] bottom-36 flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-neon" /> Over <b>14,280</b> students active tonight
        </span>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto w-full max-w-md rounded-3xl glass p-6 shadow-2xl shadow-brand/10 md:p-8"
      >
        {/* Role toggle */}
        <div className="relative grid grid-cols-2 rounded-full border border-line bg-ink/80 p-1">
          {[
            { id: "student", label: "I'm a Student", Icon: GraduationCap },
            { id: "clubAdmin", label: "Club Admin", Icon: ShieldUser },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setRole(id)}
              className="relative z-10 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
            >
              {role === id && (
                <motion.span
                  layoutId="role-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-brand glow-brand"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-neon uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Portal Access
          </span>
          <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-brand-soft uppercase">
            Verified .edu
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="mt-3 font-display text-4xl font-bold">
              {mode === "login" ? "Welcome back." : "Claim your pass."}
            </h1>
            <p className="mt-2 text-white/70">
              {mode === "login"
                ? "Log in to unlock instant QR passes, claim student drops, and link with tonight's campus moves."
                : "Create your free account to RSVP in one tap and get your QR ticket instantly."}
            </p>
          </motion.div>
        </AnimatePresence>

        <form onSubmit={onSubmit} className="mt-6 space-y-5">
          {mode === "signup" && (
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wider uppercase">
                Full name
              </label>
              <div className={inputWrap}>
                <User size={17} className="text-muted" />
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Aarav Sharma"
                  className="w-full bg-transparent outline-none placeholder:text-muted"
                />
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold tracking-wider uppercase">Campus email</label>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-neon">
                <ShieldCheck size={12} /> Instant check
              </span>
            </div>
            <div className={inputWrap}>
              <Mail size={17} className="text-muted" />
              <input
                required
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@college.edu"
                className="w-full bg-transparent outline-none placeholder:text-muted"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold tracking-wider uppercase">Password</label>
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => toast("Password reset is next on the roadmap 🔧")}
                  className="text-xs font-semibold text-brand-soft hover:text-white"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className={inputWrap}>
              <Lock size={17} className="text-muted" />
              <input
                required
                minLength={6}
                type={showPw ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={form.password}
                onChange={update("password")}
                placeholder="••••••••••"
                className="w-full bg-transparent outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="text-muted hover:text-white"
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold glow-brand transition hover:brightness-110 disabled:opacity-60"
          >
            {busy ? "Hold on…" : mode === "login" ? "Authenticate Pass" : "Claim Free Pass"}
            <Zap size={18} />
          </motion.button>
        </form>

        <div className="my-6 flex items-center gap-3 text-[11px] font-bold tracking-widest text-muted uppercase">
          <span className="h-px flex-1 bg-line" /> Or continue with <span className="h-px flex-1 bg-line" />
        </div>

        <button
          onClick={onGoogle}
          disabled={busy}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-white/90 py-3.5 font-semibold text-ink transition hover:bg-white disabled:opacity-60"
        >
          <GoogleIcon /> Continue with Google
        </button>

        <button
          onClick={() => toast("Campus SSO is coming soon 🏛️")}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white/80 hover:text-white"
        >
          <Landmark size={15} /> Campus SSO Login
        </button>

        <p className="mt-6 text-center text-white/70">
          {mode === "login" ? "New to EventVerse? " : "Already have a pass? "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="font-semibold text-neon underline underline-offset-4"
          >
            {mode === "login" ? "Claim student pass free" : "Log in"}
          </button>
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] font-semibold tracking-wider text-muted uppercase">
          <span className="flex items-center gap-1"><Lock size={10} /> Encrypted QR entry</span>
          <span className="flex items-center gap-1"><BadgeCheck size={10} /> Verified .edu only</span>
        </div>
      </motion.div>

      <div className="relative mt-10 flex justify-center gap-6 text-sm text-muted">
        <span className="flex items-center gap-1.5"><LifeBuoy size={14} /> Lost phone at a venue?</span>
        <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Safety & Verified Check-in</span>
      </div>
    </section>
  );
}
