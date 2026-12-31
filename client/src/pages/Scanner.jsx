import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Html5Qrcode } from "html5-qrcode";
import {
  BadgeCheck, Camera, ChevronDown, Focus, Gauge, Keyboard, Search, ScanLine,
  SwitchCamera, TriangleAlert, Undo2, Volume2, VolumeX, X, Zap, CircleCheck, CircleX,
} from "lucide-react";
import toast from "react-hot-toast";
import Progress from "../components/Progress";
import { isFirebaseConfigured } from "../lib/firebase";
import { api } from "../lib/api";
import { useAppStore } from "../context/AppStore";
import { useAuth } from "../context/AuthContext";

const EVENT_ID = "solar-rave";
const CAPACITY = 100;
const DEMO_NAMES = ["Priya Sharma", "Rohan Mehta", "Ananya Gupta", "Kabir Singh", "Isha Verma"];

// Short beep with the Web Audio API (no sound file needed)
function beep(ok) {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    o.frequency.value = ok ? 880 : 220;
    o.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.15);
  } catch { /* audio blocked */ }
}

export default function Scanner() {
  const navigate = useNavigate();
  const scannerRef = useRef(null);
  const { myTickets } = useAppStore();
  const { displayName } = useAuth();
  const seen = useRef(new Map()); // ticketId → time scanned (demo duplicate check)
  const busy = useRef(false);

  const [running, setRunning] = useState(false);
  const [facing, setFacing] = useState("environment");
  const [sound, setSound] = useState(true);
  const [admitted, setAdmitted] = useState(64);
  const [scans, setScans] = useState(18);
  const [result, setResult] = useState(null); // { ok, name, ticketId, message, time }
  const [lastDup, setLastDup] = useState(null);
  const [manual, setManual] = useState("");
  const [showManual, setShowManual] = useState(false);

  // Validate one ticket: real API when Firebase is set up, local demo otherwise
  const verify = async (raw) => {
    if (busy.current) return;
    busy.current = true;
    let ticketId = raw.trim();
    let eventId = EVENT_ID;
    try {
      const parsed = JSON.parse(raw);
      ticketId = parsed.ticketId || parsed.pass || ticketId;
      eventId = parsed.eventId || parsed.event || eventId;
    } catch { /* plain ticket ID */ }

    const time = new Date().toLocaleTimeString();
    let res;
    if (isFirebaseConfigured) {
      try {
        const data = await api("/checkin", { method: "POST", body: { ticketId, eventId } });
        res = { ok: true, name: data.message.replace("Checked in — ", ""), ticketId, time };
      } catch (err) {
        res = { ok: false, ticketId, message: err.message, time };
      }
    } else if (!/^EV-[A-Z0-9-]{4,}$/i.test(ticketId)) {
      res = { ok: false, ticketId: ticketId || "—", message: "Invalid ticket — not an EventVerse pass", time };
    } else if (seen.current.has(ticketId)) {
      res = { ok: false, ticketId, message: `Already scanned at ${seen.current.get(ticketId)}`, time };
    } else {
      seen.current.set(ticketId, time);
      // A pass claimed on this device shows its owner's name
      const mine = myTickets.some((t) => t.id === ticketId);
      res = { ok: true, name: mine ? displayName || "You" : DEMO_NAMES[seen.current.size % DEMO_NAMES.length], ticketId, time };
    }

    if (res.ok) setAdmitted((a) => a + 1);
    else setLastDup(res);
    setScans((s) => s + 1);
    setResult(res);
    if (sound) beep(res.ok);
    navigator.vibrate?.(res.ok ? 80 : [60, 40, 60]);
    setTimeout(() => (busy.current = false), 1500);
  };

  const start = async (mode = facing) => {
    try {
      scannerRef.current ??= new Html5Qrcode("qr-reader");
      await scannerRef.current.start({ facingMode: mode }, { fps: 10, qrbox: 220 }, (text) => verify(text), () => {});
      setRunning(true);
    } catch {
      toast.error("Camera blocked — allow camera access, or use Manual ID");
    }
  };

  const stop = async () => {
    if (scannerRef.current?.isScanning) await scannerRef.current.stop();
    setRunning(false);
  };

  const flip = async () => {
    const next = facing === "environment" ? "user" : "environment";
    setFacing(next);
    if (running) { await stop(); start(next); }
  };

  useEffect(() => () => { scannerRef.current?.isScanning && scannerRef.current.stop(); }, []);

  const undo = () => {
    if (!result?.ok) return setResult(null);
    seen.current.delete(result.ticketId);
    setAdmitted((a) => a - 1);
    setResult(null);
    toast("Check-in undone");
  };

  const submitManual = (e) => {
    e.preventDefault();
    if (manual) verify(manual);
    setManual("");
    setShowManual(false);
  };

  return (
    <section className="mx-auto max-w-lg px-4 py-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => { stop(); navigate("/dashboard"); }} aria-label="Close scanner" className="grid h-11 w-11 place-items-center rounded-full bg-surface-2"><X size={19} /></button>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold">Solar Rave '25</h1>
          <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-white/70 uppercase"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Sound Lab • Gate B</p>
        </div>
        <div className="flex gap-1 rounded-2xl bg-surface-2 p-1">
          <button aria-label="Flip camera" onClick={flip} className="grid h-10 w-10 place-items-center rounded-xl"><SwitchCamera size={18} /></button>
          <button aria-label="Toggle sound" onClick={() => setSound(!sound)} className={`grid h-10 w-10 place-items-center rounded-xl ${sound ? "bg-neon text-ink" : ""}`}>
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </div>

      {/* Gate volume */}
      <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-neon" /> Live Gate Volume</span>
          <span><b className="text-neon">{admitted}</b> / {CAPACITY} admitted <span className="ml-1 rounded bg-surface-2 px-1.5 py-0.5 text-xs">{Math.round((admitted / CAPACITY) * 100)}%</span></span>
        </div>
        <Progress value={admitted} max={CAPACITY} solid className="mt-3" />
      </div>

      {/* Camera */}
      <div className="relative mt-4 aspect-square overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_30%,color-mix(in_srgb,var(--color-brand)_30%,transparent),var(--color-ink)_70%)]">
        <div id="qr-reader" className="absolute inset-0 [&_video]:h-full [&_video]:w-full [&_video]:object-cover" />
        {/* Reticle corners */}
        <div className="pointer-events-none absolute inset-[18%]">
          {["top-0 left-0 rounded-tl-2xl border-t-[6px] border-l-[6px]", "top-0 right-0 rounded-tr-2xl border-t-[6px] border-r-[6px]", "bottom-0 left-0 rounded-bl-2xl border-b-[6px] border-l-[6px]", "right-0 bottom-0 rounded-br-2xl border-r-[6px] border-b-[6px]"].map((c) => (
            <span key={c} className={`absolute h-14 w-14 border-neon drop-shadow-[0_0_10px_var(--color-neon)] ${c}`} />
          ))}
          <motion.span
            className="absolute inset-x-0 h-0.5 bg-neon shadow-[0_0_14px_var(--color-neon)]"
            animate={{ top: ["5%", "95%", "5%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        {!running && (
          <div className="absolute inset-0 grid place-items-center">
            <button onClick={() => start()} className="flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold glow-brand">
              <Camera size={18} /> Start Camera
            </button>
          </div>
        )}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-black/60 px-4 py-2 text-xs font-semibold backdrop-blur">
          <span className="flex items-center gap-1.5"><Focus size={14} className="text-neon" /> {running ? "Auto-Focus Active" : "Camera off"}</span>
          <button onClick={() => setShowManual(true)} className="flex items-center gap-1.5"><Keyboard size={14} /> Manual ID</button>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-white/70">Center visitor badge in target reticle</p>

      <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-semibold">
        <span className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5"><span className="h-1.5 w-1.5 rounded-full bg-neon" /> Sync: 12ms</span>
        <span className="flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5"><Gauge size={13} /> {scans} scans</span>
        {!isFirebaseConfigured && (
          <button onClick={() => verify(`EV-${Math.floor(Math.random() * 90000 + 10000)}`)} className="flex items-center gap-1.5 rounded-full bg-brand/30 px-3 py-1.5 text-brand-soft">
            <Zap size={13} /> Simulate scan
          </button>
        )}
      </div>

      {/* Manual entry */}
      <AnimatePresence>
        {showManual && (
          <motion.form
            onSubmit={submitManual}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-4 flex gap-2"
          >
            <label className="flex flex-1 items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3">
              <Search size={16} className="text-muted" />
              <input autoFocus value={manual} onChange={(e) => setManual(e.target.value)} placeholder="Ticket ID e.g. EV-98240" className="w-full bg-transparent outline-none placeholder:text-muted" />
            </label>
            <button className="rounded-2xl bg-brand px-5 font-semibold">Check</button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Result */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.ticketId + result.time}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className={`mt-5 overflow-hidden rounded-3xl border bg-surface ${result.ok ? "border-neon/30" : "border-hot/40"}`}
          >
            <div className={`h-1 ${result.ok ? "bg-neon" : "bg-hot"}`} />
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold uppercase ${result.ok ? "bg-neon/15 text-neon" : "bg-hot/15 text-hot"}`}>
                  {result.ok ? <BadgeCheck size={17} /> : <CircleX size={17} />} {result.ok ? "Pass Verified" : "Entry Denied"}
                </span>
                <span className="text-sm text-muted">{result.time}</span>
              </div>
              {result.ok ? (
                <div className="mt-4 flex items-center gap-4">
                  <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-brand text-xl font-bold">
                    {result.name.split(" ").map((n) => n[0]).join("")}
                    <CircleCheck size={22} className="absolute -right-1.5 -bottom-1.5 rounded-full bg-ink text-neon" />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold">{result.name}</p>
                    <p className="text-sm text-muted">#{result.ticketId}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-lg font-semibold">{result.message}<span className="block text-sm font-normal text-muted">Ticket #{result.ticketId}</span></p>
              )}
              <div className="mt-5 grid grid-cols-[1fr_1.6fr] gap-3">
                <button onClick={undo} className="flex items-center justify-center gap-2 rounded-full bg-surface-2 py-3.5 font-semibold"><Undo2 size={17} /> {result.ok ? "Undo" : "Dismiss"}</button>
                <button
                  onClick={() => { setResult(null); if (!running) start(); }}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-bold uppercase glow-brand"
                >
                  <ScanLine size={18} /> Scan Next Pass
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {lastDup && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-hot/15 text-hot"><TriangleAlert size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold tracking-wider text-hot uppercase">Duplicate scan detection</p>
            <p className="truncate text-sm text-white/80">Ticket #{lastDup.ticketId} — {lastDup.message}</p>
          </div>
          <ChevronDown size={18} className="text-muted" />
        </div>
      )}
    </section>
  );
}
