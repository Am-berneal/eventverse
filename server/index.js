import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import eventRoutes from "./routes/events.js";
import { firebaseReady } from "./firebaseAdmin.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100 }));

app.get("/api/health", (_req, res) => res.json({ ok: true, firebase: firebaseReady }));
app.use("/api", eventRoutes);

app.listen(PORT, () => console.log(`🚀 EventVerse API running on http://localhost:${PORT}`));
