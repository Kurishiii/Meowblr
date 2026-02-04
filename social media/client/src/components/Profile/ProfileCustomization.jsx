import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCustomization } from '../../hooks/useCustomization';
import { usersAPI, uploadAPI } from '../../utils/api';
import CodeEditor from './CodeEditor';
import ProfilePreview from './ProfilePreview';
import BackgroundSettings from '../Customization/BackgroundSettings';
import CursorSettings from '../Customization/CursorSettings';
import CursorTrailSettings from '../Customization/CursorTrailSettings';
import MusicSettings from '../Customization/MusicSettings';
import FileUploader from '../Common/FileUploader';
import LoadingSpinner from '../Common/LoadingSpinner';
import './ProfileCustomization.css';

const ProfileCustomization = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('html');
  const [profile, setProfile] = useState(null);

  const {
    customization,
    setCustomization,
    updateCustomization,
    updateCursorTrail,
    updateMusic,
    saveCustomization,
    saving,
    error,
  } = useCustomization(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await usersAPI.getMe();
      setProfile(response.data);
      setCustomization(response.data.customization);
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    const result = await saveCustomization();
    if (result.success) {
      await refreshUser();
      alert('Profile customization saved!');
    } else {
      alert(`Failed to save: ${result.error}`);
    }
  };

  const handleProfilePicUpload = async (file) => {
    try {
      const response = await uploadAPI.profilePic(file);
      setProfile((prev) => ({ ...prev, profilePicture: response.data.url }));
      await refreshUser();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Upload failed');
    }
  };

  const handleProfileUpdate = async (updates) => {
    try {
      await usersAPI.updateProfile(updates);
      setProfile((prev) => ({ ...prev, ...updates }));
      await refreshUser();
    } catch (err) {
      console.error('Profile update failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="customization-loading">
        <LoadingSpinner size="large" text="Loading customization..." />
      </div>
    );
  }

  return (
    <div className="customization-page">
      <div className="customization-container">
        {/* Sidebar */}
        <aside className="customization-sidebar">
          <h2>Customize Profile</h2>

          {/* Profile basics */}
          <section className="customization-section">
            <h3>Profile Picture</h3>
            <FileUploader
              onUpload={handleProfilePicUpload}
              accept="image/*"
              maxSize={5 * 1024 * 1024}
              label="Upload Picture"
              preview={true}
              currentFile={profile?.profilePicture}
            />
          </section>

          <section className="customization-section">
            <h3>Display Name</h3>
            <input
              type="text"
              value={profile?.displayName || ''}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, displayName: e.target.value }))
              }
              onBlur={() => handleProfileUpdate({ displayName: profile?.displayName })}
              className="form-input"
              maxLength={50}
            />
          </section>

          <section className="customization-section">
            <h3>Bio</h3>
            <textarea
              value={profile?.bio || ''}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, bio: e.target.value }))
              }
              onBlur={() => handleProfileUpdate({ bio: profile?.bio })}
              className="form-input form-textarea"
              maxLength={500}
              rows={3}
            />
          </section>

          {/* Settings tabs */}
          <nav className="settings-nav">
            <button
              className={`settings-nav-btn ${activeTab === 'html' ? 'active' : ''}`}
              onClick={() => setActiveTab('html')}
            >
              HTML
            </button>
            <button
              className={`settings-nav-btn ${activeTab === 'css' ? 'active' : ''}`}
              onClick={() => setActiveTab('css')}
            >
              CSS
            </button>
            <button
              className={`settings-nav-btn ${activeTab === 'background' ? 'active' : ''}`}
              onClick={() => setActiveTab('background')}
            >
              Background
            </button>
            <button
              className={`settings-nav-btn ${activeTab === 'cursor' ? 'active' : ''}`}
              onClick={() => setActiveTab('cursor')}
            >
              Cursor
            </button>
            <button
              className={`settings-nav-btn ${activeTab === 'music' ? 'active' : ''}`}
              onClick={() => setActiveTab('music')}
            >
              Music
            </button>
          </nav>

          {/* Settings Content */}
          <div className="settings-content">
            {activeTab === 'html' && (
              <CodeEditor
                language="html"
                value={customization?.customHTML || ''}
                onChange={(value) => updateCustomization({ customHTML: value })}
              />
            )}

            {activeTab === 'css' && (
              <CodeEditor
                language="css"
                value={customization?.customCSS || ''}
                onChange={(value) => updateCustomization({ customCSS: value })}
              />
            )}

            {activeTab === 'background' && (
              <BackgroundSettings
                customization={customization}
                onUpdate={updateCustomization}
              />
            )}

            {activeTab === 'cursor' && (
              <>
                <CursorSettings
                  customization={customization}
                  onUpdate={updateCustomization}
                />
                <CursorTrailSettings
                  cursorTrail={customization?.cursorTrail}
                  onUpdate={updateCursorTrail}
                />
              </>
            )}

            {activeTab === 'music' && (
              <MusicSettings
                music={customization?.music}
                onUpdate={updateMusic}
              />
            )}
          </div>

          {/* Save button */}
          <div className="customization-actions">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn btn-primary btn-lg"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={() => navigate(`/profile/${user?.username}`)}
              className="btn btn-outline"
            >
              View Profile
            </button>
          </div>

          {error && <p className="customization-error">{error}</p>}
        </aside>

        {/* Preview */}
        <div className="customization-preview">
          <h3>Live Preview</h3>
          <ProfilePreview profile={profile} customization={customization} />
        </div>
      </div>
    </div>
  );
};

export default ProfileCustomization;
