import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Feed } from './components/Feed';
import { Discover } from './components/Discover';
import { Messages } from './components/Messages';
import { Profile } from './components/Profile';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState(null);
  const [currentTab, setCurrentTab] = useState('feed');
  const [user, setUser] = useState(null);

  const getIndicatorPosition = (tab) => {
    const positions = {
      feed: '20px',
      discover: 'calc(20px + 100px + 20px)',
      messages: 'calc(20px + 200px + 40px)',
      profile: 'calc(20px + 300px + 60px)'
    };
    return positions[tab] || '20px';
  };

  useEffect(() => {
    const savedUserId = localStorage.getItem('userId');
    const savedUser = localStorage.getItem('user');
    if (savedUserId && savedUser) {
      setUserId(savedUserId);
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthSuccess = () => {
    const savedUserId = localStorage.getItem('userId');
    const savedUser = localStorage.getItem('user');
    setUserId(savedUserId);
    setUser(JSON.parse(savedUser));
    setIsAuthenticated(true);
    setCurrentTab('feed');
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUserId(null);
    setUser(null);
    setCurrentTab('feed');
  };

  if (!isAuthenticated) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app">
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="nav-container">
          <div className="nav-brand">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
              <defs>
                <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
              </defs>
              <circle cx="16" cy="16" r="14" fill="url(#brandGrad)" opacity="0.2"/>
              <circle cx="10" cy="12" r="3" fill="url(#brandGrad)"/>
              <circle cx="22" cy="12" r="3" fill="url(#brandGrad)"/>
              <path d="M 8 22 Q 16 26 24 22" stroke="url(#brandGrad)" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
            <span>NearWave</span>
          </div>

          <div className="nav-tabs" role="tablist">
            <button
              className={`nav-tab ${currentTab === 'feed' ? 'active' : ''}`}
              onClick={() => setCurrentTab('feed')}
              role="tab"
              aria-selected={currentTab === 'feed'}
              aria-controls="feed-panel"
              aria-label="Feed - View your activity plans"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="8" height="8" fill="currentColor"/>
                <rect x="13" y="3" width="8" height="8" fill="currentColor"/>
                <rect x="3" y="13" width="8" height="8" fill="currentColor"/>
                <rect x="13" y="13" width="8" height="8" fill="currentColor"/>
              </svg>
              <span>Feed</span>
            </button>
            <button
              className={`nav-tab ${currentTab === 'discover' ? 'active' : ''}`}
              onClick={() => setCurrentTab('discover')}
              role="tab"
              aria-selected={currentTab === 'discover'}
              aria-controls="discover-panel"
              aria-label="Discover - Find new people"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="3" fill="currentColor"/>
                <path d="M 4 20 Q 4 14 12 14 Q 20 14 20 20" fill="currentColor"/>
                <path d="M 12 2 C 6.5 2 2 6.5 2 12 C 2 17.5 6.5 22 12 22 C 17.5 22 22 17.5 22 12 C 22 6.5 17.5 2 12 2 Z" 
                  stroke="currentColor" fill="none" strokeWidth="1.5" opacity="0.3"/>
              </svg>
              <span>Discover</span>
            </button>
            <button
              className={`nav-tab ${currentTab === 'messages' ? 'active' : ''}`}
              onClick={() => setCurrentTab('messages')}
              role="tab"
              aria-selected={currentTab === 'messages'}
              aria-controls="messages-panel"
              aria-label="Messages - Chat with connections"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M 3 5 L 21 5 Q 22 5 22 6 L 22 15 Q 22 16 21 16 L 4 16 L 2 20 L 3 16 Q 2 16 2 15 L 2 6 Q 2 5 3 5 Z" 
                  fill="currentColor" opacity="0.3"/>
                <path d="M 4 5 L 20 5 Q 21 5 21 6 L 21 14 Q 21 15 20 15 L 3 15 L 1 19 L 2 15 Q 1 15 1 14 L 1 6 Q 1 5 2 5 L 4 5" 
                  stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
              <span>Messages</span>
            </button>
            <button
              className={`nav-tab ${currentTab === 'profile' ? 'active' : ''}`}
              onClick={() => setCurrentTab('profile')}
              role="tab"
              aria-selected={currentTab === 'profile'}
              aria-controls="profile-panel"
              aria-label="Profile - Your user profile"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" fill="currentColor"/>
                <path d="M 2 20 Q 2 16 6 14 L 18 14 Q 22 16 22 20 Z" fill="currentColor"/>
              </svg>
              <span>Profile</span>
            </button>
          </div>

          <div className="nav-indicator" style={{
            left: getIndicatorPosition(currentTab),
          }}/>
        </div>
      </nav>

      <main className="main-content">
        <div id="feed-panel" role="tabpanel" hidden={currentTab !== 'feed'}>
          {currentTab === 'feed' && <Feed userId={userId} />}
        </div>
        <div id="discover-panel" role="tabpanel" hidden={currentTab !== 'discover'}>
          {currentTab === 'discover' && <Discover userId={userId} currentUser={user} />}
        </div>
        <div id="messages-panel" role="tabpanel" hidden={currentTab !== 'messages'}>
          {currentTab === 'messages' && <Messages userId={userId} />}
        </div>
        <div id="profile-panel" role="tabpanel" hidden={currentTab !== 'profile'}>
          {currentTab === 'profile' && <Profile userId={userId} onLogout={handleLogout} />}
        </div>
      </main>
    </div>
  );
}

export default App;
