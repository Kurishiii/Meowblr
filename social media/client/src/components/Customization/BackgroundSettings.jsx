import { uploadAPI } from '../../utils/api';
import FileUploader from '../Common/FileUploader';
import './CustomizationSettings.css';

const FONT_OPTIONS = [
  { value: 'Arial, sans-serif', label: 'Arial' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: '"Comic Neue", cursive', label: 'Comic Neue' },
  { value: '"Press Start 2P", cursive', label: 'Press Start 2P' },
  { value: 'VT323, monospace', label: 'VT323' },
  { value: '"Courier New", monospace', label: 'Courier New' },
  { value: '"Times New Roman", serif', label: 'Times New Roman' },
  { value: 'Verdana, sans-serif', label: 'Verdana' },
  { value: '"Trebuchet MS", sans-serif', label: 'Trebuchet MS' },
  { value: 'Impact, sans-serif', label: 'Impact' },
];

const BackgroundSettings = ({ customization, onUpdate }) => {
  const handleBackgroundUpload = async (file) => {
    try {
      const response = await uploadAPI.background(file);
      onUpdate({ backgroundImage: response.data.url });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="settings-panel">
      <h4>Background</h4>

      <div className="setting-group">
        <label>Background Color</label>
        <div className="color-input-row">
          <input
            type="color"
            value={customization?.backgroundColor || '#1a1a2e'}
            onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
            className="color-picker"
          />
          <input
            type="text"
            value={customization?.backgroundColor || '#1a1a2e'}
            onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
            className="form-input color-text"
            placeholder="#1a1a2e"
          />
        </div>
      </div>

      <div className="setting-group">
        <label>Background Image</label>
        <FileUploader
          onUpload={handleBackgroundUpload}
          accept="image/*,.gif"
          maxSize={10 * 1024 * 1024}
          label="Upload Background"
          preview={true}
          currentFile={customization?.backgroundImage}
        />
        <input
          type="text"
          value={customization?.backgroundImage || ''}
          onChange={(e) => onUpdate({ backgroundImage: e.target.value })}
          className="form-input"
          placeholder="Or paste image URL..."
        />
        {customization?.backgroundImage && (
          <button
            onClick={() => onUpdate({ backgroundImage: '' })}
            className="btn btn-sm btn-outline"
          >
            Remove Background
          </button>
        )}
      </div>

      <div className="setting-group">
        <label>Background Repeat</label>
        <select
          value={customization?.backgroundRepeat || 'repeat'}
          onChange={(e) => onUpdate({ backgroundRepeat: e.target.value })}
          className="form-input"
        >
          <option value="repeat">Repeat</option>
          <option value="no-repeat">No Repeat</option>
          <option value="repeat-x">Repeat Horizontal</option>
          <option value="repeat-y">Repeat Vertical</option>
        </select>
      </div>

      <div className="setting-group">
        <label>Background Size</label>
        <select
          value={customization?.backgroundSize || 'auto'}
          onChange={(e) => onUpdate({ backgroundSize: e.target.value })}
          className="form-input"
        >
          <option value="auto">Auto</option>
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
          <option value="100% 100%">Stretch</option>
        </select>
      </div>

      <h4>Colors</h4>

      <div className="setting-group">
        <label>Text Color</label>
        <div className="color-input-row">
          <input
            type="color"
            value={customization?.textColor || '#ffffff'}
            onChange={(e) => onUpdate({ textColor: e.target.value })}
            className="color-picker"
          />
          <input
            type="text"
            value={customization?.textColor || '#ffffff'}
            onChange={(e) => onUpdate({ textColor: e.target.value })}
            className="form-input color-text"
          />
        </div>
      </div>

      <div className="setting-group">
        <label>Link Color</label>
        <div className="color-input-row">
          <input
            type="color"
            value={customization?.linkColor || '#ff6b9d'}
            onChange={(e) => onUpdate({ linkColor: e.target.value })}
            className="color-picker"
          />
          <input
            type="text"
            value={customization?.linkColor || '#ff6b9d'}
            onChange={(e) => onUpdate({ linkColor: e.target.value })}
            className="form-input color-text"
          />
        </div>
      </div>

      <h4>Typography</h4>

      <div className="setting-group">
        <label>Font Family</label>
        <select
          value={customization?.fontFamily || 'Arial, sans-serif'}
          onChange={(e) => onUpdate({ fontFamily: e.target.value })}
          className="form-input"
        >
          {FONT_OPTIONS.map((font) => (
            <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
              {font.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default BackgroundSettings;
