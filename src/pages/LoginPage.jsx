import React, { useState, useEffect } from 'react';
import { 
  FiZap, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiX, 
  FiLogOut, 
  FiTrendingUp, 
  FiActivity,
  FiArrowRight
} from 'react-icons/fi';
import ThemeToggle from '../components/ThemeToggle';
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  // Theme state: default to system preference or localStorage
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  // User state (authenticated mock user)
  const [user, setUser] = useState(null);

  // Alert banner state
  const [alert, setAlert] = useState(null);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Auto-dismiss alert after 4 seconds
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => {
        setAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAuthStart = () => {
    setAlert(null); // Clear previous alerts
  };

  const handleAuthSuccess = (userInfo) => {
    setUser(userInfo);
    setAlert({
      type: 'success',
      title: 'Authentication Successful',
      message: `Welcome back to the dashboard, ${userInfo.email}!`,
    });
  };

  const handleAuthError = (errorMsg) => {
    setAlert({
      type: 'error',
      title: 'Sign In Failed',
      message: errorMsg,
    });
  };

  const handleLogout = () => {
    setUser(null);
    setAlert({
      type: 'success',
      title: 'Logged Out',
      message: 'You have been successfully logged out.',
    });
  };

  return (
    <div className="page-wrapper">
      {/* Animated Glowing Orbs Background */}
      <div className="bg-decorations">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Floating Alert Notifications */}
      {alert && (
        <div className="alert-overlay" role="alert">
          <div className={`alert-card alert-${alert.type}`}>
            <span className="alert-icon">
              {alert.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
            </span>
            <div className="alert-content">
              <div className="alert-title">{alert.title}</div>
              <div className="alert-msg">{alert.message}</div>
            </div>
            <button 
              className="alert-close" 
              onClick={() => setAlert(null)}
              aria-label="Close notification"
            >
              <FiX />
            </button>
          </div>
        </div>
      )}

      <div className="login-container">
        {/* Left Form Panel */}
        <section className="form-panel">
          <header className="form-panel-header">
            <div className="brand-logo">
              <span className="brand-icon">
                <FiZap />
              </span>
              <span>AetherSaaS</span>
            </div>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </header>

          <main className="form-card">
            {!user ? (
              <>
                <h1 className="form-title">Welcome back</h1>
                <p className="form-subtitle">Enter your credentials to access your account</p>
                <LoginForm 
                  onAuthStart={handleAuthStart}
                  onAuthSuccess={handleAuthSuccess}
                  onAuthError={handleAuthError}
                />
                <div className="form-footer">
                  Don't have an account? <a href="#signup" className="form-footer-link" onClick={(e) => { e.preventDefault(); alert('Registration is disabled for this demo.'); }}>Sign up</a>
                </div>
              </>
            ) : (
              <div className="welcome-container">
                <div className="welcome-icon-wrapper">
                  <FiCheckCircle />
                </div>
                <h2 className="welcome-title">Welcome Back!</h2>
                <p className="welcome-text">
                  You are successfully authenticated as <span className="welcome-email">{user.email}</span>.
                </p>
                
                {/* Mock quick actions for logged in user */}
                <div style={{ width: '100%', marginBottom: '24px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '10px', fontSize: '0.85rem' }}>
                    <span>Launch Control Console</span>
                    <FiArrowRight style={{ color: 'var(--accent-primary)' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                    <span>View API Documentation</span>
                    <FiArrowRight style={{ color: 'var(--accent-primary)' }} />
                  </div>
                </div>

                <button 
                  onClick={handleLogout}
                  className="btn btn-primary"
                  style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
                >
                  <FiLogOut /> Log Out
                </button>
              </div>
            )}
          </main>
        </section>

        {/* Right Promotional Panel */}
        <section className="promo-panel">
          <div className="promo-content">
            <span className="promo-badge">Now in Public Beta</span>
            <h2 className="promo-title">
              Supercharge your <span>development flow</span> with AetherSaaS.
            </h2>
            <p className="promo-description">
              Get detailed insights, automate deployments, and optimize server costs under a beautiful single pane of glass.
            </p>
          </div>

          {/* Interactive Mock Dashboard Graphics */}
          <div className="mock-dashboard-wrapper">
            <div className="mock-card mock-card-1">
              <div className="mock-card-header">
                <span className="mock-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiTrendingUp style={{ color: 'var(--accent-primary)' }} /> Analytics Overview
                </span>
                <span className="mock-stat" style={{ fontSize: '0.9rem', color: 'var(--success)' }}>+14.2%</span>
              </div>
              <div className="mock-chart-line">
                <div className="mock-chart-bar" style={{ height: '30%' }}></div>
                <div className="mock-chart-bar" style={{ height: '45%' }}></div>
                <div className="mock-chart-bar" style={{ height: '60%' }}></div>
                <div className="mock-chart-bar" style={{ height: '40%' }}></div>
                <div className="mock-chart-bar" style={{ height: '75%' }}></div>
                <div className="mock-chart-bar" style={{ height: '90%' }}></div>
                <div className="mock-chart-bar" style={{ height: '100%' }}></div>
              </div>
            </div>

            <div className="mock-card mock-card-2">
              <div className="mock-card-header">
                <span className="mock-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiActivity style={{ color: 'var(--accent-secondary)' }} /> Performance
                </span>
              </div>
              <div className="mock-line-sm"></div>
              <div className="mock-line-lg"></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                <div>
                  <div className="mock-stat">99.98%</div>
                  <div className="mock-stat-label">Uptime</div>
                </div>
                <div>
                  <div className="mock-stat">124ms</div>
                  <div className="mock-stat-label">Avg Latency</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
