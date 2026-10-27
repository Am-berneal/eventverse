import { Link, useLocation } from "react-router-dom";
import Redirect from "./Redirect";
import { ShieldUser } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Splash() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-neon" aria-label="Loading" />
    </div>
  );
}

// Must be logged in. Pass adminOnly to also require the club-admin role.
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <Splash />;
  if (!user) return <Redirect to="/login" state={{ from: location }} replace />;

  if (adminOnly && !isAdmin) {
    return (
      <section className="hero-bg grid min-h-[70vh] place-items-center px-4 text-center">
        <div className="max-w-sm">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand/20 text-brand-soft">
            <ShieldUser size={30} />
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold">Club admins only</h1>
          <p className="mt-2 text-muted">
            This area is for club organizers. Log in with a Club Admin account to host events and scan tickets.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/home" className="rounded-full bg-surface-2 px-5 py-3 font-semibold">Back home</Link>
            <Link to="/login" state={{ role: "clubAdmin", from: location }} className="rounded-full bg-brand px-5 py-3 font-semibold glow-brand">
              Switch account
            </Link>
          </div>
        </div>
      </section>
    );
  }
  return children;
}
