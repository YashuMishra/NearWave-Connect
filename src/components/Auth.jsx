import React, { useState } from 'react';
import './Auth.css';

export const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    name: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success || data.user) {
        localStorage.setItem('userId', data.userId || data.user.id);
        localStorage.setItem('user', JSON.stringify(data.user || formData));
        onAuthSuccess();
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (error) {
      setError('Connection error. Please try again.');
      console.error('Auth error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Background SVG decorations */}
      <svg className="bg-decoration bg-top" viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bgGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(102, 126, 234, 0.15)" />
            <stop offset="100%" stopColor="rgba(118, 75, 162, 0.1)" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#bgGrad1)" />
        <circle cx="1100" cy="50" r="100" fill="url(#bgGrad1)" />
      </svg>

      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Instant Connect logo">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="45" fill="url(#logoGrad)" />
              <circle cx="35" cy="40" r="8" fill="white" />
              <circle cx="65" cy="40" r="8" fill="white" />
              <path d="M 35 60 Q 50 70 65 60" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="url(#logoGrad)" strokeWidth="2" opacity="0.3" />
            </svg>
            <div>
              <h1>Instant Connect</h1>
              <p className="tagline">Meet Amazing People Nearby</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {!isLogin && (
              <>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M 12 14 C 7 14 2 17 2 22 L 22 22 C 22 17 17 14 12 14 Z" />
                    </svg>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      aria-required="true"
                      aria-label="Full name"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M 3 4 L 21 4 Q 22 4 22 5 L 22 19 Q 22 20 21 20 L 3 20 Q 2 20 2 19 L 2 5 Q 2 4 3 4 Z" stroke="currentColor" fill="none" strokeWidth="2" />
                      <path d="M 2 5 L 12 12 L 22 5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <input
                      id="username"
                      type="text"
                      placeholder="Choose a username"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      required
                      aria-required="true"
                      aria-label="Username"
                    />
                  </div>
                </div>
              </>
            )}
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M 3 4 L 21 4 Q 22 4 22 5 L 22 19 Q 22 20 21 20 L 3 20 Q 2 20 2 19 L 2 5 Q 2 4 3 4 Z" stroke="currentColor" fill="none" strokeWidth="2" />
                  <path d="M 2 5 L 12 12 L 22 5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  aria-required="true"
                  aria-label="Email address"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" fill="none" strokeWidth="2" />
                  <path d="M 7 11 V 7 Q 7 3 12 3 Q 17 3 17 7 V 11" stroke="currentColor" fill="none" strokeWidth="2" />
                </svg>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                  aria-required="true"
                  aria-label="Password"
                />
              </div>
            </div>

            {error && (
              <div className="error-message" role="alert">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" strokeWidth="2" />
                  <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="16" r="1" fill="currentColor" />
                </svg>
                {error}
              </div>
            )}
            
            <button 
              type="submit" 
              className="btn-primary"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              <span className="btn-content">
                {isLoading ? (
                  <>
                    <svg className="spinner" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.3" />
                      <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 94.2" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>{isLogin ? 'Sign In' : 'Create Account'}</>
                )}
              </span>
            </button>
          </form>
          
          <div className="auth-toggle">
            <p>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }} 
                className="link-btn"
                aria-label={isLogin ? 'Switch to sign up' : 'Switch to sign in'}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>

          <div className="features" role="region" aria-label="App features">
            <h2>Why Choose Us?</h2>
            <div className="feature-list">
              <div className="feature-item">
                <svg className="feature-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="url(#featureGrad)" fill="none" strokeWidth="2" />
                  <path d="M 9 12 L 11 14 L 15 10" stroke="url(#featureGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Verified Users</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M 12 2 L 15 10 L 23 10 L 17 15 L 19 23 L 12 18 L 5 23 L 7 15 L 1 10 L 9 10 Z" fill="url(#featureGrad)" />
                </svg>
                <span>Local Plans</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M 12 1 C 6 1 1 6 1 12 C 1 17 5 21 10 22 L 10 14 L 7 14 L 7 11 L 10 11 L 10 9 C 10 6 12 4 14 4 L 17 4 L 17 7 L 15 7 C 14 7 14 8 14 9 L 14 11 L 17 11 L 16 14 L 14 14 L 14 22 C 19 21 23 17 23 12 C 23 6 18 1 12 1 Z" fill="url(#featureGrad)" />
                </svg>
                <span>Safe Meetups</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="url(#featureGrad)" strokeWidth="2" />
                  <line x1="12" y1="6" x2="12" y2="12" stroke="url(#featureGrad)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="12" y1="12" x2="15" y2="15" stroke="url(#featureGrad)" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span>24h Auto-Delete</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SVG gradients */}
      <svg style={{display: 'none'}}>
        <defs>
          <linearGradient id="featureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
