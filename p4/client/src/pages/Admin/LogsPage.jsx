import React, { useEffect, useState } from "react";
import axios from "axios";

function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await axios.get("/api/logs");
        setLogs(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch logs", err);
        setError("❌ Failed to load logs");
      }
    }
    fetchLogs();
  }, []);

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2 style={{ color: "red", textAlign: "center" }}>📝 System Logs</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {logs.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {logs.map((l, i) => (
            <li
              key={l.id || l._id || i}
              style={{
                background: "#222",
                marginBottom: "8px",
                padding: "10px",
                borderRadius: "6px",
              }}
            >
              <span style={{ color: l.level === "ERROR" ? "red" : l.level === "WARN" ? "yellow" : "lightgreen" }}>
                [{l?.level || "INFO"}]
              </span>{" "}
              {l?.time || "—"} - {l?.message || "No message"}
            </li>
          ))}
        </ul>
      ) : (
        <p>No logs available</p>
      )}
    </div>
  );
}

export default LogsPage;