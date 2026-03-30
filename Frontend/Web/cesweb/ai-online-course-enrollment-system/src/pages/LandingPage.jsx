import React from 'react';
import './Auth.css';

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="landing-container">
      {/* Background Pattern */}
      <div className="landing-bg"></div>
      
      {/* Main Hero */}
      <div className="landing-hero">
        <div className="landing-content">
          <div className="logo-circle-large">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" fill="#C8973A"/>
              <path d="M12 15V7m5 8l-5-3-5 3" stroke="#C8973A" strokeWidth="2"/>
            </svg>
          </div>
          
          <h1 className="landing-title">
            Elevate Your
            <span className="gradient-text">Learning</span>
            <br />
            Journey
          </h1>
          
          <p className="landing-subtitle">
            Join 10,000+ students discovering world-class courses, 
            expert instructors, and academic excellence.
          </p>
          
          <div className="landing-stats">
            <div className="stat-item">
              <div className="stat-number">4.9</div>
              <div>★ Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div>Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div>Courses</div>
            </div>
          </div>
          
          <div className="landing-buttons">
            <button className="cta-primary" onClick={onGetStarted}>
              Get Started Free
            </button>
            <button className="cta-secondary">
              Watch Demo
            </button>
          </div>
        </div>
        
        {/* Features */}
        <div className="features-grid">
          <div className="feature">
            <div className="feature-icon">📚</div>
            <h3>Expert Courses</h3>
            <p>Learn from industry leaders</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🎯</div>
            <h3>Track Progress</h3>
            <p>Academic analytics included</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🔒</div>
            <h3>Secure Enrollment</h3>
            <p>Safe & reliable platform</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;