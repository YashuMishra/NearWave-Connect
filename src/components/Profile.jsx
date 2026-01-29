import React, { useState, useEffect } from 'react';
import './Profile.css';

export const Profile = ({ userId, onLogout }) => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchUserProfile();
  }, [userId]);

  const fetchUserProfile = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();
      setUser(data);
      setFormData(data);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setIsEditing(false);
      fetchUserProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="profile-container loading">
        <div className="loading-state">
          <svg className="spinner" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" opacity="0.3"/>
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" strokeDasharray="31.4 94.2"/>
          </svg>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-container">
        <div className="error-state">
          <p>Failed to load profile. Please try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className={`profile-card ${isEditing ? 'editing' : ''}`}>
        <div className="profile-header">
          <div className="header-background">
            <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="profileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea" stopOpacity="0.1"/>
                  <stop offset="100%" stopColor="#764ba2" stopOpacity="0.1"/>
                </linearGradient>
              </defs>
              <rect width="400" height="200" fill="url(#profileGrad)"/>
              <circle cx="80" cy="50" r="60" fill="url(#profileGrad)" opacity="0.5"/>
              <circle cx="320" cy="150" r="80" fill="url(#profileGrad)" opacity="0.5"/>
            </svg>
          </div>

          <div className="avatar-section">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="header-info">
              <h1>{user.name}</h1>
              <p className="username">@{user.username}</p>
              <div className="member-since">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M 12 6 L 12 12 L 16 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Member since {new Date(user.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {!isEditing ? (
          <div className="profile-info">
            <div className="info-section">
              <h3>About</h3>
              <div className="info-items">
                <div className="info-item">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 3 4 L 21 4 Q 22 4 22 5 L 22 19 Q 22 20 21 20 L 3 20 Q 2 20 2 19 L 2 5 Q 2 4 3 4 Z" stroke="currentColor" fill="none" strokeWidth="2"/>
                    <path d="M 2 5 L 12 12 L 22 5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <div>
                    <label>Email</label>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="info-item">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 12 2 C 6.5 2 2 6.5 2 12 C 2 17.5 6.5 22 12 22 C 17.5 22 22 17.5 22 12 C 22 6.5 17.5 2 12 2 Z M 15 17 L 9 17 L 9 15 L 15 15 Z M 15 13 L 9 13 L 9 11 L 15 11 Z" fill="currentColor"/>
                  </svg>
                  <div>
                    <label>Location</label>
                    <p>{user.location || 'Not set'}</p>
                  </div>
                </div>

                <div className="info-item">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 3 5 Q 3 3 5 3 L 19 3 Q 21 3 21 5 L 21 19 Q 21 21 19 21 L 5 21 Q 3 21 3 19 Z M 3 9 L 21 9" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <div>
                    <label>Bio</label>
                    <p>{user.bio || 'No bio yet'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button 
                className="btn-edit" 
                onClick={() => setIsEditing(true)}
                aria-label="Edit profile"
              >
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 3 17.25 L 3 21 L 6.75 21 L 17.81 9.94 L 14.06 6.19 L 3 17.25 Z" fill="currentColor"/>
                  <path d="M 20.71 7.04 Q 21.1 6.65 21.1 6.06 Q 21.1 5.47 20.71 5.08 L 18.92 3.29 Q 18.53 2.9 17.94 2.9 Q 17.35 2.9 16.96 3.29 L 15.12 5.13 L 18.87 8.88 L 20.71 7.04 Z" fill="currentColor"/>
                </svg>
                Edit Profile
              </button>
              <button 
                className="btn-logout" 
                onClick={onLogout}
                aria-label="Logout"
              >
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 17 7 L 22 12 L 17 17 M 22 12 L 9 12 M 9 5 L 7 5 Q 5 5 5 7 L 5 17 Q 5 19 7 19 L 9 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Logout
              </button>
            </div>
          </div>
        ) : (
          <form className="profile-form" onSubmit={handleSaveProfile}>
            <div className="form-section">
              <h3>Edit Profile</h3>
              <div className="form-groups">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="8" r="4" fill="currentColor"/>
                      <path d="M 2 20 Q 2 18 4 16 L 20 16 Q 22 18 22 20 Z" fill="currentColor"/>
                    </svg>
                    <input
                      id="name"
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      aria-required="true"
                      aria-label="Full name"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <div className="input-wrapper">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 12 2 C 7 2 3 6 3 11 Q 3 18 12 24 Q 21 18 21 11 Q 21 6 17 2 Q 14.5 1 12 2 Z M 12 14 Q 10 14 9 13 Q 8 12 8 10 Q 8 8 10 7 Q 12 6 12 6 Q 14 6 15 7 Q 16 8 16 10 Q 16 12 15 13 Q 14 14 12 14 Z" fill="currentColor"/>
                    </svg>
                    <input
                      id="location"
                      type="text"
                      value={formData.location || ''}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="Your location"
                      aria-label="Location"
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="bio">Bio</label>
                  <div className="input-wrapper textarea-wrapper">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 4 6 L 20 6 M 4 12 L 20 12 M 4 18 L 16 18" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <textarea
                      id="bio"
                      value={formData.bio || ''}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      placeholder="Tell people about yourself"
                      rows="4"
                      aria-label="Biography"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-save"
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
