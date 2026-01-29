import React, { useState, useEffect } from 'react';
import './Discover.css';

export const Discover = ({ userId, currentUser }) => {
  const [users, setUsers] = useState([]);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [animation, setAnimation] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnect = async (targetUserId) => {
    setAnimation('liked');
    try {
      await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id_1: userId,
          user_id_2: targetUserId
        })
      });
      setTimeout(() => nextUser(), 600);
    } catch (error) {
      console.error('Error creating connection:', error);
      setAnimation('');
    }
  };

  const handlePass = () => {
    setAnimation('passed');
    setTimeout(() => {
      setAnimation('');
      nextUser();
    }, 500);
  };

  const nextUser = () => {
    if (currentUserIndex < users.length - 1) {
      setCurrentUserIndex(currentUserIndex + 1);
      setAnimation('');
    }
  };

  if (isLoading) {
    return (
      <div className="discover-container">
        <div className="loading-state">
          <svg className="spinner" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" opacity="0.3"/>
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" strokeDasharray="31.4 94.2"/>
          </svg>
          <p>Finding amazing people...</p>
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="discover-container">
        <div className="empty-state">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="40" r="20" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
            <path d="M 30 70 Q 50 80 70 70" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
          </svg>
          <h2>No more users</h2>
          <p>You've discovered everyone! Check back later.</p>
        </div>
      </div>
    );
  }

  const user = users[currentUserIndex];

  return (
    <div className="discover-container">
      <div className="discover-header">
        <h1>Discover People</h1>
        <p className="subtitle">Find your next connection</p>
        <div className="progress-bar">
          <div className="progress" style={{width: `${((currentUserIndex + 1) / users.length) * 100}%`}}></div>
        </div>
      </div>

      <div className={`discover-card-wrapper ${animation}`}>
        <div className="discover-card">
          <div className="card-background">
            <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea" stopOpacity="0.05"/>
                  <stop offset="100%" stopColor="#764ba2" stopOpacity="0.05"/>
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#cardGrad)"/>
              <circle cx="100" cy="100" r="150" fill="url(#cardGrad)" opacity="0.5"/>
              <circle cx="350" cy="400" r="120" fill="url(#cardGrad)" opacity="0.5"/>
            </svg>
          </div>

          <div className="user-avatar">
            <div className="avatar-placeholder">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="online-indicator"></div>
          </div>
          
          <div className="user-info">
            <h2>{user.name}</h2>
            <p className="bio">{user.bio || 'Open to new connections'}</p>
            
            <div className="meta-info">
              <div className="meta-item">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 12 2 C 6.5 2 2 6.5 2 12 C 2 17.5 6.5 22 12 22 C 17.5 22 22 17.5 22 12 C 22 6.5 17.5 2 12 2 Z M 15 17 L 9 17 L 9 15 L 15 15 Z M 15 13 L 9 13 L 9 11 L 15 11 Z" fill="currentColor"/>
                </svg>
                {user.location || 'Location not set'}
              </div>
              <div className="meta-item">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M 12 6 L 12 12 L 16 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Joined {new Date(user.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="btn-pass" 
              onClick={handlePass}
              aria-label="Skip this person"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span>Pass</span>
            </button>
            <button 
              className="btn-connect" 
              onClick={() => handleConnect(user.id)}
              aria-label="Connect with this person"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M 12 21 C 6.5 21 2 17 2 12 C 2 7 6 2 12 2 C 18 2 22 7 22 12 C 22 17 18 21 12 21 Z M 9 12 L 11 14 L 15 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Connect</span>
            </button>
          </div>

          {currentUserIndex < users.length - 1 && (
            <div className="next-preview">
              <p>Next: <strong>{users[currentUserIndex + 1].name}</strong></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
