const https = require("https");

console.log("=== Network Connectivity Test ===");

const options = {
  hostname: "api.themoviedb.org",
  path: "/3/search/movie?api_key=test&query=test",
  method: "GET",
  headers: { "Content-Type": "application/json" },
};

console.log("Testing HTTPS connection to TMDB...");

const req = https.request(options, (res) => {
  console.log("✅ HTTPS connection successful");
  console.log("Status:", res.statusCode);
  console.log("Headers:", res.headers);

  res.on("data", (chunk) => {
    console.log("Received data chunk");
  });

  res.on("end", () => {
    console.log("Response ended");
  });
});

req.on("error", (err) => {
  console.error("❌ HTTPS connection failed:", err.message);
  console.error("Error code:", err.code);
});

req.setTimeout(10000, () => {
  console.error("❌ Request timeout");
  req.destroy();
});

req.end();
