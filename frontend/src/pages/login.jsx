import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email:    "",
    password: "",
  });

  const [formError, setFormError] = useState("");

  // ── Handle input change ──────────────────────────────
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ── Handle form submit ───────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Frontend validation
    if (!formData.email || !formData.password) {
      return setFormError("Please fill all the fields");
    }

    // Call login from AuthContext
    const result = await login(formData);

    if (result.success) {
      navigate("/dashboard"); // redirect to dashboard
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div className="container">
      <div className="login">
        <h2>Login</h2>

        {/* Error message */}
        {formError && (
          <p style={{ color: "#DC2626", fontSize: "13px", marginBottom: "10px" }}>
            {formError}
          </p>
        )}

        {/* ✅ form connected to handleSubmit */}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <hr />
          <h4>
            Create a new account?{" "}
            <Link to="/register">Register</Link>
          </h4>
        </form>
      </div>
    </div>
  );
}

export default Login;