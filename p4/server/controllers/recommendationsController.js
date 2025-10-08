// controllers/recommendationsController.js
const axios = require("axios");
const User = require("../models/User");
const Recommendation = require("../models/Recommendation");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// ✅ Initialize Gemini with the correct API version (v1)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
genAI.apiEndpoint = "https://generativelanguage.googleapis.com/v1"; // 🔧 FIX: force v1 endpoint

// Generate new recommendations
exports.getRecommendations = async (req, res) => {
  try {
    const email = req.params.email;
    console.log("📩 Email received:", email);

    // 1️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      console.error("❌ User not found in DB");
      return res.status(404).json({ message: "User not found" });
    }
    console.log("✅ User found:", user);

    // 2️⃣ Gemini → generate movie names
    let movieNames = [];
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // ✅ correct model name

      const preferences = user.preferences || {};
      const prefGenres = Array.isArray(preferences.genres)
        ? preferences.genres.join(", ")
        : "";
      const prefEra =
        typeof preferences.era === "string" && preferences.era.trim()
          ? preferences.era
          : "";
      const prefFavorites = Array.isArray(preferences.favorites)
        ? preferences.favorites.join(", ")
        : "";

      const prompt = `Suggest 5 popular movies based on these preferences:
      Genres: ${prefGenres || "any genre"}
      Era: ${prefEra || "any time period"}
      Favorites: ${prefFavorites || "no specific favorites"}
      Return only a list of movie names, one per line (no numbering or extra text).`;

      console.log("🧠 Gemini prompt:", prompt);

      const geminiRes = await model.generateContent(prompt);
      const text = geminiRes.response.text();
      console.log("✅ Gemini text:", text);

      movieNames = text
        .split("\n")
        .map((m) => m.replace(/^\d+[\.\)]?\s*/, "").trim())
        .filter(Boolean);
      console.log("🎬 Extracted names:", movieNames);
    } catch (err) {
      console.error("❌ Gemini error:", err.message);
    }

    if (movieNames.length === 0) {
      console.warn("⚠️ No movie names, using fallback.");
      movieNames = ["Inception", "Interstellar", "Titanic"];
    }

    // 3️⃣ OMDb → fetch movie details
    let movieData = [];
    for (let name of movieNames) {
      try {
        console.log("🔎 OMDb search:", name);
        const omdbRes = await axios.get("http://www.omdbapi.com/", {
          params: { apikey: process.env.OMDB_API_KEY, t: name },
        });
        console.log("📦 OMDb raw:", omdbRes.data);

        if (omdbRes.data && omdbRes.data.Response !== "False") {
          movieData.push({
            title: omdbRes.data.Title,
            year: omdbRes.data.Year,
            poster: omdbRes.data.Poster,
            genres: omdbRes.data.Genre ? omdbRes.data.Genre.split(", ") : [],
            overview: omdbRes.data.Plot,
          });
        } else {
          console.warn("⚠️ OMDb no result for:", name);
        }
      } catch (err) {
        console.error(`❌ OMDb fetch error for ${name}:`, err.message);
      }
    }

    if (movieData.length === 0) {
      console.warn("⚠️ No OMDb results, sending fallback.");
      movieData = [
        {
          title: "Fallback Movie",
          year: "2020",
          poster: "https://via.placeholder.com/200x300.png",
          genres: ["Drama"],
          overview: "Fallback data due to API failure.",
        },
      ];
    }

    // 4️⃣ Save to MongoDB history
    await Recommendation.create({
      email,
      movies: movieData,
      createdAt: new Date(),
    });

    // 5️⃣ Send response
    res.json({
      message: "✅ Recommendations fetched",
      recommendations: movieData,
    });
  } catch (err) {
    console.error("❌ OUTER ERROR:", err);
    res.status(500).json({ message: "Error fetching recommendations" });
  }
};

// ✅ Fetch past recommendation history
exports.getHistory = async (req, res) => {
  try {
    const email = req.params.email;
    console.log("📩 Fetching history for:", email);

    const history = await Recommendation.find({ email })
      .sort({ createdAt: -1 })
      .limit(5);

    if (!history.length) {
      return res.status(404).json({ message: "No history found" });
    }

    res.json({
      message: "✅ History fetched",
      history,
    });
  } catch (err) {
    console.error("❌ History fetch error:", err);
    res.status(500).json({ message: "Error fetching history" });
  }
};
