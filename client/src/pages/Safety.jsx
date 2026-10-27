import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowUp, BadgeCheck, Bot, Bus, ChevronDown, CircleAlert, Download, Footprints, HeartPulse, Megaphone, PhoneCall,
  Search, ShieldAlert, ShieldCheck, ShieldX, Siren, Sparkles, Swords, Users, UserX, Volume2,
} from "lucide-react";
import toast from "react-hot-toast";
import LegalTabs from "../components/LegalTabs";
import { useAppStore } from "../context/AppStore";

// NOTE: written for a student project — have your campus safety office review before launch.
const toc = [
  ["zero-tolerance", "Zero tolerance policies"],
  ["host", "Event host responsibilities"],
  ["checkin", "Student ID & QR check-in"],
  ["emergency", "Emergency & medical protocols"],
  ["noise", "Alcohol, substances & noise curfews"],
  ["report", "Incident reporting & whistleblowing"],
  ["dispatch", "Campus security dispatch"],
  ["faq", "Frequently asked questions"],
];
const policies = [
  { Icon: ShieldX, title: "Hazing & coercive initiation", body: "Any forced, humiliating or dangerous initiation activity — physical, psychological, or substance-related — is banned at every listed event." },
  { Icon: UserX, title: "Sexual harassment & non-consent", body: "Enthusiastic consent is required in all interactions. Groping, unwanted advances or sharing intimate images leads to an immediate ban." },
  { Icon: Users, title: "Bias & discriminatory hostility", body: "Exclusionary admission tactics, slurs, or targeting anyone for identity, caste, religion, gender or disability ends the event for the host." },
  { Icon: Swords, title: "Weapons & prohibited hazards", body: "No weapons, fireworks, or open flames. Venue and campus rules on hazardous items apply at every gate." },
];
const hostChecklist = [
  ["sober", "1:25 sober monitor ratio", "One certified sober monitor for every 25 attendees on the official RSVP roster."],
  ["water", "Free hydration & pre-packaged snacks", "Clearly accessible, non-alcoholic drinks and sealed food at every event."],
  ["exits", "Clear fire exit paths & max capacity signage", "Exits unblocked and well-lit; capacity matches the venue's official limit."],
  ["door", "Registered door entry using the EventVerse scanner", "Every attendee is checked in at the gate — no unlisted guests."],
];
const steps = [
  ["01", "Assess & clear area", "Check responsiveness and breathing. Move people back, give the person air, and don't leave them alone."],
  ["02", "Call emergency / blue light", "Call campus security or 112. Share your exact location — gate, stage, or building."],
  ["03", "Recovery position", "If unresponsive but breathing, roll them on their side with the top knee bent. Stay until help arrives."],
];
const zones = [
  ["Quad / residential lawns", "65 dBA", "10:00 PM", "11:00 PM"],
  ["Main stage / amphitheater", "85 dBA", "11:30 PM", "1:00 AM"],
  ["Student union halls", "75 dBA", "11:00 PM", "12:00 AM"],
  ["Off-campus partner venues", "Venue permit", "Local law", "Per permit"],
];
const faqs = [
  ["What happens if an unauthorized person tries to enter with a transferred ticket?", "The QR pass is tied to the student who RSVP'd and refreshes on screen. A screenshot or forwarded pass shows as invalid or duplicate, and gate staff can verify with a student ID."],
  ["How does EventVerse protect my location and attendee privacy?", "We never show live locations. Other students see you in “Who's going” only if you allow it in Settings → Privacy, and clubs only see attendees for their own events."],
  ["How can student clubs request extra security staff or sound meters?", "Message campus security from your club dashboard at least 7 days before the event, or email safety@eventverse.app with the event link."],
  ["Does EventVerse share alcohol or disciplinary citations with academic registrars?", "No. EventVerse does not issue citations. Incident reports go to campus safety, who follow their own published policies."],
];
const categories = ["Harassment or non-consensual conduct", "Medical emergency (resolved)", "Overcrowding / unsafe venue", "Theft or lost item", "Discrimination", "Other"];

