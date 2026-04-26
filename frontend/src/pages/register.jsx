import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import "../styles/register.css";
import registerImg from "../assets/register.jpg";

function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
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

    if (!formData.username || !formData.email || !formData.password) {
      return setFormError("Please fill all the fields");
    }

    if (formData.password.length < 8) {
      return setFormError("Password must be at least 8 characters");
    }

    const result = await register(formData);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div className="home-reg" role="main" aria-label="Register page">
      <h1 className="taskly">Taskly</h1>

      <div className="con">
        {/* Image Section */}
        <div className="img">
          <img
            src={registerImg}
            alt="Person organizing tasks"
            loading="lazy"
          />
          <div className="txt">
            <h2>Register</h2>
            <p>
              Create your account and start managing your tasks today.
            </p>
          </div>
        </div>

        {/* Register Form */}
        <div className="register">
          <h2>Register</h2>

          {formError && (
            <p
              role="alert"
              style={{
                color: "#DC2626",
                fontSize: "13px",
                marginBottom: "10px",
              }}
            >
              {formError}
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
              aria-label="Username"
              autoComplete="username"
            />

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
              autoComplete="new-password"
            />

            <button
              type="submit"
              disabled={loading}
              aria-label="Register button"
            >
              {loading ? "Creating account..." : "Register"}
            </button>

            <hr />

            <h4 style={{ color: "black" }}>
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </h4>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;