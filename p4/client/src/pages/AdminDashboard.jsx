// src/pages/AdminDashboard.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [content, setContent] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get("/api/users");
        setUsers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Users fetch failed", err);
        setUsers([]);
      }

      try {
        const res = await axios.get("/api/content");
        setContent(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Content fetch failed", err);
        setContent([]);
      }

      try {
        const res = await axios.get("/api/analytics");
        setAnalytics(res.data && typeof res.data === "object" ? res.data : null);
      } catch (err) {
        console.error("❌ Analytics fetch failed", err);
        setAnalytics(null);
      }

      try {
        const res = await axios.get("/api/logs");
        setLogs(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Logs fetch failed", err);
        setLogs([]);
      }

      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <p style={{ color: "white" }}>⏳ Loading dashboard...</p>;

  // ✅ Safe counts
  const totalUsers = Array.isArray(users) ? users.length : 0;
  const activeUsers = Array.isArray(users)
    ? users.filter((u) => u?.status === "active").length
    : 0;

  const publishedContent = Array.isArray(content)
    ? content.filter((c) => c?.status === "published").length
    : 0;
  const draftContent = Array.isArray(content)
    ? content.filter((c) => c?.status === "draft").length
    : 0;

  const logins = analytics?.loginsThisWeek ?? 0;
  const signups = analytics?.signups ?? 0;

  const errorLogs = Array.isArray(logs)
    ? logs.filter((l) => l?.level === "ERROR").length
    : 0;
  const totalLogs = Array.isArray(logs) ? logs.length : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "4rem",
      }}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.9)",
          color: "white",
          padding: "2rem",
          borderRadius: "12px",
          maxWidth: "800px",
          width: "100%",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.6)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "red", marginBottom: "1.5rem" }}>
          ⚙ Admin Dashboard
        </h2>

        {/* Users */}
        <div
          style={{ background: "#111", padding: "1rem", borderRadius: "8px", margin: "1rem 0", cursor: "pointer" }}
          onClick={() => navigate("/admin/users")}
        >
          <div style={{ color: "violet", fontWeight: "bold" }}>👥 Users</div>
          <div style={{ color: "#bbb" }}>
            {activeUsers} active now • {totalUsers} registered
          </div>
        </div>

        {/* Content */}
        <div
          style={{ background: "#111", padding: "1rem", borderRadius: "8px", margin: "1rem 0", cursor: "pointer" }}
          onClick={() => navigate("/admin/content")}
        >
          <div style={{ color: "violet", fontWeight: "bold" }}>📚 Content</div>
          <div style={{ color: "#bbb" }}>
            {publishedContent} published • {draftContent} drafts
          </div>
        </div>

        {/* Analytics */}
        <div
          style={{ background: "#111", padding: "1rem", borderRadius: "8px", margin: "1rem 0", cursor: "pointer" }}
          onClick={() => navigate("/admin/analytics")}
        >
          <div style={{ color: "violet", fontWeight: "bold" }}>📊 Analytics</div>
          <div style={{ color: "#bbb" }}>
            {logins} logins this week • {signups} new signups
          </div>
        </div>

        {/* Logs */}
        <div
          style={{ background: "#111", padding: "1rem", borderRadius: "8px", margin: "1rem 0", cursor: "pointer" }}
          onClick={() => navigate("/admin/logs")}
        >
          <div style={{ color: "violet", fontWeight: "bold" }}>📝 System Logs</div>
          <div style={{ color: "#bbb" }}>
            {errorLogs} errors today • {totalLogs} total logs
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;