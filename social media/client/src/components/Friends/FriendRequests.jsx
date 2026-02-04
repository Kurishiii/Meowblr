import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { friendsAPI, usersAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import FriendCard from './FriendCard';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Friends.css';

const FriendRequests = () => {
  const { user, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState('pending');
  const [pendingRequests, setPendingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pendingRes, sentRes, userRes] = await Promise.all([
        friendsAPI.getPending(),
        friendsAPI.getSent(),
        usersAPI.getMe(),
      ]);

      setPendingRequests(pendingRes.data);
      setSentRequests(sentRes.data);
      setFriends(userRes.data.friends || []);
    } catch (error) {
      console.error('Failed to load friend data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (request) => {
    try {
      await friendsAPI.accept(request._id);
      setPendingRequests((prev) => prev.filter((r) => r._id !== request._id));
      await refreshUser();
      loadData();
    } catch (error) {
      console.error('Failed to accept request:', error);
    }
  };

  const handleDecline = async (request) => {
    try {
      await friendsAPI.decline(request._id);
      setPendingRequests((prev) => prev.filter((r) => r._id !== request._id));
    } catch (error) {
      console.error('Failed to decline request:', error);
    }
  };

  const handleRemoveFriend = async (friend) => {
    if (!window.confirm(`Remove ${friend.displayName || friend.username} from friends?`)) {
      return;
    }

    try {
      await friendsAPI.remove(friend._id);
      setFriends((prev) => prev.filter((f) => f._id !== friend._id));
      await refreshUser();
    } catch (error) {
      console.error('Failed to remove friend:', error);
    }
  };

  if (loading) {
    return (
      <div className="friends-page-loading">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="friends-page">
      <div className="container">
        <div className="friends-header">
          <h1>Friends</h1>
          <Link to="/browse" className="btn btn-primary">
            Find Friends
          </Link>
        </div>

        <div className="friends-tabs">
          <button
            className={`friends-tab ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending ({pendingRequests.length})
          </button>
          <button
            className={`friends-tab ${activeTab === 'sent' ? 'active' : ''}`}
            onClick={() => setActiveTab('sent')}
          >
            Sent ({sentRequests.length})
          </button>
          <button
            className={`friends-tab ${activeTab === 'friends' ? 'active' : ''}`}
            onClick={() => setActiveTab('friends')}
          >
            Friends ({friends.length})
          </button>
        </div>

        <div className="friends-content">
          {activeTab === 'pending' && (
            <div className="requests-list">
              {pendingRequests.length === 0 ? (
                <div className="empty-state">
                  <p>No pending friend requests</p>
                </div>
              ) : (
                pendingRequests.map((request) => (
                  <div key={request._id} className="request-card">
                    <FriendCard friend={request.from} />
                    <div className="request-actions">
                      <button
                        onClick={() => handleAccept(request)}
                        className="btn btn-primary btn-sm"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleDecline(request)}
                        className="btn btn-outline btn-sm"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'sent' && (
            <div className="requests-list">
              {sentRequests.length === 0 ? (
                <div className="empty-state">
                  <p>No sent requests</p>
                </div>
              ) : (
                sentRequests.map((request) => (
                  <div key={request._id} className="request-card">
                    <FriendCard friend={request.to} />
                    <span className="request-status">Pending</span>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'friends' && (
            <div className="requests-list">
              {friends.length === 0 ? (
                <div className="empty-state">
                  <p>You haven't added any friends yet</p>
                  <Link to="/browse" className="btn btn-primary">
                    Browse Profiles
                  </Link>
                </div>
              ) : (
                friends.map((friend) => (
                  <FriendCard
                    key={friend._id}
                    friend={friend}
                    onAction={handleRemoveFriend}
                    actionLabel="Remove"
                    actionType="danger"
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FriendRequests;
