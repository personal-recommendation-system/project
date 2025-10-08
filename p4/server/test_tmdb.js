const axios = require("axios");

(async () => {
  try {
    const response = await axios.get("https://api.themoviedb.org/3/search/movie", {
      params: {
        api_key: process.env.TMDB_API_KEY,
        query: "Inception",
      },
    });
    console.log("✅ Success:", response.data.results.slice(0, 3));
  } catch (err) {
    console.error("❌ Test failed:", err.message);
  }
})();
