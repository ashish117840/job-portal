import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import JobDetails from "./pages/JobDetails";
import quantumLogo from "./assets/QuantumIT.png";

function App() {
  return (
    <BrowserRouter>
      <div className="app-bg-orb app-bg-orb-left" aria-hidden="true" />
      <div className="app-bg-orb app-bg-orb-right" aria-hidden="true" />

      <div className="app-shell">
        <header className="app-navbar panel" aria-label="Main navigation">
          <div className="brand-block">
            <img src={quantumLogo} alt="QuantumIT" className="brand-logo" />
          </div>

          <nav className="top-nav" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              Contact
            </NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/job/:id" element={<JobDetails />} />
        </Routes>

        <footer className="app-footer panel">
          <div className="footer-brand">
            <img src={quantumLogo} alt="QuantumIT" className="footer-logo" />
            <p>© 2019 - 2026, QuantumIT Pvt. Ltd. All rights reserved.</p>
          </div>

          <div className="footer-links-grid" aria-label="Footer navigation">
            <div className="footer-col">
              <h3>Company</h3>
              <a href="#">About</a>
              <a href="#">Our Mission</a>
              <a href="#">Leadership</a>
              <a href="#">Careers</a>
              <a href="#">Press & Media</a>
            </div>

            <div className="footer-col">
              <h3>Services</h3>
              <a href="#">Web Development</a>
              <a href="#">Mobile App Development</a>
              <a href="#">Cloud & DevOps</a>
              <a href="#">AI Solutions</a>
              <a href="#">UI/UX Design</a>
            </div>

            <div className="footer-col">
              <h3>Resources</h3>
              <a href="#">Documentation</a>
              <a href="#">Case Studies</a>
              <a href="#">Blog</a>
              <a href="#">Support Center</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
