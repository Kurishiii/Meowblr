import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI } from '../../utils/api';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Browse.css';

const Browse = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadUsers();
  }, [page]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await usersAPI.browse({ page, limit: 12 });
      setUsers(response.data.users);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || searchQuery.length < 2) return;

    try {
      setSearching(true);
      const response = await usersAPI.search(searchQuery);
      setSearchResults(response.data.users);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const displayUsers = searchResults || users;

  return (
    <div className="browse-page">
      <div className="container">
        <div className="browse-header">
          <h1>Discover Profiles</h1>
          <p>Explore unique profiles created by our community</p>
        </div>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by username or display name..."
            className="form-input search-input"
            minLength={2}
          />
          <button type="submit" className="btn btn-primary" disabled={searching}>
            {searching ? 'Searching...' : 'Search'}
          </button>
          {searchResults && (
            <button type="button" onClick={clearSearch} className="btn btn-outline">
              Clear
            </button>
          )}
        </form>

        {loading ? (
          <div className="browse-loading">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            {searchResults && (
              <p className="search-results-count">
                Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
              </p>
            )}

            <div className="users-grid">
              {displayUsers.map((user) => (
                <Link
                  key={user._id}
                  to={`/profile/${user.username}`}
                  className="user-card"
                  style={{
                    '--card-bg': user.customization?.backgroundColor || '#25254a',
                  }}
                >
                  <div className="user-card-avatar">
                    {user.profilePicture ? (
                      <img src={user.profilePicture} alt={user.displayName} />
                    ) : (
                      <div className="avatar-placeholder">
                        {user.displayName?.charAt(0) || user.username.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h3 className="user-card-name">{user.displayName || user.username}</h3>
                  <p className="user-card-username">@{user.username}</p>
                  {user.bio && <p className="user-card-bio">{user.bio}</p>}
                </Link>
              ))}
            </div>

            {!searchResults && totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn btn-outline btn-sm"
                >
                  Previous
                </button>
                <span className="page-info">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn btn-outline btn-sm"
                >
                  Next
                </button>
              </div>
            )}

            {displayUsers.length === 0 && (
              <div className="no-results">
                <p>No users found</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Browse;
