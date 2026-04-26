import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function LandingPage() {
  const [year] = useState(new Date().getFullYear());
  const [sidePanelOpen, setSidePanelOpen] = useState(false);

  function handleOpen() {
    setSidePanelOpen(true);
  }

  function handleClose() {
    setSidePanelOpen(false);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    document
      .querySelectorAll(".scroll-animate, .scroll-slide-left, .scroll-slide-right")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="landpage">
      <header>
        <nav aria-label="Main navigation">
          <button className="home" onClick={handleOpen} aria-label="Open menu">
            <i className="fa-solid fa-desktop"></i>
          </button>
          <h1 className="tsk">Taskly</h1>
          <div className="lo">
            <button aria-label="Login">
              <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
                Login
              </Link>
            </button>
            <button aria-label="Register">
              <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
                Register
              </Link>
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hm-container scroll-animate" aria-label="Hero section">
          <h1>Organize your day,</h1>
          <h2>one task at a time</h2>
          <p>A clean, focused task manager to help you stay on top of everything that matters.</p>
          <button aria-label="Get started for free">Get Started - It&apos;s free</button>
          <div className="tsk-box scroll-slide-left">
            <div>
              <input type="checkbox" readOnly aria-label="Task checkbox" />
              <p>Coding practice</p>
              <input type="date" readOnly aria-label="Due date" />
              <span><i className="fa-solid fa-trash"></i></span>
            </div>
            <div>
              <input type="checkbox" readOnly aria-label="Task checkbox" />
              <p>Reading Books</p>
              <input type="date" readOnly aria-label="Due date" />
              <span><i className="fa-solid fa-trash"></i></span>
            </div>
            <div>
              <input type="checkbox" readOnly aria-label="Task checkbox" />
              <p>Watch Movie</p>
              <input type="date" readOnly aria-label="Due date" />
              <span><i className="fa-solid fa-trash"></i></span>
            </div>
          </div>
        </section>

        <section className="features" aria-label="Features">
          <h2 className="scroll-animate">Features</h2>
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
        </section>
      </main>

      <footer className="scroll-animate">
        <h3>&copy; {year} Taskly. All rights reserved.</h3>
      </footer>

      <aside
        className={`sidepanel ${sidePanelOpen ? "active" : ""}`}
        aria-label="Side panel"
      >
        <h2>Taskly</h2>
        <button onClick={handleClose} className="close" aria-label="Close menu">
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="tasks">
          <button><span>All tasks</span><span>0</span></button>
          <button><span>Pending</span><span>0</span></button>
          <button><span>In Progress</span><span>0</span></button>
          <button><span>Complete</span><span>0</span></button>
        </div>
      </aside>
    </div>
  );
}

export default LandingPage;
