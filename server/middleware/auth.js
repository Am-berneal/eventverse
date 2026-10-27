import { adminAuth, adminDb, firebaseReady } from "../firebaseAdmin.js";

// Verifies the Firebase ID token sent as "Authorization: Bearer <token>"
export async function requireAuth(req, res, next) {
  if (!firebaseReady) return res.status(503).json({ error: "Server Firebase not configured" });

  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) return res.status(401).json({ error: "Please log in first" });

  try {
    req.user = await adminAuth.verifyIdToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Session expired — log in again" });
  }
}

// Only club admins may create events or scan tickets
export async function requireClubAdmin(req, res, next) {
  const snap = await adminDb.collection("users").doc(req.user.uid).get();
  if (snap.data()?.role !== "clubAdmin") {
    return res.status(403).json({ error: "Club admins only" });
  }
  next();
}
