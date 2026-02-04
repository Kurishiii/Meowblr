import { Link } from 'react-router-dom';
import './Friends.css';

const FriendsList = ({ friends, isOwnProfile }) => {
  if (!friends || friends.length === 0) {
    return (
      <div className="friends-empty">
        <p>No friends yet</p>
        {isOwnProfile && (
          <Link to="/browse" className="btn btn-primary">
            Find Friends
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="friends-list">
      <div className="friends-grid">
        {friends.map((friend) => (
          <Link
            key={friend._id}
            to={`/profile/${friend.username}`}
            className="friend-card"
          >
            <div className="friend-avatar">
              {friend.profilePicture ? (
                <img src={friend.profilePicture} alt={friend.displayName} />
              ) : (
                <div className="avatar-placeholder">
                  {friend.displayName?.charAt(0) || friend.username.charAt(0)}
                </div>
              )}
            </div>
            <div className="friend-info">
              <span className="friend-name">
                {friend.displayName || friend.username}
              </span>
              <span className="friend-username">@{friend.username}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FriendsList;
