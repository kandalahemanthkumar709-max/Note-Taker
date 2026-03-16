// src/pages/Welcome.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Welcome.css';

function Welcome() {
  return (
    <div className="welcome-container">
      <div className="welcome-hero">
        <h1 className="welcome-title">
          <span className="welcome-gradient-text">Welcome</span> to the App
        </h1>
        <p className="welcome-subtitle">
          Experience the next generation of our application. 
          Beautifully designed, highly responsive, and built for you.
        </p>
        <div className="welcome-cta-group">
          <Link to="/register" className="welcome-btn welcome-btn-primary">Get Started</Link>
          <Link to="/login" className="welcome-btn welcome-btn-secondary">Log In</Link>
        </div>
      </div>
      
      <div className="welcome-features">
        <div className="welcome-feature-card">
          <div className="feature-icon">🚀</div>
          <h3>Fast & Secure</h3>
          <p>Built with performance and security in mind.</p>
        </div>
        <div className="welcome-feature-card">
          <div className="feature-icon">✨</div>
          <h3>Beautiful Design</h3>
          <p>A stunning interface that's easy on the eyes.</p>
        </div>
        <div className="welcome-feature-card">
          <div className="feature-icon">📱</div>
          <h3>Responsive</h3>
          <p>Looks great on any device, anywhere you go.</p>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
