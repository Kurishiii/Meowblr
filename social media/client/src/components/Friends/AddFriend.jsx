import { useState } from 'react';
import { usersAPI, friendsAPI } from '../../utils/api';
import FriendCard from './FriendCard';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Friends.css';

const AddFriend = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.length < 2) {
      setError('Search query must be at least 2 characters');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await usersAPI.search(query);
      setResults(response.data.users);
    } catch (err) {
      setError('Failed to search users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async (user) => {
    try {
      await friendsAPI.sendRequest(user._id);
      // Update UI to show request sent
      setResults((prev) =>
        prev.map((u) =>
          u._id === user._id ? { ...u, requestSent: true } : u
        )
      );
    } catch (err) {
      console.error('Failed to send request:', err);
      alert(err.response?.data?.message || 'Failed to send friend request');
    }
  };

  return (
    <div className="add-friend">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by username or display name..."
          className="form-input"
          minLength={2}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p className="search-error">{error}</p>}

      <div className="search-results">
        {loading ? (
          <LoadingSpinner />
        ) : results.length > 0 ? (
          results.map((user) => (
            <FriendCard
              key={user._id}
              friend={user}
              onAction={user.requestSent ? null : handleSendRequest}
              actionLabel={user.requestSent ? 'Request Sent' : 'Add Friend'}
              actionType={user.requestSent ? 'secondary' : 'primary'}
            />
          ))
        ) : query.length >= 2 ? (
          <p className="no-results">No users found</p>
        ) : null}
      </div>
    </div>
  );
};

export default AddFriend;
