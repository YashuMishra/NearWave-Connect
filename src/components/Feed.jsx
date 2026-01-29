import React, { useState, useEffect } from 'react';
import './Feed.css';

export const Feed = ({ userId }) => {
  const [plans, setPlans] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newPlan, setNewPlan] = useState({
    title: '',
    description: '',
    activity_type: 'coffee',
    location: ''
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/plans');
      const data = await response.json();
      setPlans(data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          ...newPlan,
          latitude: 0,
          longitude: 0
        })
      });
      if (response.ok) {
        setShowCreateModal(false);
        setNewPlan({ title: '', description: '', activity_type: 'coffee', location: '' });
        fetchPlans();
      }
    } catch (error) {
      console.error('Error creating plan:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleJoinPlan = async (planId) => {
    try {
      const response = await fetch(`/api/plans/${planId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId })
      });
      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error('Error joining plan:', error);
    }
  };

  const activityEmojis = {
    coffee: '☕',
    dinner: '🍽️',
    sports: '⚽',
    movies: '🎬',
    hiking: '🥾',
    gaming: '🎮',
    shopping: '🛍️',
    drinks: '🍷'
  };

  const activityIcons = {
    coffee: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 18 2 L 4 2 Q 3 2 3 3 L 3 9 Q 3 10 4 10 L 6 10 L 6 18 Q 6 20 8 20 L 16 20 Q 18 20 18 18 L 18 10 L 20 10 Q 21 10 21 9 L 21 3 Q 21 2 20 2 Z M 8 18 L 16 18 L 16 10 L 8 10 Z M 21 12 L 21 14 Q 21 15 20 15 Q 19 15 19 14 L 19 12 Z" fill="currentColor"/>
      </svg>
    ),
    dinner: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 3 2 L 3 20 Q 3 21 4 21 L 20 21 Q 21 21 21 20 L 21 10 Q 21 9 20 9 L 15 9 Q 15 4 12 2 Q 12 2 12 2 Q 9 4 9 9 L 4 9 Q 3 9 3 10 Z M 7 12 L 8 12 L 8 18 L 7 18 Z M 12 4 Q 13 6 13 9 L 11 9 Q 11 6 12 4 Z M 16 12 L 17 12 L 17 18 L 16 18 Z" fill="currentColor"/>
      </svg>
    ),
    sports: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="2"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    movies: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path d="M 6 8 L 6 16 M 12 8 L 12 16 M 18 8 L 18 16" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    hiking: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 8 2 L 10 6 L 6 8 L 8 10 L 4 12 L 12 20 L 16 12 L 20 14 L 18 18 L 22 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gaming: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 2 6 L 2 16 Q 2 18 4 18 L 20 18 Q 22 18 22 16 L 22 6 Q 22 4 20 4 L 4 4 Q 2 4 2 6 Z M 8 12 L 12 12 L 12 16 L 8 16 Z M 14 10 L 16 10 L 16 12 L 18 12 L 18 14 L 16 14 L 16 16 L 14 16 L 14 14 L 12 14 L 12 12 L 14 12 Z" fill="currentColor"/>
      </svg>
    ),
    shopping: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 2 2 L 4 4 L 5 18 Q 5 19 6 19 L 18 19 Q 19 19 19 18 L 20 4 L 4 4 M 9 7 L 9 15 M 15 7 L 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    drinks: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M 6 2 L 18 2 L 15 10 Q 15 14 12 16 Q 9 14 9 10 Z M 11 18 L 13 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  };

  return (
    <div className="feed-container">
      <div className="feed-header">
        <div className="header-content">
          <h1>Discover Plans Near You</h1>
          <p className="subtitle">Join exciting local activities</p>
        </div>
        <button 
          className="btn-create" 
          onClick={() => setShowCreateModal(true)}
          aria-label="Create new plan"
        >
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Create Plan
        </button>
      </div>

      {isLoading ? (
        <div className="loading-state">
          <svg className="spinner" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" opacity="0.3"/>
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" strokeDasharray="31.4 94.2"/>
          </svg>
          <p>Loading plans...</p>
        </div>
      ) : plans.length === 0 ? (
        <div className="empty-state">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="40" r="20" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
            <path d="M 30 70 Q 50 80 70 70" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
          </svg>
          <h2>No plans yet</h2>
          <p>Be the first to create an exciting plan!</p>
        </div>
      ) : (
        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.id} className="plan-card">
              <div className="plan-icon">
                {activityIcons[plan.activity_type] || activityIcons.coffee}
              </div>
              
              <div className="plan-content">
                <h3>{plan.title}</h3>
                <p className="description">{plan.description}</p>
                
                <div className="plan-meta">
                  <span className="meta-item">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                      <path d="M 12 6 L 12 12 L 16 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Just now
                  </span>
                  <span className="meta-item">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 12 2 C 6.5 2 2 6.5 2 12 C 2 17.5 6.5 22 12 22 C 17.5 22 22 17.5 22 12 C 22 6.5 17.5 2 12 2 Z M 15 17 L 9 17 L 9 15 L 15 15 Z M 15 13 L 9 13 L 9 11 L 15 11 Z" fill="currentColor"/>
                    </svg>
                    {plan.location}
                  </span>
                  <span className="participants-badge">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="8" cy="8" r="4" fill="currentColor"/>
                      <path d="M 2 18 Q 2 16 4 14 L 12 14 Q 14 16 14 18 Z" fill="currentColor"/>
                      <circle cx="16" cy="8" r="3" fill="currentColor" opacity="0.7"/>
                      <path d="M 12 18 Q 12 17 13 16 L 19 16 Q 20 17 20 18 Z" fill="currentColor" opacity="0.7"/>
                    </svg>
                    {plan.participant_count || 0}
                  </span>
                </div>
              </div>
              
              <button 
                className="btn-join"
                onClick={() => handleJoinPlan(plan.id)}
                aria-label={`Join ${plan.title}`}
              >
                <span>Join</span>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 5 12 L 10 17 L 19 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)} role="dialog" aria-labelledby="create-plan-title">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="create-plan-title">Create a New Plan</h2>
              <button 
                className="btn-close" 
                onClick={() => setShowCreateModal(false)}
                aria-label="Close dialog"
              >
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <form onSubmit={handleCreatePlan} className="create-form">
              <div className="form-group">
                <label htmlFor="plan-title">Plan Title *</label>
                <input
                  id="plan-title"
                  type="text"
                  placeholder="What's your plan?"
                  value={newPlan.title}
                  onChange={(e) => setNewPlan({...newPlan, title: e.target.value})}
                  required
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label htmlFor="activity-type">Activity Type *</label>
                <select
                  id="activity-type"
                  value={newPlan.activity_type}
                  onChange={(e) => setNewPlan({...newPlan, activity_type: e.target.value})}
                  aria-label="Select activity type"
                >
                  <option value="coffee">☕ Coffee</option>
                  <option value="dinner">🍽️ Dinner</option>
                  <option value="sports">⚽ Sports</option>
                  <option value="movies">🎬 Movies</option>
                  <option value="hiking">🥾 Hiking</option>
                  <option value="gaming">🎮 Gaming</option>
                  <option value="shopping">🛍️ Shopping</option>
                  <option value="drinks">🍷 Drinks</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="location">Location *</label>
                <input
                  id="location"
                  type="text"
                  placeholder="Where will this happen?"
                  value={newPlan.location}
                  onChange={(e) => setNewPlan({...newPlan, location: e.target.value})}
                  required
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  placeholder="Tell people more about your plan..."
                  value={newPlan.description}
                  onChange={(e) => setNewPlan({...newPlan, description: e.target.value})}
                  required
                  aria-required="true"
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Plan'}
                </button>
                <button type="button" className="btn-cancel" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
