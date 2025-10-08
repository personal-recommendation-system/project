import React, { useEffect, useState } from "react";
import axios from "axios";

function ContentPage() {
  const [content, setContent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await axios.get("/api/content");
        setContent(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch content", err);
        setError("❌ Failed to load content");
      }
    }
    fetchContent();
  }, []);

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2 style={{ color: "red", textAlign: "center" }}>📚 All Content</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {content.length > 0 ? (
        <table style={{ width: "100%", background: "#222", marginTop: "1rem" }}>
          <thead>
            <tr style={{ background: "#333" }}>
              <th>Title</th><th>Author</th><th>Status</th><th>Views</th>
            </tr>
          </thead>
          <tbody>
            {content.map((c, i) => (
              <tr key={c.id || c._id || i}>
                <td>{c?.title || "—"}</td>
                <td>{c?.author || "—"}</td>
                <td>{c?.status || "—"}</td>
                <td>{c?.views ?? "0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No content found</p>
      )}
    </div>
  );
}

export default ContentPage;