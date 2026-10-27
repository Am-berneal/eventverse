import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Bot, ChevronDown, ListTree, PhoneCall, ShieldAlert, Sparkles } from "lucide-react";
import ComingSoon from "./ComingSoon";
import LegalTabs from "../components/LegalTabs";

// NOTE: placeholder copy for a student project — have a real lawyer review before launch.
const pages = {
  privacy: {
    title: "Privacy Policy",
    updated: "Oct 2026",
    tldr: ["We only collect what we need to run events and tickets.", "We never sell your data.", "You can download or delete your data any time."],
    sections: [
      ["What we collect", "Your name, campus email, profile details you choose to add, the events you RSVP to, and ticket check-in times. If you connect Google, Spotify or Instagram, we only receive the permissions you approve."],
      ["How we use it", "To show you relevant events, issue QR passes, let clubs check you in, and power AI features like recommendations and Campus Wrapped. AI features only see the minimum event data needed."],
      ["Who can see it", "Clubs see attendee names for their own events. Other students only see you in “Who's going” if you turn that on in Settings → Privacy."],
      ["Your choices", "Change visibility, notifications and connected accounts in Settings. Delete your account from Settings → Delete account."],
      ["Contact", "Questions? Email privacy@eventverse.app."],
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Oct 2026",
    tldr: ["Be a good campus citizen.", "Tickets are personal and non-transferable unless the club allows it.", "Clubs are responsible for their own events."],
    sections: [
      ["Using EventVerse", "You must be a currently enrolled student or staff member with a valid campus email to create an account."],
      ["Tickets & RSVPs", "A QR pass admits one person once. Screenshots shared with others may be rejected at the gate. Clubs can cancel or change events."],
      ["Club admins", "Admins must describe events accurately, follow campus rules, and respect attendee privacy."],
      ["Content", "Don't post anything illegal, hateful or misleading. We may remove content or suspend accounts that break these rules."],
      ["Changes", "We'll notify you in the app before major changes to these terms."],
    ],
  },
  conduct: {
    title: "Code of Conduct",
    updated: "Oct 2026",
    tldr: ["Respect everyone.", "Consent is non-negotiable.", "Look out for each other."],
    sections: [
      ["Respect", "No harassment, discrimination, or intimidation — online or at events."],
      ["Consent", "Ask before photographing people up close or tagging them in posts."],
      ["Substances", "Follow campus and local laws. Never pressure anyone."],
      ["Reporting", "Report issues to the event's club admin, campus security, or support@eventverse.app. Reports are confidential."],
    ],
  },
  safety: {
    title: "Safety Guidelines",
    updated: "Oct 2026",
    emergency: true,
    tldr: ["Know your exits and your gate.", "Go with friends, leave with friends.", "Hydrate, and use the free earplugs."],
    sections: [
      ["Before you go", "Charge your phone, save your QR pass offline, and share your plans with a friend."],
      ["At the event", "Note the nearest exit and first-aid point. Drink water. Take breaks from loud areas."],
      ["Getting home", "Use campus night shuttles or walk in groups. Never drive impaired."],
      ["Lost phone?", "Club admins can look up your ticket by student ID at the gate."],
    ],
  },
  help: {
    title: "Help Center",
    updated: "Oct 2026",
    faq: true,
    tldr: ["Most answers are below.", "Ask Verse 🤖 can help instantly.", "Still stuck? Email support."],
    sections: [
      ["How do I get a ticket?", "Open any event and tap RSVP Now. Your QR pass appears instantly and is saved under Tickets."],
      ["My QR won't scan", "Turn your screen brightness up (tap the QR to brighten), and make sure you're at the right gate."],
      ["How do I host an event?", "Log in with a Club Admin account, then tap Create Event. Use “Write with AI” for the description and captions."],
      ["How do I change my campus?", "Tap the campus name in the top bar (or on Explore) and pick a new one."],
      ["How do I hide myself from “Who's going”?", "Settings → Privacy → turn off “Show me in Who's going”."],
      ["How do I delete my account?", "Settings → scroll to the bottom → Delete account."],
    ],
  },
};

export default function Info() {
  const { page } = useParams();
  const p = pages[page];
  const [openToc, setOpenToc] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  if (!p) return <ComingSoon title="Page not found" />;
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <LegalTabs />
      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* TOC */}
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <button onClick={() => setOpenToc(!openToc)} className="flex w-full items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 font-semibold lg:hidden">
            <span className="flex items-center gap-2"><ListTree size={16} /> On this page</span> <ChevronDown size={16} className={openToc ? "rotate-180" : ""} />
          </button>
          <ul className={`mt-2 space-y-1 lg:mt-0 lg:block ${openToc ? "block" : "hidden"}`}>
            {p.sections.map(([h]) => (
              <li key={h}><a href={`#${slug(h)}`} onClick={() => setOpenToc(false)} className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-surface hover:text-white">{h}</a></li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0">
          <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-muted">Last updated {p.updated}</span>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">{p.title}</h1>

          <div className="mt-6 rounded-3xl border border-brand/40 bg-brand/10 p-5">
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-brand-soft uppercase"><Sparkles size={14} /> TL;DR</p>
            <ul className="mt-3 space-y-2">
              {p.tldr.map((t) => <li key={t} className="flex gap-2"><span className="text-neon">●</span> {t}</li>)}
            </ul>
          </div>

          {p.emergency && (
            <div className="mt-5 flex flex-wrap items-center gap-4 rounded-3xl border border-hot/40 bg-hot/10 p-5">
              <ShieldAlert size={28} className="text-hot" />
              <div className="flex-1">
                <p className="font-display text-xl font-bold">Emergency?</p>
                <p className="text-sm text-white/80">Call campus security or local emergency services right away.</p>
              </div>
              <a href="tel:112" className="flex items-center gap-2 rounded-full bg-hot px-5 py-3 font-semibold"><PhoneCall size={17} /> Call 112</a>
              <a href="mailto:safety@eventverse.app?subject=Incident%20report" className="rounded-full border border-hot/50 px-5 py-3 font-semibold">Report an incident</a>
            </div>
          )}

          {p.faq ? (
            <div className="mt-6 space-y-3">
              {p.sections.map(([q, a], i) => (
                <div key={q} id={slug(q)} className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-surface">
                  <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-3 p-4 text-left font-semibold">
                    {q} <ChevronDown size={18} className={`shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-4 text-white/80">{a}</motion.p>}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-line bg-surface p-5">
                <Bot size={26} className="text-neon" />
                <p className="flex-1">Still stuck? Verse knows every event and feature.</p>
                <button onClick={() => window.dispatchEvent(new Event("open-verse"))} className="rounded-full bg-gradient-to-r from-brand to-hot px-5 py-3 font-semibold">Ask Verse 🤖</button>
                <a href="mailto:support@eventverse.app" className="rounded-full border border-line px-5 py-3 font-semibold">Email support</a>
              </div>
            </div>
          ) : (
            p.sections.map(([h, body]) => (
              <section key={h} id={slug(h)} className="mt-8 scroll-mt-24">
                <h2 className="font-display text-2xl font-semibold">{h}</h2>
                <p className="mt-2 leading-relaxed text-white/80">{body}</p>
              </section>
            ))
          )}
        </article>
      </div>
    </section>
  );
}
