require("dotenv").config();

async function testTMDB() {
  console.log("=== TMDB API Test with fetch ===");
  console.log("TMDB_API_KEY loaded:", process.env.TMDB_API_KEY ? "YES" : "NO");

  if (!process.env.TMDB_API_KEY) {
    console.error("❌ TMDB_API_KEY is not set");
    return;
  }

  const url = `https://api.themoviedb.org/3/search/movie?api_key=${process.env.TMDB_API_KEY}&query=Inception&language=en-US&include_adult=false`;

  try {
    console.log("Making fetch request to:", url.replace(process.env.TMDB_API_KEY, "[API_KEY]"));
    const response = await fetch(url);

    console.log("Response status:", response.status);
    console.log("Response ok:", response.ok);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ HTTP Error:", response.status, response.statusText);
      console.error("Error body:", errorText);
      return;
    }

    const data = await response.json();
    console.log("✅ Success! Found", data.results?.length || 0, "movies");

    if (data.results && data.results.length > 0) {
      console.log("First movie:", data.results[0].title);
    }

  } catch (error) {
    console.error("❌ Fetch error:", error.message);
    console.error("Error type:", error.constructor.name);
  }
}

testTMDB();
