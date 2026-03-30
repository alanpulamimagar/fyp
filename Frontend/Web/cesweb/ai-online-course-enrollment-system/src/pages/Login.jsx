import React, { useState } from 'react';
//
const Login = ({ onLogin, onToggle }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    onLogin();
  };

  return (
    <div className="auth-container">
      {/* Left Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="logo-circle">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" fill="#C8973A"/>
              <path d="M12 15V7m5 8l-5-3-5 3" stroke="#C8973A" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="hero-title">
            Elevate Your
            <span className="gradient-text">Learning</span>
          </h1>
          <p className="hero-subtitle">
            Join 10,000+ students discovering world-class courses
          </p>
          <div className="stats">
            <div className="stat">
              <div className="stat-number">4.9</div>
              <div>Rating</div>
            </div>
            <div className="stat">
              <div className="stat-number">10K+</div>
              <div>Students</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="form-section">
        <div className="form-card">
          <div className="form-header">
            <h2>Welcome Back</h2>
            <p>Sign in to continue your learning journey</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="your.email@domain.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
            </div>

            <button type="submit" className="submit-btn">
              Sign In
            </button>
          </form>

          <div className="toggle-link">
            Don't have an account?{' '}
            <button type="button" onClick={onToggle} className="link-btn">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;