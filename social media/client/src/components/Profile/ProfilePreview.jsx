import CursorTrail from '../Effects/CursorTrail';
import './ProfilePreview.css';

const ProfilePreview = ({ profile, customization }) => {
  if (!customization) return null;

  const previewStyles = {
    '--preview-bg': customization.backgroundColor || '#1a1a2e',
    '--preview-text': customization.textColor || '#ffffff',
    '--preview-link': customization.linkColor || '#ff6b9d',
    '--preview-font': customization.fontFamily || 'Arial, sans-serif',
    backgroundImage: customization.backgroundImage
      ? `url(${customization.backgroundImage})`
      : 'none',
    backgroundRepeat: customization.backgroundRepeat || 'repeat',
    backgroundSize: customization.backgroundSize || 'auto',
    backgroundPosition: customization.backgroundPosition || 'center',
    cursor: customization.cursor ? `url(${customization.cursor}), auto` : 'auto',
  };

  return (
    <div className="profile-preview-container" style={previewStyles}>
      {customization.cursorTrail?.enabled && (
        <CursorTrail config={customization.cursorTrail} />
      )}

      {/* Profile Header Preview */}
      <div className="preview-header">
        <div className="preview-avatar">
          {profile?.profilePicture ? (
            <img src={profile.profilePicture} alt="Avatar" />
          ) : (
            <div className="preview-avatar-placeholder">
              {profile?.displayName?.charAt(0) || profile?.username?.charAt(0) || '?'}
            </div>
          )}
        </div>
        <h2 className="preview-name">{profile?.displayName || profile?.username || 'Your Name'}</h2>
        <p className="preview-username">@{profile?.username || 'username'}</p>
        {profile?.bio && <p className="preview-bio">{profile.bio}</p>}
      </div>

      {/* Custom HTML Preview */}
      <div className="preview-content">
        {customization.customHTML ? (
          <div
            className="preview-custom-html"
            dangerouslySetInnerHTML={{ __html: customization.customHTML }}
          />
        ) : (
          <div className="preview-placeholder">
            <p>Your custom HTML will appear here</p>
          </div>
        )}
      </div>

      {/* Custom CSS */}
      {customization.customCSS && (
        <style>{`.profile-preview-container ${customization.customCSS}`}</style>
      )}
    </div>
  );
};

export default ProfilePreview;
