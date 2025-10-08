const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: false },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },

  // ✅ Wrap preferences in a nested object
  preferences: {
    genres: { type: [String], default: [] },
    era: { type: String, default: "" },
    favorites: { type: [String], default: [] },
  },
});

module.exports = mongoose.model("User", userSchema);
