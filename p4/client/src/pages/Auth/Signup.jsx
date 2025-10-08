import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/Auth.css";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [phase, setPhase] = useState("enter"); // "enter" | "otp"
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const sendOtp = async (e) => {
    e.preventDefault();
    setStatus(""); 
    setLoading(true);
    try {
      const resp = await fetch("http://localhost:5000/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });

      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { error: text }; }

      if (!resp.ok) throw new Error(data.error || "Failed to send OTP");

      setLoading(false);
      setPhase("otp");
      setStatus("OTP sent to your email.");
    } catch (err) {
      setLoading(false);
      setStatus("Error sending OTP: " + err.message);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setStatus(""); 
    setLoading(true);
    try {
      const resp = await fetch("http://localhost:5000/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp }),
      });

      const data = await resp.json();
      if (!resp.ok || !data.ok) throw new Error(data.error || "Invalid OTP");

      // After OTP verification, create account
      const signupResp = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!signupResp.ok) throw new Error("Signup failed.");

      setStatus("Signup successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setLoading(false);
      setStatus("Error verifying OTP: " + err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Signup</h2>
        {status && (
          <p style={{ color: status.startsWith("Error") ? "red" : "limegreen" }}>
            {status}
          </p>
        )}

        {phase === "enter" && (
          <form onSubmit={sendOtp}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {phase === "otp" && (
          <form onSubmit={verifyOtp}>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP & Signup"}
            </button>
          </form>
        )}

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
