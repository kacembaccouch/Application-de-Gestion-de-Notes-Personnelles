import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import "../styles.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/notes");
    } catch {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="auth-left">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span className="brand-name">YourNote</span>
        </div>
        <div className="tagline">
          <p className="tagline-main">Write Your thoughts,</p>
          <p className="tagline-accent">Free your mind.</p>
        </div>
        <div className="dots">
          {[...Array(12)].map((_, i) => (
            <span
              key={i}
              className="dot"
              style={{ opacity: 0.1 + (i % 4) * 0.15 }}
            >
              ✦
            </span>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className="card">
          <h2 className="card-title">Welcome back</h2>
          <p className="card-sub">Sign in to continue to your notes</p>

          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="field">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="input"
              />
            </div>

            <div className="field">
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="input"
              />
            </div>

            <button type="submit" disabled={loading} className="btn">
              {loading ? "Signing in..." : "Sign in →"}
            </button>
          </form>

          <p className="auth-footer">
            No account?{" "}
            <Link to="/register" className="auth-link">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
