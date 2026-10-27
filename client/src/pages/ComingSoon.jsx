import { Link } from "react-router-dom";

export default function ComingSoon({ title }) {
  return (
    <section className="hero-bg grid min-h-[70vh] place-items-center px-4 text-center">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-widest text-neon uppercase">
          ● Building now
        </p>
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-3 text-muted">This screen is next on the roadmap.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold glow-brand"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
