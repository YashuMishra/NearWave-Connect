import React, { useState, useEffect } from 'react';
import './Messages.css';

export const Messages = ({ userId }) => {
  const [connections, setConnections] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    fetchConnections();
  }, [userId]);

  useEffect(() => {
    if (selectedConnection) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 1000);
      return () => clearInterval(interval);
    }
  }, [selectedConnection]);

  const fetchConnections = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/users/${userId}/connections`);
      const data = await response.json();
      setConnections(data);
    } catch (error) {
      console.error('Error fetching connections:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async () => {
    if (!selectedConnection) return;
    try {
      const response = await fetch(`/api/connections/${selectedConnection.id}/messages`);
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConnection) return;

    setIsTyping(true);
    const receiverId = selectedConnection.user_id_1 === userId 
      ? selectedConnection.user_id_2 
      : selectedConnection.user_id_1;

    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          connection_id: selectedConnection.id,
          sender_id: userId,
          receiver_id: receiverId,
          content: newMessage
        })
      });
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  if (isLoading) {
    return (
      <div className="messages-container loading">
        <div className="loading-state">
          <svg className="spinner" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" opacity="0.3"/>
            <circle cx="25" cy="25" r="20" fill="none" stroke="#667eea" strokeWidth="3" strokeDasharray="31.4 94.2"/>
          </svg>
          <p>Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="messages-container">
      <div className="messages-sidebar">
        <div className="sidebar-header">
          <h2>Messages</h2>
          <span className="connection-count">{connections.length}</span>
        </div>
        
        {connections.length === 0 ? (
          <div className="empty-connections">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="40" r="20" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
              <path d="M 30 70 Q 50 80 70 70" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
            </svg>
            <p>No connections yet</p>
            <small>Connect with people to start chatting</small>
          </div>
        ) : (
          <div className="connections-list">
            {connections.map((conn) => {
              const isActive = selectedConnection?.id === conn.id;
              return (
                <div
                  key={conn.id}
                  className={`connection-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedConnection(conn)}
                  role="button"
                  tabIndex="0"
                  aria-selected={isActive}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedConnection(conn);
                    }
                  }}
                >
                  <div className="connection-avatar">
                    <div className="avatar-initial">
                      {conn.user_id_1 === userId ? 'U2' : 'U1'}
                    </div>
                    <div className="online-indicator"></div>
                  </div>
                  <div className="connection-info">
                    <div className="connection-name">User Connection</div>
                    <div className="connection-status">{conn.status}</div>
                  </div>
                  {isActive && <div className="active-indicator"></div>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="messages-main">
        {selectedConnection ? (
          <>
            <div className="messages-header">
              <div className="header-content">
                <h3>Chat</h3>
                <span className="connection-status-badge">{selectedConnection.status}</span>
              </div>
            </div>
            
            <div className="messages-list">
              {messages.length === 0 ? (
                <div className="messages-empty">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`message-wrapper ${msg.sender_id === userId ? 'sent' : 'received'}`}
                  >
                    <div className="message-bubble">
                      <div className="message-content">{msg.content}</div>
                      <div className="message-time">
                        {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {isTyping && (
                <div className="message-wrapper received">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
            </div>

            <form className="message-input-form" onSubmit={handleSendMessage}>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  aria-label="Message input"
                  disabled={isTyping}
                />
                <button 
                  type="submit" 
                  aria-label="Send message"
                  disabled={!newMessage.trim() || isTyping}
                >
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 3 12 L 20 12 M 15 7 L 20 12 L 15 17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="chat-empty">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M 20 20 L 80 20 Q 90 20 90 30 L 90 70 Q 90 80 80 80 L 30 80 L 15 95 L 30 80 L 20 80 Q 10 80 10 70 L 10 30 Q 10 20 20 20 Z" fill="none" stroke="#667eea" strokeWidth="2" opacity="0.5"/>
            </svg>
            <h3>Select a conversation</h3>
            <p>Choose a connection from the list to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};
