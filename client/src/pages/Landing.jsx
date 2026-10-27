import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarDays, Clock, Heart, Lock, Mail, MapPin, QrCode, Star, Zap, ArrowRight, Terminal } from "lucide-react";
import toast from "react-hot-toast";
import Img from "../components/Img";
import { useAuth } from "../context/AuthContext";

const trending = ["Campus Quad Party", "AI Robotics Pitch Night", "Sigma Phi Lawn Rave"];
const avatars = ["av1", "av2", "av3"].map((s) => `https://picsum.photos/seed/${s}/80/80`);

function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

// Floating, tilted preview cards on the right side of the hero
function FloatingCards() {
  const float = (delay) => ({
    animate: { y: [0, -10, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
  });

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[560px] md:h-[560px]">
      {/* Back-left card */}
      <motion.div {...float(0)} className="absolute top-6 left-0 w-[58%] -rotate-6 rounded-3xl glass p-3">
        <div className="relative">
          <Img src="https://picsum.photos/seed/bass-drop/500/360" className="aspect-[4/3]" rounded="rounded-2xl" />
          <span className="absolute top-3 left-3 rounded-full bg-hot px-2.5 py-1 text-[10px] font-bold uppercase">Bass Drop</span>
        </div>
        <p className="mt-3 font-display text-xl font-bold">Neon Euphoria</p>
        <p className="flex items-center gap-1.5 text-xs text-muted"><CalendarDays size={12} /> Fri, 10 PM • Quad</p>
        <span className="mt-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-[11px] font-semibold">Free RSVP</span>
      </motion.div>

      {/* Back-right card */}
      <motion.div {...float(1.2)} className="absolute right-0 bottom-6 w-[46%] rotate-6 rounded-3xl glass p-3">
        <Img src="https://picsum.photos/seed/rooftop-acoustic/400/360" className="aspect-[4/3]" rounded="rounded-2xl" />
        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-lg leading-tight font-bold">Sunset Acoustic & Thrift</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><Clock size={12} /> Sun, 5 PM • Rooftop 4</p>
          </div>
          <Heart size={18} className="shrink-0 text-muted" />
        </div>
        <span className="mt-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-[11px] font-semibold text-neon">Campus ID Free</span>
      </motion.div>

      {/* Front card */}
      <motion.div {...float(0.6)} className="absolute top-[26%] left-[22%] z-10 w-[62%] rotate-2 rounded-3xl border border-line bg-surface p-3 shadow-2xl shadow-black/60">
        <div className="relative">
          <Img src="https://picsum.photos/seed/hack-build/500/360" className="aspect-[4/3]" rounded="rounded-2xl" />
          <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-neon px-2.5 py-1 text-[10px] font-bold text-ink uppercase">
            <Terminal size={11} /> Hack & Build
          </span>
          <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Live in 2h 45m
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="font-display text-xl font-bold">Midnight Hack</p>
          <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[10px] font-bold text-neon uppercase">Hot Drop</span>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-muted"><MapPin size={12} /> Gates CS Lab 04 • Sat, 8 PM</p>
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface-2 p-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink"><QrCode size={16} /></span>
            <div className="text-xs">
              <p className="font-semibold">VIP Dev Badge</p>
              <p className="text-neon">⚡ 42 spots left</p>
            </div>
          </div>
          <Link to="/events/midnight-hack" className="flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold">
            Claim <ArrowRight size={12} />
          </Link>
        </div>
      </motion.div>

      {/* Little chips */}
      <span className="absolute -top-2 right-2 z-20 flex items-center gap-1.5 rounded-full bg-neon/15 px-3 py-1.5 text-xs font-bold text-neon uppercase">
        <Zap size={13} /> Sold out in 4 mins
      </span>
      <span className="absolute bottom-0 left-[8%] z-20 flex items-center gap-2 rounded-2xl glass px-3 py-2 text-xs">
        <QrCode size={16} className="text-muted" />
        <span>
          <b className="block text-[10px] tracking-wider text-neon uppercase">Pass Active</b>
          Scan fast at Gate 2
        </span>
      </span>
    </div>
  );
}

export default function Landing() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const google = async () => {
    try {
      await loginWithGoogle("student");
      navigate("/home");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <section className="hero-bg overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:py-20 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-neon" />
              <b className="tracking-wider text-neon uppercase">Campus Live — Fall 2026</b>
              <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs">Student Co-op</span>
            </span>

            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">
              Your campus.
              <br />
              <span className="bg-gradient-to-r from-brand-soft via-neon to-hot bg-clip-text text-transparent">Every vibe.</span>
              <br />
              One place.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/70">
              Discover events, RSVP in one tap, and get your encrypted campus ticket pass instantly. Zero
              queues, zero curfews.
            </p>

            <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
              <button
                onClick={google}
                className="flex items-center justify-center gap-2 rounded-2xl bg-surface-2 py-4 font-semibold text-white/80 transition hover:bg-white/10"
              >
                <GoogleG /> Google
              </button>
              <Link
                to="/login"
                state={{ signup: true }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-brand py-4 font-semibold glow-brand transition hover:brightness-110"
              >
                <Mail size={18} /> Sign up free
              </Link>
            </div>
            <p className="mt-5 text-white/70">
              Already got student access?{" "}
              <Link to="/login" className="font-semibold text-neon">Log in here</Link>
            </p>

            <div className="mt-8 flex max-w-md items-center gap-4 rounded-2xl glass p-3">
              <div className="flex -space-x-3">
                {avatars.map((a) => (
                  <Img key={a} src={a} className="h-10 w-10 border-2 border-surface" rounded="rounded-full" />
                ))}
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-surface bg-brand-soft text-[11px] font-bold text-ink">
                  +14k
                </span>
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-neon">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} />)}
                  <span className="ml-1 text-xs text-white">4.9/5</span>
                </div>
                <p className="text-white/80"><b>14,200+ students</b> attending 380+ drops this week</p>
              </div>
            </div>
          </motion.div>

          <FloatingCards />
        </div>
      </section>

      {/* Trending strip */}
      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-sm">
          <div className="no-scrollbar flex items-center gap-3 overflow-x-auto whitespace-nowrap">
            <b className="tracking-wider text-neon uppercase">Trending now</b>
            {trending.map((t) => (
              <span key={t} className="flex items-center gap-3 font-semibold">
                <span className="text-muted">•</span> {t}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold">
            <span className="flex items-center gap-1.5"><BadgeCheck size={15} className="text-neon" /> Verified .edu Only</span>
            <span className="flex items-center gap-1.5"><Lock size={15} /> Encrypted QR Entry</span>
            <span className="flex items-center gap-1.5"><Zap size={15} className="text-hot" /> Zero Processing Fees</span>
          </div>
        </div>
      </section>
    </>
  );
}
