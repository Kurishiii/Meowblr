import { uploadAPI } from '../../utils/api';
import FileUploader from '../Common/FileUploader';
import './CustomizationSettings.css';

const TRAIL_TYPES = [
  { value: 'sparkles', label: 'Sparkles ✨', description: 'Classic glittering particles' },
  { value: 'hearts', label: 'Hearts ❤️', description: 'Floating heart shapes' },
  { value: 'stars', label: 'Stars ⭐', description: 'Twinkling star particles' },
  { value: 'rainbow', label: 'Rainbow 🌈', description: 'Colorful rainbow trail' },
  { value: 'custom', label: 'Custom 🎨', description: 'Use your own image' },
];

const CursorTrailSettings = ({ cursorTrail, onUpdate }) => {
  const handleTrailImageUpload = async (file) => {
    try {
      const response = await uploadAPI.cursorTrail(file);
      onUpdate({ image: response.data.url, type: 'custom' });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="settings-panel">
      <h4>Cursor Trail</h4>

      <div className="setting-group">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={cursorTrail?.enabled || false}
            onChange={(e) => onUpdate({ enabled: e.target.checked })}
            className="toggle-checkbox"
          />
          <span className="toggle-switch"></span>
          Enable Cursor Trail
        </label>
      </div>

      {cursorTrail?.enabled && (
        <>
          <div className="setting-group">
            <label>Trail Type</label>
            <div className="trail-type-grid">
              {TRAIL_TYPES.map((type) => (
                <button
                  key={type.value}
                  className={`trail-type-btn ${
                    cursorTrail?.type === type.value ? 'active' : ''
                  }`}
                  onClick={() => onUpdate({ type: type.value })}
                >
                  <span className="trail-type-label">{type.label}</span>
                  <span className="trail-type-desc">{type.description}</span>
                </button>
              ))}
            </div>
          </div>

          {cursorTrail?.type !== 'rainbow' && cursorTrail?.type !== 'custom' && (
            <div className="setting-group">
              <label>Trail Color</label>
              <div className="color-input-row">
                <input
                  type="color"
                  value={cursorTrail?.color || '#FFD700'}
                  onChange={(e) => onUpdate({ color: e.target.value })}
                  className="color-picker"
                />
                <input
                  type="text"
                  value={cursorTrail?.color || '#FFD700'}
                  onChange={(e) => onUpdate({ color: e.target.value })}
                  className="form-input color-text"
                />
              </div>
            </div>
          )}

          {cursorTrail?.type === 'custom' && (
            <div className="setting-group">
              <label>Custom Trail Image</label>
              <FileUploader
                onUpload={handleTrailImageUpload}
                accept=".png,.gif"
                maxSize={1 * 1024 * 1024}
                label="Upload Trail Image"
              />
              {cursorTrail?.image && (
                <div className="trail-image-preview">
                  <img src={cursorTrail.image} alt="Trail particle" />
                </div>
              )}
            </div>
          )}

          <div className="setting-group">
            <label>Particle Count: {cursorTrail?.particleCount || 15}</label>
            <input
              type="range"
              min="5"
              max="50"
              value={cursorTrail?.particleCount || 15}
              onChange={(e) => onUpdate({ particleCount: parseInt(e.target.value) })}
              className="range-input"
            />
          </div>

          <div className="setting-group">
            <label>Particle Size: {cursorTrail?.particleSize || 3}</label>
            <input
              type="range"
              min="1"
              max="10"
              value={cursorTrail?.particleSize || 3}
              onChange={(e) => onUpdate({ particleSize: parseInt(e.target.value) })}
              className="range-input"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CursorTrailSettings;
