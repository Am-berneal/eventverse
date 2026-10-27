import { Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Explore from "./pages/Explore";
import EventDetails from "./pages/EventDetails";
import TicketSuccess from "./pages/TicketSuccess";
import MyTickets from "./pages/MyTickets";
import Clubs from "./pages/Clubs";
import ClubProfile from "./pages/ClubProfile";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import Scanner from "./pages/Scanner";
import Profile from "./pages/Profile";
import ComingSoon from "./pages/ComingSoon";
import Wrapped from "./pages/Wrapped";
import AskVerse from "./components/AskVerse";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Badges from "./pages/Badges";
import WhosGoing from "./pages/WhosGoing";
import Info from "./pages/Info";
import Saved from "./pages/Saved";
import PublicProfile from "./pages/PublicProfile";
import LiveOps from "./pages/LiveOps";
import Safety from "./pages/Safety";

// Scroll to top on every page change
function ScrollTop() {
  const { pathname } = useLocation();
  // Layout effect runs before paint, so the new page never flashes at the old scroll spot
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  return null;
}

const Private = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;
const Admin = ({ children }) => <ProtectedRoute adminOnly>{children}</ProtectedRoute>;

export default function App() {
  const { pathname } = useLocation();
  const fullBleed = pathname === "/scanner" || pathname === "/wrapped"; // scanner hides the footer

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollTop />
      <Navbar />
      <main className="flex-1 pb-28 md:pb-0">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/going" element={<WhosGoing />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/clubs/:id" element={<ClubProfile />} />
          <Route path="/u/:handle" element={<PublicProfile />} />
          <Route path="/safety" element={<Safety />} />

          <Route path="/tickets" element={<Private><MyTickets /></Private>} />
          <Route path="/tickets/:ticketId" element={<Private><TicketSuccess /></Private>} />
          <Route path="/profile" element={<Private><Profile /></Private>} />
          <Route path="/wrapped" element={<Private><Wrapped /></Private>} />
          <Route path="/notifications" element={<Private><Notifications /></Private>} />
          <Route path="/settings" element={<Private><Settings /></Private>} />
          <Route path="/badges" element={<Private><Badges /></Private>} />
          <Route path="/saved" element={<Private><Saved /></Private>} />

          {/* Club admin */}
          <Route path="/dashboard" element={<Admin><Dashboard /></Admin>} />
          <Route path="/create" element={<Admin><CreateEvent /></Admin>} />
          <Route path="/scanner" element={<Admin><Scanner /></Admin>} />
          <Route path="/dashboard/live/:id" element={<Admin><LiveOps /></Admin>} />

          {/* Privacy, Terms, Conduct, Safety, Help */}
          <Route path="/:page" element={<Info />} />
          <Route path="*" element={<ComingSoon title="404 — Lost the vibe" />} />
        </Routes>
      </main>
      {!fullBleed && (
        <div className="hidden md:block">
          <Footer />
        </div>
      )}
      <BottomNav />
      {pathname !== "/wrapped" && <AskVerse />}
    </div>
  );
}
