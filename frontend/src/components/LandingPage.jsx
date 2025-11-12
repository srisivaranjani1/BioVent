

import React from "react";
import { Link } from "react-router-dom";
import "../styles/landing.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* Header */}
      <header className="landing-header">
        <h1 className="logo">BioVent</h1>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="#features">Features</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>BioVent – Smart Gas Detection & Ventilation</h2>
        <p>
          Ensure a safer environment with real-time biomass gas detection 
          and automated ventilation systems.
        </p>
        <div>
          <Link to="/signup" className="cta-button">Get Started</Link>
          <Link to="#features" className="cta-button">Learn More</Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="feature-card">
          <h3>Real-Time Detection</h3>
          <p>Continuously monitors biomass gas levels with precision sensors.</p>
        </div>
        <div className="feature-card">
          <h3>Smart Ventilation</h3>
          <p>Automatically activates ventilation when unsafe gas levels are detected.</p>
        </div>
        <div className="feature-card">
          <h3> Live Dashboard</h3>
          <p>Track gas levels and ventilation status in real-time from anywhere.</p>
        </div>
        <div className="feature-card">
          <h3>Mobile & Web Alerts</h3>
          <p>Receive instant notifications to keep you informed anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p> {new Date().getFullYear()} BioVent | Built for Safer Environments</p>
      </footer>
    </div>
  );
};

export default LandingPage;
