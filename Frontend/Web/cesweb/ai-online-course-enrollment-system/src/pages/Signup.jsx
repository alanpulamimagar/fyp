import React, { useState } from 'react';
import './Auth.css';

const Signup = ({ onSignup, onToggle }) => {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate signup
    onSignup();
  };

  return (
    <div className="auth-container">
      {/* Same Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="logo-circle">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" fill="#C8973A"/>
              <path d="M12 15V7m5 8l-5-3-5 3" stroke="#C8973A" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="hero-title">
            Join <span className="gradient-text">EduEnroll</span>
          </h1>
          <p className="hero-subtitle">
            Create your account and start learning today
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="form-section">
        <div className="form-card">
          <div className="form-header">
            <h2>Create Account</h2>
            <p>Start your academic journey with us</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label>Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            
            <div className="input-group">
              <label>Student ID</label>
              <input
                name="studentId"
                type="text"
                placeholder="STU-2025-001"
                value={formData.studentId}
                onChange={handleChange}
              />
            </div>
            
            <div className="input-group">
              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="your.email@domain.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="submit-btn">
              Create Account
            </button>
          </form>

          <div className="toggle-link">
            Already have an account?{' '}
            <button type="button" onClick={onToggle} className="link-btn">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;