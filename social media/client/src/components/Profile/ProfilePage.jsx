import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usersAPI, friendsAPI, postsAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import ProfileHeader from './ProfileHeader';
import CursorTrail from '../Effects/CursorTrail';
import ProfileMusic from '../Effects/ProfileMusic';
import Post from '../Posts/Post';
import FriendsList from '../Friends/FriendsList';
import LoadingSpinner from '../Common/LoadingSpinner';
import './ProfilePage.css';

const ProfilePage = () => {
  const { username } = useParams();
  const { user: currentUser, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [friendshipStatus, setFriendshipStatus] = useState(null);
  const [activeTab, setActiveTab] = useState('about');

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    loadProfile();
  }, [username]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const [profileRes, postsRes] = await Promise.all([
        usersAPI.getByUsername(username),
        postsAPI.getUserPosts(username).catch(() => ({ data: { posts: [] } })),
      ]);

      setProfile(profileRes.data);
      setPosts(postsRes.data.posts || []);

      // Check friendship status if logged in and not own profile
      if (isAuthenticated && !isOwnProfile && profileRes.data._id) {
        try {
          const statusRes = await friendsAPI.checkStatus(profileRes.data._id);
          setFriendshipStatus(statusRes.data);
        } catch (err) {
          console.error('Failed to check friendship status:', err);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleFriendAction = async () => {
    if (!isAuthenticated || !profile) return;

    try {
      if (friendshipStatus?.status === 'none') {
        await friendsAPI.sendRequest(profile._id);
        setFriendshipStatus({ status: 'request_sent' });
      } else if (friendshipStatus?.status === 'request_received') {
        await friendsAPI.accept(friendshipStatus.requestId);
        setFriendshipStatus({ status: 'friends' });
      }
    } catch (err) {
      console.error('Friend action failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <LoadingSpinner size="large" text="Loading profile..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <h2>Profile Not Found</h2>
        <p>{error}</p>
        <Link to="/browse" className="btn btn-primary">
          Browse Profiles
        </Link>
      </div>
    );
  }

  const { customization } = profile;

  // Build dynamic styles
  const profileStyles = {
    '--profile-bg': customization?.backgroundColor || '#1a1a2e',
    '--profile-text': customization?.textColor || '#ffffff',
    '--profile-link': customization?.linkColor || '#ff6b9d',
    '--profile-font': customization?.fontFamily || 'Arial, sans-serif',
    backgroundImage: customization?.backgroundImage
      ? `url(${customization.backgroundImage})`
      : 'none',
    backgroundRepeat: customization?.backgroundRepeat || 'repeat',
    backgroundSize: customization?.backgroundSize || 'auto',
    backgroundPosition: customization?.backgroundPosition || 'center',
    cursor: customization?.cursor ? `url(${customization.cursor}), auto` : 'auto',
  };

  return (
    <div className="profile-page" style={profileStyles}>
      {/* Cursor Trail Effect */}
      {customization?.cursorTrail?.enabled && (
        <CursorTrail config={customization.cursorTrail} />
      )}

      {/* Music Player */}
      {customization?.music?.enabled && customization?.music?.url && (
        <ProfileMusic config={customization.music} />
      )}

      <div className="profile-container">
        <ProfileHeader
          profile={profile}
          isOwnProfile={isOwnProfile}
          friendshipStatus={friendshipStatus}
          onFriendAction={handleFriendAction}
        />

        {/* Profile Tabs */}
        <div className="profile-tabs">
          <button
            className={`profile-tab ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            About
          </button>
          <button
            className={`profile-tab ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Posts ({posts.length})
          </button>
          <button
            className={`profile-tab ${activeTab === 'friends' ? 'active' : ''}`}
            onClick={() => setActiveTab('friends')}
          >
            Friends ({profile.friends?.length || 0})
          </button>
        </div>

        {/* Tab Content */}
        <div className="profile-content">
          {activeTab === 'about' && (
            <div className="profile-about">
              {/* Custom HTML Content */}
              {customization?.customHTML && (
                <div
                  className="custom-html-content"
                  dangerouslySetInnerHTML={{ __html: customization.customHTML }}
                />
              )}
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="profile-posts">
              {posts.length > 0 ? (
                posts.map((post) => (
                  <Post
                    key={post._id}
                    post={post}
                    onUpdate={loadProfile}
                  />
                ))
              ) : (
                <div className="no-posts">
                  <p>No posts yet</p>
                  {isOwnProfile && (
                    <Link to="/" className="btn btn-primary">
                      Create Your First Post
                    </Link>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'friends' && (
            <FriendsList
              friends={profile.friends || []}
              isOwnProfile={isOwnProfile}
            />
          )}
        </div>
      </div>

      {/* Inject custom CSS */}
      {customization?.customCSS && (
        <style>{customization.customCSS}</style>
      )}
    </div>
  );
};

export default ProfilePage;
