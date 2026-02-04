import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './ProfileHeader.css';

const ProfileHeader = ({ profile, isOwnProfile, friendshipStatus, onFriendAction }) => {
  const { isAuthenticated } = useAuth();

  const getFriendButtonText = () => {
    if (!friendshipStatus) return 'Loading...';

    switch (friendshipStatus.status) {
      case 'friends':
        return '✓ Friends';
      case 'request_sent':
        return '⏳ Request Sent';
      case 'request_received':
        return '✓ Accept Request';
      default:
        return '+ Add Friend';
    }
  };

  const isFriendButtonDisabled = () => {
    return (
      !friendshipStatus ||
      friendshipStatus.status === 'friends' ||
      friendshipStatus.status === 'request_sent'
    );
  };

  return (
    <header className="profile-header">
      <div className="profile-header-bg">
        <div className="profile-avatar-container">
          {profile.profilePicture ? (
            <img
              src={profile.profilePicture}
              alt={profile.displayName}
              className="profile-avatar"
            />
          ) : (
            <div className="profile-avatar avatar-placeholder">
              {profile.displayName?.charAt(0) || profile.username.charAt(0)}
            </div>
          )}
        </div>
      </div>

      <div className="profile-header-info">
        <div className="profile-names">
          <h1 className="profile-display-name">
            {profile.displayName || profile.username}
          </h1>
          <span className="profile-username">@{profile.username}</span>
        </div>

        {profile.bio && <p className="profile-bio">{profile.bio}</p>}

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="stat-value">{profile.friends?.length || 0}</span>
            <span className="stat-label">Friends</span>
          </div>
          <div className="profile-stat">
            <span className="stat-value">
              {new Date(profile.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })}
            </span>
            <span className="stat-label">Joined</span>
          </div>
        </div>

        <div className="profile-actions">
          {isOwnProfile ? (
            <Link to="/customize" className="btn btn-primary">
              ✏️ Edit Profile
            </Link>
          ) : (
            isAuthenticated && (
              <button
                onClick={onFriendAction}
                disabled={isFriendButtonDisabled()}
                className={`btn ${
                  friendshipStatus?.status === 'friends'
                    ? 'btn-secondary'
                    : 'btn-primary'
                }`}
              >
                {getFriendButtonText()}
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
};

export default ProfileHeader;
