import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ComingSoon from "./pages/ComingSoon";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* Next screens from your Stitch project — build these one by one */}
          <Route path="/explore" element={<ComingSoon title="Explore" />} />
          <Route path="/clubs" element={<ComingSoon title="Campus Clubs" />} />
          <Route path="/events/:id" element={<ComingSoon title="Event Details" />} />
          <Route
            path="/tickets"
            element={<ProtectedRoute><ComingSoon title="My Tickets" /></ProtectedRoute>}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute><ComingSoon title="Profile" /></ProtectedRoute>}
          />
          <Route
            path="/create"
            element={<ProtectedRoute><ComingSoon title="Create Event" /></ProtectedRoute>}
          />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><ComingSoon title="Club Dashboard" /></ProtectedRoute>}
          />
          <Route
            path="/scanner"
            element={<ProtectedRoute><ComingSoon title="QR Check-in" /></ProtectedRoute>}
          />
          <Route path="*" element={<ComingSoon title="404 — Lost the vibe" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
