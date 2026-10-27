import { Router } from "express";
import { randomUUID } from "node:crypto";
import { adminDb, FieldValue } from "../firebaseAdmin.js";
import { requireAuth, requireClubAdmin } from "../middleware/auth.js";

const router = Router();

/**
 * POST /api/events/:id/rsvp
 * Creates a ticket inside a transaction so capacity can never be exceeded,
 * even if 100 students tap "RSVP" at the same second.
 */
router.post("/events/:id/rsvp", requireAuth, async (req, res) => {
  const eventRef = adminDb.collection("events").doc(req.params.id);
  const ticketId = `EV-${randomUUID().slice(0, 8).toUpperCase()}`;
  const ticketRef = adminDb.collection("tickets").doc(ticketId);
  const dupeQuery = adminDb
    .collection("tickets")
    .where("eventId", "==", req.params.id)
    .where("userId", "==", req.user.uid)
    .limit(1);

  try {
    const ticket = await adminDb.runTransaction(async (tx) => {
      const [eventSnap, dupes] = await Promise.all([tx.get(eventRef), tx.get(dupeQuery)]);
      if (!eventSnap.exists) throw { status: 404, message: "Event not found" };
      if (!dupes.empty) throw { status: 409, message: "You already have a ticket", ticketId: dupes.docs[0].id };

      const event = eventSnap.data();
      if (event.rsvpCount >= event.capacity) throw { status: 409, message: "Sold out 😢" };

      const data = {
        eventId: eventRef.id,
        eventTitle: event.title,
        userId: req.user.uid,
        userName: req.user.name || req.user.email,
        status: "valid", // valid → used
        createdAt: FieldValue.serverTimestamp(),
      };
      tx.set(ticketRef, data);
      tx.update(eventRef, { rsvpCount: FieldValue.increment(1) });
      return { id: ticketId, ...data };
    });

    res.status(201).json({ ticket });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "RSVP failed", ticketId: err.ticketId });
  }
});

/**
 * POST /api/checkin   body: { ticketId, eventId }
 * Club admin scans a QR code at the door.
 */
router.post("/checkin", requireAuth, requireClubAdmin, async (req, res) => {
  const { ticketId, eventId } = req.body;
  if (!ticketId || !eventId) return res.status(400).json({ error: "ticketId and eventId required" });

  const ticketRef = adminDb.collection("tickets").doc(ticketId);

  try {
    const result = await adminDb.runTransaction(async (tx) => {
      const snap = await tx.get(ticketRef);
      if (!snap.exists) throw { status: 404, message: "Invalid ticket" };
      const t = snap.data();
      if (t.eventId !== eventId) throw { status: 400, message: "Ticket is for a different event" };
      if (t.status === "used") throw { status: 409, message: "Ticket already used" };

      tx.update(ticketRef, { status: "used", checkedInAt: FieldValue.serverTimestamp() });
      tx.update(adminDb.collection("events").doc(eventId), { checkedInCount: FieldValue.increment(1) });
      return { userName: t.userName };
    });

    res.json({ ok: true, message: `Checked in — ${result.userName}` });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Check-in failed" });
  }
});

/**
 * POST /api/events   (club admins)
 * body: { title, category, description, startsAt, venue, capacity, price, posterUrl }
 */
router.post("/events", requireAuth, requireClubAdmin, async (req, res) => {
  const { title, category, description, startsAt, venue, capacity, price = 0, posterUrl } = req.body;
  if (!title || !startsAt || !venue || !capacity) {
    return res.status(400).json({ error: "title, startsAt, venue and capacity are required" });
  }

  const ref = await adminDb.collection("events").add({
    title,
    category: category || "social",
    description: description || "",
    startsAt: new Date(startsAt),
    venue,
    capacity: Number(capacity),
    price: Number(price),
    posterUrl: posterUrl || null,
    clubAdminId: req.user.uid,
    rsvpCount: 0,
    checkedInCount: 0,
    createdAt: FieldValue.serverTimestamp(),
  });

  res.status(201).json({ id: ref.id });
});

export default router;
