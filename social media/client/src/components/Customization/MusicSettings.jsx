import { uploadAPI } from '../../utils/api';
import FileUploader from '../Common/FileUploader';
import './CustomizationSettings.css';

const MusicSettings = ({ music, onUpdate }) => {
  const handleMusicUpload = async (file) => {
    try {
      const response = await uploadAPI.music(file);
      onUpdate({ url: response.data.url, enabled: true });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="settings-panel">
      <h4>Profile Music</h4>

      <div className="setting-group">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={music?.enabled || false}
            onChange={(e) => onUpdate({ enabled: e.target.checked })}
            className="toggle-checkbox"
          />
          <span className="toggle-switch"></span>
          Enable Profile Music
        </label>
      </div>

      {music?.enabled && (
        <>
          <div className="setting-group">
            <label>Upload Music File</label>
            <p className="setting-hint">MP3, WAV, or OGG (max 20MB)</p>
            <FileUploader
              onUpload={handleMusicUpload}
              accept=".mp3,.wav,.ogg,audio/*"
              maxSize={20 * 1024 * 1024}
              label="Upload Music"
            />
          </div>

          <div className="setting-group">
            <label>Or paste music URL</label>
            <input
              type="url"
              value={music?.url || ''}
              onChange={(e) => onUpdate({ url: e.target.value })}
              className="form-input"
              placeholder="https://example.com/music.mp3"
            />
          </div>

          {music?.url && (
            <>
              <div className="music-preview">
                <audio
                  src={music.url}
                  controls
                  style={{ width: '100%' }}
                />
              </div>

              <div className="setting-group">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={music?.autoplay || false}
                    onChange={(e) => onUpdate({ autoplay: e.target.checked })}
                    className="toggle-checkbox"
                  />
                  <span className="toggle-switch"></span>
                  Autoplay
                </label>
                <p className="setting-hint">
                  Note: Browsers may block autoplay. Visitors must interact with the page first.
                </p>
              </div>

              <div className="setting-group">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={music?.loop !== false}
                    onChange={(e) => onUpdate({ loop: e.target.checked })}
                    className="toggle-checkbox"
                  />
                  <span className="toggle-switch"></span>
                  Loop
                </label>
              </div>

              <div className="setting-group">
                <label>Default Volume: {Math.round((music?.volume || 0.5) * 100)}%</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={music?.volume || 0.5}
                  onChange={(e) => onUpdate({ volume: parseFloat(e.target.value) })}
                  className="range-input"
                />
              </div>

              <button
                onClick={() => onUpdate({ url: '', enabled: false })}
                className="btn btn-sm btn-outline"
              >
                Remove Music
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default MusicSettings;
