import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import "../styles/login.css";

function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.email || !formData.password) {
      return setFormError("Please fill all the fields");
    }

    const result = await login(formData);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div className="login-container" role="main" aria-label="Login page">
      <div className="login-box">
        <h2>Login</h2>

        {formError && (
          <p role="alert" style={{ color: "#DC2626", fontSize: "13px", marginBottom: "10px" }}>
            {formError}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            aria-label="Email address"
            autoComplete="email"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            aria-label="Password"
            autoComplete="current-password"
          />
          <button type="submit" disabled={loading} aria-label="Login button">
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
