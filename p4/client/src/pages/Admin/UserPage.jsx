import React, { useEffect, useState } from "react";
import axios from "axios";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("/api/users");
        setUsers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch users", err);
        setError("❌ Failed to load users");
      }
    }
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2 style={{ color: "red", textAlign: "center" }}>👥 All Users</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {users.length > 0 ? (
        <table style={{ width: "100%", background: "#222", marginTop: "1rem" }}>
          <thead>
            <tr style={{ background: "#333" }}>
              <th>Name</th><th>Email</th><th>Role</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id || u._id || i}>
                <td>{u?.name || "—"}</td>
                <td>{u?.email || "—"}</td>
                <td>{u?.role || "—"}</td>
                <td>{u?.status || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No users found</p>
      )}
    </div>
  );
}

export default UsersPage;