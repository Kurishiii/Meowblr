import { Link } from 'react-router-dom';
import './Friends.css';

const FriendCard = ({ friend, onAction, actionLabel, actionType = 'primary' }) => {
  return (
    <div className="friend-card-full">
      <Link to={`/profile/${friend.username}`} className="friend-card-link">
        <div className="friend-avatar-lg">
          {friend.profilePicture ? (
            <img src={friend.profilePicture} alt={friend.displayName} />
          ) : (
            <div className="avatar-placeholder">
              {friend.displayName?.charAt(0) || friend.username.charAt(0)}
            </div>
          )}
        </div>
        <div className="friend-details">
          <h4 className="friend-name-lg">{friend.displayName || friend.username}</h4>
          <span className="friend-username-lg">@{friend.username}</span>
          {friend.bio && <p className="friend-bio">{friend.bio}</p>}
        </div>
      </Link>
      {onAction && (
        <button
          onClick={() => onAction(friend)}
          className={`btn btn-${actionType} btn-sm friend-action-btn`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default FriendCard;
