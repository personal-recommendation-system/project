const User = require("../models/User");
const axios = require("axios");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.getRecommendations = async (email) => {
  // 1️⃣ Fetch user safely
  const user = await User.findOne({ email });
  if (!user) throw new Error("USER_NOT_FOUND");

  // 2️⃣ Safely normalize user data to prevent .join() errors
  const safeJoin = (value, fallback) => {
    if (Array.isArray(value) && value.length > 0) {
      return value.join(", ");
    }
    if (typeof value === "string" && value.trim()) {
      return value;
    }
    return fallback;
  };

  const genres = safeJoin(user.genres, "any genre");
  const favorites = safeJoin(user.favorites, "no specific favorites");
  const era = user.era || "any time period";

  console.log("🎯 Gemini Prompt Data:", { genres, era, favorites });

  // 3️⃣ Build prompt
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = `
Suggest 5 popular movies based on these preferences:
Genres: ${genres}
Era: ${era}
Favorite movies: ${favorites}
Return only a list of movie names, one per line, no numbering or extra text.
`;

  // 4️⃣ Call Gemini safely
  let text = "";
  try {
    const geminiRes = await model.generateContent(prompt);
    text = geminiRes.response.text();
  } catch (err) {
    console.error("❌ Gemini API error:", err?.message || err);
    return [];
  }

  // 5️⃣ Parse movie names safely
  const movieNames = text
    ?.split("\n")
    ?.map((m) => m.replace(/^\d+[\.\)]?\s*/, "").trim())
    ?.filter(Boolean) || [];

  if (!movieNames.length) {
    console.warn("⚠️ No movie names returned by Gemini, using fallback.");
    return [];
  }

  console.log("🎬 Gemini Suggested Movies:", movieNames);

  // 6️⃣ Fetch details from TMDb
  const movieData = await Promise.allSettled(
    movieNames.map(async (name) => {
      try {
        const searchRes = await axios.get(
          "https://api.themoviedb.org/3/search/movie",
          {
            params: { api_key: process.env.TMDB_API_KEY, query: name },
          }
        );
        return searchRes.data.results[0] || null;
      } catch (err) {
        console.error(`❌ TMDB fetch failed for ${name}:`, err.message);
        return null;
      }
    })
  );

  // 7️⃣ Filter successful results
  return movieData
    .filter((res) => res.status === "fulfilled" && res.value)
    .map((res) => res.value);
};
