import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import taskRouter from "./routes/taskRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import errorHandler from "./middleware/errorHandler.js";

// ✅ BUG 1 FIXED — dotenv must be first
dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

// ── Middleware ──────────────────────────────────────────
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json()); // ✅ BUG 2 FIXED — parse request body

// ── Routes ──────────────────────────────────────────────
app.use("/api/auth", authRouter);                        // public
app.use("/api/tasks", authMiddleware, taskRouter);       // protected

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running..." });
});


// ── 404 handler ─────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── Global error handler ────────────────────────────────
app.use(errorHandler);

// ── Connect DB then start server ────────────────────────
// ✅ BUG 3 + 4 FIXED
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
});