const axios = require("axios");
require("dotenv").config();

async function testTMDB() {
  console.log("=== TMDB API Test ===");
  console.log("TMDB_API_KEY loaded:", process.env.TMDB_API_KEY ? "YES" : "NO");
  console.log("Key length:", process.env.TMDB_API_KEY ? process.env.TMDB_API_KEY.length : 0);

  if (!process.env.TMDB_API_KEY) {
    console.error("❌ TMDB_API_KEY is not set in environment variables");
    return;
  }

  try {
    console.log("Making API call to TMDB...");
    const response = await axios.get("https://api.themoviedb.org/3/search/movie", {
      params: {
        api_key: process.env.TMDB_API_KEY,
        query: "Inception",
        language: "en-US",
        include_adult: false,
      },
    });

    console.log("✅ Success! Status:", response.status);
    console.log("Found", response.data.results.length, "movies");
    if (response.data.results.length > 0) {
      console.log("First movie:", response.data.results[0].title);
      console.log("Release date:", response.data.results[0].release_date);
    } else {
      console.log("❌ No movies found in response");
    }
  } catch (error) {
    console.error("❌ API Error:");
    console.error("Status:", error.response?.status);
    console.error("Status Text:", error.response?.statusText);
    if (error.response?.status === 401) {
      console.error("❌ Invalid API key - check your TMDB_API_KEY");
    } else if (error.response?.status === 404) {
      console.error("❌ API endpoint not found");
    } else {
      console.error("Details:", error.response?.data);
    }
  }
}

testTMDB();
