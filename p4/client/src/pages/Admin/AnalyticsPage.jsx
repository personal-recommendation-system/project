import React, { useEffect, useState } from "react";
import axios from "axios";

function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await axios.get("/api/analytics");
        setAnalytics(res.data || null);
      } catch (err) {
        console.error("Failed to fetch analytics", err);
        setError("❌ Failed to load analytics");
      }
    }
    fetchAnalytics();
  }, []);

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2 style={{ color: "red", textAlign: "center" }}>📊 Analytics</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {analytics ? (
        <pre style={{ background: "#222", padding: "1rem", borderRadius: "6px" }}>
          {typeof analytics === "object"
            ? JSON.stringify(analytics, null, 2)
            : String(analytics)}
        </pre>
      ) : (
        <p>No analytics data</p>
      )}
    </div>
  );
}

export default AnalyticsPage;