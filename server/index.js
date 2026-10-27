import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import eventRoutes from "./routes/events.js";
import aiRoutes from "./routes/ai.js";
import { aiReady } from "./lib/gemini.js";
import { firebaseReady } from "./firebaseAdmin.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "200kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100 }));

app.get("/api/health", (_req, res) => res.json({ ok: true, firebase: firebaseReady, ai: aiReady() }));
app.use("/api/ai", aiRoutes);
app.use("/api", eventRoutes);

app.listen(PORT, () => console.log(`🚀 EventVerse API running on http://localhost:${PORT}`));
