import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import "../styles.css";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.password_confirmation) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/register", form);
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed.";
      setError(msg);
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
          <p className="tagline-main">Start capturing</p>
          <p className="tagline-accent">your world.</p>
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
          <h2 className="card-title">Create account</h2>
          <p className="card-sub">Join YourNote and start writing</p>

          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="form form--register">
            {[
              {
                name: "name",
                label: "Full Name",
                type: "text",
                placeholder: "name ",
              },
              {
                name: "email",
                label: "Email",
                type: "email",
                placeholder: "you@example.com",
              },
              {
                name: "password",
                label: "Password",
                type: "password",
                placeholder: "••••••••",
              },
              {
                name: "password_confirmation",
                label: "Confirm Password",
                type: "password",
                placeholder: "••••••••",
              },
            ].map(({ name, label, type, placeholder }) => (
              <div key={name} className="field">
                <label className="label">{label}</label>
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  required
                  className="input"
                />
              </div>
            ))}

            <button type="submit" disabled={loading} className="btn">
              {loading ? "Creating account..." : "Create account →"}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
