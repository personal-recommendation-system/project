const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middlewares/auth");

// ✅ Save or update preferences
router.post("/preferences/:email", auth, async (req, res) => {
  try {
    let { genres, era, favorites } = req.body;
    const { email } = req.params;

    // 🧠 Normalize fields
    if (typeof genres === "string") {
      genres = genres.split(",").map((g) => g.trim()).filter(Boolean);
    }
    if (!Array.isArray(genres)) genres = [];

    if (typeof favorites === "string") {
      favorites = favorites.split(",").map((f) => f.trim()).filter(Boolean);
    }
    if (!Array.isArray(favorites)) favorites = [];

    era = era || "Any";

    // 🛠 Update or create user preferences
    const user = await User.findOneAndUpdate(
      { email },
      { genres, era, favorites },
      { new: true }
    ).select("email genres era favorites role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("✅ Preferences updated for:", email);
    return res.json({ success: true, data: user });
  } catch (err) {
    console.error("❌ Error saving preferences:", err);
    return res.status(500).json({
      success: false,
      message: "Error saving preferences",
    });
  }
});

// ✅ Get preferences by email
router.get("/preferences/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }).select(
      "email genres era favorites role"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({ success: true, data: user });
  } catch (err) {
    console.error("❌ Error fetching preferences:", err);
    return res.status(500).json({
      success: false,
      message: "Error fetching preferences",
    });
  }
});

module.exports = router;
