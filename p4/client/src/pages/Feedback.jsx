import { useState } from "react";
import { submitFeedback } from "../api";

export default function Feedback() {
  const [form, setForm] = useState({ email: "", feedback: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitFeedback(form);
      setMsg("✅ Feedback submitted!");
    } catch {
      setMsg("❌ Error submitting feedback");
    }
  };

  return (
    <div className="page">
      <h2>Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <textarea
          placeholder="Your feedback"
          value={form.feedback}
          onChange={(e) => setForm({ ...form, feedback: e.target.value })}
        ></textarea>
        <button type="submit">Submit</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