function SectionHead({ n, id, children }) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="text-xs font-bold tracking-widest text-neon uppercase">Section {String(n).padStart(2, "0")}</p>
      <h2 className="mt-1 font-display text-3xl font-bold">{n}. {children}</h2>
    </div>
  );
}

export default function Safety() {
  const { addNotification } = useAppStore();
  const [q, setQ] = useState("");
  const [checks, setChecks] = useState({});
  const [faq, setFaq] = useState(-1);
  const [tick, setTick] = useState(0);
  const [report, setReport] = useState({ category: categories[0], venue: "", details: "", anonymous: true });
  const [active, setActive] = useState(toc[0][0]);

  // Rotate the demo security pass every 10 seconds (like the real anti-screenshot QR)
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 10000);
    return () => clearInterval(t);
  }, []);

  // Highlight the section currently on screen in the sidebar
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    toc.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const shown = useMemo(() => toc.filter(([, t]) => t.toLowerCase().includes(q.toLowerCase())), [q]);
  const done = Object.values(checks).filter(Boolean).length;

  const submit = (e) => {
    e.preventDefault();
    if (report.details.trim().length < 15) return toast.error("Please describe what happened (at least 15 characters)");
    const ref = `INC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    addNotification({ type: "system", icon: "check", tone: "neon", title: "Incident report received", body: `Reference ${ref}. Campus safety will review it${report.anonymous ? " anonymously" : ""}. Thank you for speaking up.`, to: "/safety" });
    toast.success(`Report filed • Ref ${ref}`);
    setReport({ category: categories[0], venue: "", details: "", anonymous: true });
  };

  const downloadHandbook = () => {
    const text = [
      "EVENTVERSE — SAFETY GUIDELINES & EVENT CODE OF CONDUCT", "",
      ...policies.map((p) => `• ${p.title}: ${p.body}`), "",
      "HOST CHECKLIST", ...hostChecklist.map(([, t, b]) => `☐ ${t} — ${b}`), "",
      "EMERGENCY STEPS", ...steps.map(([n, t, b]) => `${n}. ${t}: ${b}`), "",
      "NOISE CURFEWS", ...zones.map((z) => `${z[0]}: max ${z[1]}, curfew ${z[2]}, deadline ${z[3]}`), "",
      "Emergency: call campus security or 112.",
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "eventverse-safety-handbook.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  const field = "w-full rounded-xl border border-line bg-ink/70 px-4 py-3 outline-none focus:border-brand";

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <LegalTabs />

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <label className="flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2.5 focus-within:border-brand">
            <Search size={16} className="text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search rules, curfews…" aria-label="Search sections" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
          </label>
          <nav aria-label="Table of contents" className="rounded-2xl border border-line bg-surface p-2">
            <p className="px-2 py-1.5 text-[11px] font-bold tracking-widest text-muted uppercase">Table of contents</p>
            {shown.map(([id, t]) => {
              const n = toc.findIndex((x) => x[0] === id) + 1;
              return (
                <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`block rounded-xl px-3 py-2 text-sm transition ${active === id ? "bg-brand/20 font-semibold text-white" : "text-muted hover:bg-white/5 hover:text-white"}`}>
                  {n}. {t}
                </a>
              );
            })}
            {shown.length === 0 && <p className="px-3 py-2 text-sm text-muted">No section matches.</p>}
          </nav>
          <div className="rounded-2xl border border-brand/40 bg-brand/10 p-4">
            <p className="flex items-center gap-2 font-semibold"><Bot size={17} className="text-neon" /> Verse Assistant</p>
            <p className="mt-1 text-xs text-white/75">Instant answers about curfews, wristbands and safety rules.</p>
            <button onClick={() => window.dispatchEvent(new Event("open-verse"))} className="mt-3 w-full rounded-full bg-brand py-2 text-sm font-semibold">Ask Verse</button>
          </div>
          <button onClick={downloadHandbook} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-surface py-2.5 text-sm font-semibold"><Download size={15} /> Download handbook</button>
        </aside>

        {/* Content */}
        <article className="min-w-0 space-y-12">
          <div>
            <div className="flex flex-wrap gap-2 text-[11px] font-bold tracking-wider uppercase">
              <span className="rounded-full bg-neon/15 px-2.5 py-1 text-neon">Trust, safety & compliance</span>
              <span className="flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1"><BadgeCheck size={12} /> Verified campus charter</span>
              <span className="rounded-full bg-surface-2 px-2.5 py-1 text-muted">Rev. Oct 2026</span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight font-bold md:text-5xl">Safety Guidelines & Event Code of Conduct</h1>
            <p className="mt-3 max-w-3xl text-white/75">EventVerse powers nightlife, concerts, cultural fests and hackathons across campuses. This framework sets the accountability, bystander-intervention and real-time incident standards that keep every event safe and vibrant.</p>
          </div>

          {/* TL;DR */}
          <div className="rounded-3xl border border-line bg-surface p-5">
            <p className="flex items-center gap-2 font-display text-xl font-bold"><Sparkles size={18} className="text-neon" /> TL;DR — the quick rundown</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                ["01", "Verified .edu students", "Gate scanning requires a registered campus account. Unverified IDs get no passes.", ShieldCheck],
                ["02", "Zero harassment", "Immediate platform blacklist and campus disciplinary referral for harassment or boundary violations.", ShieldX],
                ["03", "Emergency standby", "Large events over 250 attendees need certified sober monitors and a live campus dispatch link.", Siren],
              ].map(([n, t, b, Icon]) => (
                <div key={n} className="rounded-2xl bg-ink/50 p-4">
                  <p className="flex items-center justify-between"><span className="font-display text-xl font-bold text-neon">{n}</span><Icon size={18} className="text-muted" /></p>
                  <p className="mt-2 font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-muted">{b}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency */}
          <div className="flex flex-wrap items-center gap-4 rounded-3xl border border-hot/40 bg-hot/10 p-5">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-hot/20 text-hot"><ShieldAlert size={24} /></span>
            <div className="min-w-[200px] flex-1">
              <p className="text-xs font-bold tracking-widest text-hot uppercase">Priority emergency line</p>
              <p className="font-display text-xl font-bold">Campus Security Rapid Response</p>
              <p className="text-sm text-white/75">If anyone is in danger, call immediately. Don't wait to file a report.</p>
            </div>
            <a href="tel:112" className="flex items-center gap-2 rounded-full bg-hot px-6 py-3 font-bold"><PhoneCall size={18} /> Call 112</a>
            <a href="#report" className="flex items-center gap-2 rounded-full border border-hot/50 px-5 py-3 font-semibold"><Megaphone size={16} /> Report incident tip</a>
          </div>

          {/* 1 */}
          <section className="space-y-4">
            <SectionHead n={1} id="zero-tolerance">Zero Tolerance Policies</SectionHead>
            <p className="text-white/75">These violations end an event and lead to a platform ban. Hosts and attendees who break them are reported to the campus student-affairs office.</p>
            <div className="grid gap-3 md:grid-cols-2">
              {policies.map(({ Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-hot uppercase"><Icon size={16} /> {title}</p>
                  <p className="mt-2 text-sm text-white/75">{body}</p>
                </div>
              ))}
            </div>
            <p className="flex gap-3 rounded-2xl bg-brand/10 p-4 text-sm"><CircleAlert size={18} className="shrink-0 text-brand-soft" /><span><b>Good Samaritan policy:</b> students who call for emergency medical help for someone else are never penalized by EventVerse for doing so.</span></p>
          </section>

          {/* 2 */}
          <section className="space-y-4">
            <SectionHead n={2} id="host">Event Host Responsibilities</SectionHead>
            <p className="text-white/75">Club presidents, social chairs and venue leads carry primary duty of care. Complete this checklist before publishing any event.</p>
            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold tracking-widest text-muted uppercase">Required host compliance checklist</p>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${done === hostChecklist.length ? "bg-neon/15 text-neon" : "bg-surface-2 text-muted"}`}>{done}/{hostChecklist.length}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {hostChecklist.map(([id, t, b]) => (
                  <li key={id}>
                    <label className="flex cursor-pointer gap-3 rounded-2xl bg-ink/40 p-3">
                      <input type="checkbox" checked={Boolean(checks[id])} onChange={(e) => setChecks({ ...checks, [id]: e.target.checked })} className="mt-1 h-5 w-5 accent-[var(--color-neon)]" />
                      <span><b className="block">{t}</b><span className="text-sm text-muted">{b}</span></span>
                    </label>
                  </li>
                ))}
              </ul>
              {done === hostChecklist.length && <p className="mt-3 text-sm font-semibold text-neon">✅ You're ready to host safely.</p>}
            </div>
          </section>

          {/* 3 */}
          <section className="space-y-4">
            <SectionHead n={3} id="checkin">Student Identification & Check-In</SectionHead>
            <p className="text-white/75">Ticket fraud and unverified entrances are the biggest safety risk at campus events. EventVerse's dynamic QR passes block screenshots and transfers.</p>
            <div className="grid items-center gap-5 rounded-3xl border border-line bg-surface p-5 md:grid-cols-[1fr_auto]">
              <div>
                <p className="font-display text-xl font-bold">Dynamic anti-transfer security pass</p>
                <p className="mt-1 text-sm text-white/75">Every attendee's pass refreshes every 10 seconds, so a screenshot stops working almost instantly.</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {["Requires an active campus login", "Guest wristbands for 21+ areas checked separately", "Real-time capacity tracking syncs with security"].map((t) => <li key={t} className="flex gap-2"><BadgeCheck size={16} className="shrink-0 text-neon" /> {t}</li>)}
                </ul>
              </div>
              <div className="mx-auto text-center">
                <p className="mb-2 text-[10px] font-bold tracking-widest text-neon uppercase">Gate pass • Tier 1 • demo</p>
                <motion.div key={tick} initial={{ opacity: 0.3, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-white p-3">
                  <QRCodeSVG value={`EV-SAFETY-DEMO-${tick}`} size={132} />
                </motion.div>
                <p className="mt-2 text-xs text-muted">🔄 Rotates every 10s</p>
              </div>
            </div>
          </section>

          {/* 4 */}
          <section className="space-y-4">
            <SectionHead n={4} id="emergency">Emergency & Medical Protocols</SectionHead>
            <p className="text-white/75">For acute alcohol intoxication, overdose, injury or panic attacks, act fast. Event monitors are trained, but anyone can help.</p>
            <div className="grid gap-3 md:grid-cols-3">
              {steps.map(([n, t, b]) => (
                <div key={n} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="font-display text-3xl font-bold text-hot">{n}</p>
                  <p className="mt-1 font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-muted">{b}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5 */}
          <section className="space-y-4">
            <SectionHead n={5} id="noise">Alcohol, Substances & Noise Curfews</SectionHead>
            <p className="text-white/75">Follow campus and local law. Hosts must stay within these sound limits and curfews or the event will be ended by security.</p>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-surface-2 text-xs tracking-widest text-muted uppercase">
                  <tr><th className="px-4 py-3">Zone / venue</th><th className="px-4 py-3"><Volume2 size={13} className="mr-1 inline" />Max decibel</th><th className="px-4 py-3">Music curfew</th><th className="px-4 py-3">Clear-out deadline</th></tr>
                </thead>
                <tbody className="divide-y divide-line bg-surface">
                  {zones.map(([z, db, c, d]) => (
                    <tr key={z}><td className="px-4 py-3 font-semibold">{z}</td><td className="px-4 py-3 text-neon">{db}</td><td className="px-4 py-3">{c}</td><td className="px-4 py-3">{d}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6 */}
          <section className="space-y-4">
            <SectionHead n={6} id="report">Incident Reporting & Whistleblowing</SectionHead>
            <p className="text-white/75">Every report gets a reference number. You can include your identity or stay anonymous to the host.</p>
            <form onSubmit={submit} className="space-y-4 rounded-3xl border border-line bg-surface p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold tracking-widest text-muted uppercase">Report category</span>
                  <select value={report.category} onChange={(e) => setReport({ ...report, category: e.target.value })} className={field}>
                    {categories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-bold tracking-widest text-muted uppercase">Event or venue name</span>
                  <input value={report.venue} onChange={(e) => setReport({ ...report, venue: e.target.value })} placeholder="e.g. Solar Rave '25, Gate B" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-widest text-muted uppercase">Incident details & timeline</span>
                <textarea rows={4} value={report.details} onChange={(e) => setReport({ ...report, details: e.target.value })} placeholder="What happened, when, and where. No personal details are shared with the host if you stay anonymous." className={field} />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={report.anonymous} onChange={(e) => setReport({ ...report, anonymous: e.target.checked })} className="h-5 w-5 accent-[var(--color-neon)]" />
                  Submit anonymously (identity hidden from the host)
                </label>
                <button className="flex items-center gap-2 rounded-full bg-brand-soft px-5 py-2.5 font-semibold text-ink"><Megaphone size={16} /> File incident log</button>
              </div>
            </form>
          </section>

          {/* 7 */}
          <section className="space-y-4">
            <SectionHead n={7} id="dispatch">Campus Security Dispatch</SectionHead>
            <p className="text-white/75">If you feel unsafe getting home from any event, use these services instead of walking alone.</p>
            <div className="grid gap-3 md:grid-cols-2">
              <a href="tel:112" className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 hover:border-neon">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-neon/15 text-neon"><Footprints size={20} /></span>
                <span><b className="block">Night SafeWalk escort</b><span className="text-sm text-muted">Campus security walks you home. Tap to call.</span></span>
              </a>
              <button onClick={() => toast("Check your campus transport page for tonight's shuttle times 🚌")} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-left hover:border-neon">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/25 text-brand-soft"><Bus size={20} /></span>
                <span><b className="block">Late night shuttle</b><span className="text-sm text-muted">Free loop for verified students after events.</span></span>
              </button>
            </div>
          </section>

          {/* 8 */}
          <section className="space-y-4">
            <SectionHead n={8} id="faq">Frequently Asked Questions</SectionHead>
            <div className="space-y-2">
              {faqs.map(([qq, a], i) => (
                <div key={qq} className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i} className="flex w-full items-center justify-between gap-3 p-4 text-left font-semibold">
                    {qq} <ChevronDown size={18} className={`shrink-0 transition ${faq === i ? "rotate-180" : ""}`} />
                  </button>
                  {faq === i && <p className="px-4 pb-4 text-white/80">{a}</p>}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4">
              <HeartPulse size={20} className="text-neon" />
              <p className="flex-1 text-sm">Still have specific policy questions? Verse is trained on this handbook.</p>
              <button onClick={() => window.dispatchEvent(new Event("open-verse"))} className="rounded-full bg-neon px-4 py-2 text-sm font-bold text-ink">Ask Verse</button>
            </div>
          </section>

          <div className="flex items-center justify-between border-t border-line pt-5 text-xs text-muted">
            <span>Document EV-SAFE-2026 • Signed by the student affairs office</span>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-1 font-semibold text-white">Back to top <ArrowUp size={13} /></a>
          </div>
        </article>
      </div>
    </section>
  );
}
