import React, { useState } from 'react';
import './App.css';
import Login from './Login';
import Signup from './Signup';
import Navbar from './Navbar';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  if (!isAuthenticated) {
    return (
      <div className="App">
        {showLogin ? (
          <Login onLogin={() => setIsAuthenticated(true)} onToggle={() => setShowLogin(false)} />
        ) : (
          <Signup onSignup={() => setIsAuthenticated(true)} onToggle={() => setShowLogin(true)} />
        )}
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar />
      <div className="dashboard-placeholder">
        <h1>Welcome to Dashboard!</h1>
        <p>Your course catalog, enrollments, and admin panel go here.</p>
      </div>
    </div>
  );
}

export default App;