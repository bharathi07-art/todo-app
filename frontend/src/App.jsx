import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";

// ── Protected route ──────────────────────────────────────
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" />;
};

function App() {
  const [date] = useState(new Date().getFullYear());

  function handleClick() {
    document.querySelector(".sidepanel").style.animation = "slideIn 0.6s ease-in forwards";
  }

  function handleClose() {
    document.querySelector(".sidepanel").style.animation = "none";
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(".scroll-animate, .scroll-slide-left, .scroll-slide-right")
      .forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>  {/* ✅ AuthProvider wraps everything */}
        <Routes>

          {/* ── Landing page ──────────────────────────── */}
          <Route path="/" element={
            <div className="landpage">
              <nav>
                <button className="home" onClick={handleClick}>
                  <i className="fa-solid fa-desktop"></i>
                </button>
                <h1 className="tsk">Taskly</h1>
                <div className="lo">
                  <button>
                    <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
                      Login
                    </Link>
                  </button>
                  <button>
                    <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
                      Register
                    </Link>
                  </button>
                </div>
              </nav>

              <div className="hm-container scroll-animate">
                <h1>Organize your day,</h1>
                <h2>one task at a time</h2>
                <p>A clean, focused task manager to help you stay on top of everything that matters.</p>
                <button>Get Started - It's free</button>
                <div className="tsk-box scroll-slide-left">
                  <div>
                    <input type="checkbox" />
                    <p>Coding practice</p>
                    <input type="date" />
                    <li><i className="fa-solid fa-trash"></i></li>
                  </div>
                  <div>
                    <input type="checkbox" />
                    <p>Reading Books</p>
                    <input type="date" />
                    <li><i className="fa-solid fa-trash"></i></li>
                  </div>
                  <div>
                    <input type="checkbox" />
                    <p>Watch Movie</p>
                    <input type="date" />
                    <li><i className="fa-solid fa-trash"></i></li>
                  </div>
                </div>
              </div>

              <div className="features">
                <h1 className="scroll-animate">Features</h1>
                <div className="fe-btns">
                  <div className="fe-btn scroll-animate delay-1">
                    <i className="fa-solid fa-check"></i>
                    <h3>Track progress</h3>
                    <p>Mark tasks pending, in progress, or complete with one click.</p>
                  </div>
                  <div className="fe-btn scroll-animate delay-2">
                    <i className="fa-regular fa-calendar"></i>
                    <h3>Due dates</h3>
                    <p>Set deadlines and get visual cues when tasks are overdue.</p>
                  </div>
                  <div className="fe-btn scroll-animate delay-3">
                    <i className="fa-regular fa-clock"></i>
                    <h3>Priority levels</h3>
                    <p>Flag tasks as low, medium, or high priority to focus your energy.</p>
                  </div>
                </div>
              </div>

              <footer className="scroll-animate">
                <h3>&copy; {date} Taskly. All rights reserved.</h3>
              </footer>

              <div className="sidepanel">
                <h1>Taskly</h1>
                <button onClick={handleClose} className="close">
                  <i className="fa-solid fa-xmark"></i>
                </button>
                <div className="tasks">
                  <button><li>All tasks</li><span>0</span></button>
                  <button><li>Pending</li><span>0</span></button>
                  <button><li>In Progress</li><span>0</span></button>
                  <button><li>Complete</li><span>0</span></button>
                </div>
              </div>
            </div>
          } />

          {/* ── Auth pages ─────────────────────────────── */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Protected dashboard ────────────────────── */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          {/* ── Catch unknown routes ───────────────────── */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
