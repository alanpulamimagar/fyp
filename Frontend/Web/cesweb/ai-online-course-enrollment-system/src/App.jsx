import React, { useState } from 'react';
import './App.css';
import LandingPage from './pages/LandingPage.jsx';  
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Navbar from './pages/Navbar.jsx';

function App() {
  const [step, setStep] = useState('landing');  // landing → auth → dashboard
  const [showLogin, setShowLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");
  
  const user = { name: "Alan Pulami", id: "STU-2025-001" };

  // STEP 1: Landing Page (FIRST)
  if (step === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => setStep('auth')}  // → Go to login
      />
    );
  }

  // STEP 2: Auth Pages
  if (!isAuthenticated) {
    return showLogin ? (
      <Login 
        onLogin={() => setIsAuthenticated(true)} 
        onToggle={() => setShowLogin(false)} 
      />
    ) : (
      <Signup 
        onSignup={() => setIsAuthenticated(true)} 
        onToggle={() => setShowLogin(true)} 
      />
    );
  }

  // STEP 3: Dashboard with Navbar
  return (
    <div className="app-wrapper">
      <Navbar view={currentView} setView={setCurrentView} user={user} />
      <main className="main-content">
        {/* Your dashboard views */}
        {currentView === "dashboard" && (
          <section className="page-section">
            <div className="page-header">
              <h1>Dashboard</h1>
              <p>Welcome back, {user.name}!</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;