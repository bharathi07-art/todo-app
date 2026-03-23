import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/register.css";
import registerImg from "../assets/register.jpg"; // ✅ renamed to avoid conflict

function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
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
    if (!formData.username || !formData.email || !formData.password) {
      return setFormError("Please fill all the fields");
    }
    if (formData.password.length < 8) {
      return setFormError("Password must be at least 8 characters");
    }

    // Call register from AuthContext
    const result = await register(formData);

    if (result.success) {
      navigate("/dashboard"); // redirect to dashboard
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div className="home-reg">
      <h1 className="taskly">Taskly</h1>
      <div className="con">

        {/* Left image side */}
        <div className="img">
          <img src={registerImg} alt="register" /> {/* ✅ renamed */}
          <div className="txt">
            <h1>Register</h1>
            <p>Create your account and start managing your tasks today.</p>
          </div>
        </div>

        {/* Right form side */}
        <div className="register">
          <h1>Register</h1>

          {/* Error message */}
          {formError && (
            <p style={{ color: "#DC2626", fontSize: "13px", marginBottom: "10px" }}>
              {formError}
            </p>
          )}

          {/* ✅ form connected to handleSubmit */}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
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
              {loading ? "Creating account..." : "Register"}
            </button>
            <hr />
            <h4 style={{ color: "black" }}>
              Already have an account?{" "}
              <Link to="/login">Login</Link> {/* ✅ using Link not <a> */}
            </h4>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;