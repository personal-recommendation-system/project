/* eslint-disable no-undef */
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// ===== Import Routes =====
const authRoutes = require("./routes/auth");               // Auth (login/signup)
const userRoutes = require("./routes/userRoutes");         // ✅ Preferences moved here
const recommendationRoutes = require("./routes/recommendations");
const feedbackRoutes = require("./routes/feedbackRoutes");
const moodRoutes = require("./routes/moodRoutes");
const groupSyncRoutes = require("./routes/groupsyncRoutes");
const chatRoutes = require("./routes/chatRoutes");
const adminRoutes = require("./routes/adminRoutes");
const tmdbRoutes = require("./routes/tmdbRoutes");

// ===== Import Middlewares =====
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

/* =====================================================
   OTP SUPPORT FOR SIGNUP — Simple Email Verification
   ===================================================== */
const nodemailer = require("nodemailer");

// ✅ Do NOT redeclare express or app here

// Config from .env
const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587;
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const OTP_EXPIRY_SECONDS = process.env.OTP_EXPIRY_SECONDS
  ? Number(process.env.OTP_EXPIRY_SECONDS)
  : 300;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465, // true for 465, false for others
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

// In-memory OTP store
const otpStore = new Map();

function generateOtp(digits = 6) {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return String(Math.floor(Math.random() * (max - min + 1) + min));
}

async function sendMail(to, subject, text) {
  await transporter.sendMail({
    from: SMTP_USER,
    to,
    subject,
    text,
  });
}

// ===== Send OTP =====
app.post("/api/send-otp", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });

    const otp = generateOtp(6);
    const expiresAt = Date.now() + OTP_EXPIRY_SECONDS * 1000;

    // Clean previous OTP if exists
    if (otpStore.has(email)) clearTimeout(otpStore.get(email).timeoutHandle);

    const timeoutHandle = setTimeout(() => otpStore.delete(email), OTP_EXPIRY_SECONDS * 1000);
    otpStore.set(email, { otp, expiresAt, timeoutHandle });

    await sendMail(
      email,
      "Your signup OTP",
      `Your OTP is: ${otp}\nIt expires in ${Math.floor(
        OTP_EXPIRY_SECONDS / 60
      )} minutes.`
    );

    return res.json({ ok: true, message: "OTP sent to email" });
  } catch (err) {
    console.error("send-otp error", err);
    return res.status(500).json({ error: "Failed to send OTP" });
  }
});

// ===== Verify OTP =====
app.post("/api/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ error: "Email and otp required" });

  const record = otpStore.get(email);
  if (!record)
    return res.status(400).json({ ok: false, error: "No OTP requested or expired" });

  if (Date.now() > record.expiresAt) {
    otpStore.delete(email);
    return res.status(400).json({ ok: false, error: "OTP expired" });
  }

  if (record.otp !== String(otp).trim())
    return res.status(400).json({ ok: false, error: "Invalid OTP" });

  clearTimeout(record.timeoutHandle);
  otpStore.delete(email);

  return res.json({ ok: true, message: "OTP verified" });
});

/* ===================================================== */

// ===== API Routes =====
app.use("/api/auth", authRoutes);                // signup, login
app.use("/api/users", userRoutes);               // ✅ preferences route
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/groupsync", groupSyncRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/admin", adminRoutes);              // admin-only routes
app.use("/api/tmdb", tmdbRoutes);                // TMDB API proxy

// ===== Error Handling Middleware =====
app.use(errorHandler);

// ===== MongoDB Connection =====
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("❌ Missing MONGO_URI/MONGODB_URI in .env");
} else {
  mongoose
    .connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));
}

// ===== Server Listener =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
