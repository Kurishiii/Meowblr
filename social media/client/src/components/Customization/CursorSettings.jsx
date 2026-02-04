import { uploadAPI } from '../../utils/api';
import FileUploader from '../Common/FileUploader';
import './CustomizationSettings.css';

const PRESET_CURSORS = [
  { value: '', label: 'Default' },
  { value: 'pointer', label: 'Pointer' },
  { value: 'crosshair', label: 'Crosshair' },
  { value: 'grab', label: 'Grab' },
  { value: 'cell', label: 'Cell' },
  { value: 'help', label: 'Help' },
  { value: 'wait', label: 'Wait' },
  { value: 'text', label: 'Text' },
];

const CursorSettings = ({ customization, onUpdate }) => {
  const handleCursorUpload = async (file) => {
    try {
      const response = await uploadAPI.cursor(file);
      onUpdate({ cursor: response.data.url });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Upload failed');
    }
  };

  const isCustomUrl = customization?.cursor?.startsWith('http');

  return (
    <div className="settings-panel">
      <h4>Custom Cursor</h4>

      <div className="setting-group">
        <label>Preset Cursor</label>
        <select
          value={isCustomUrl ? '' : customization?.cursor || ''}
          onChange={(e) => onUpdate({ cursor: e.target.value })}
          className="form-input"
        >
          {PRESET_CURSORS.map((cursor) => (
            <option key={cursor.value} value={cursor.value}>
              {cursor.label}
            </option>
          ))}
        </select>
      </div>

      <div className="setting-group">
        <label>Upload Custom Cursor</label>
        <p className="setting-hint">PNG or GIF, max 32x32 recommended</p>
        <FileUploader
          onUpload={handleCursorUpload}
          accept=".png,.gif,.cur"
          maxSize={1 * 1024 * 1024}
          label="Upload Cursor"
        />
        {isCustomUrl && (
          <>
            <div className="cursor-preview">
              <img src={customization.cursor} alt="Custom cursor" />
              <span>Current cursor</span>
            </div>
            <button
              onClick={() => onUpdate({ cursor: '' })}
              className="btn btn-sm btn-outline"
            >
              Remove Custom Cursor
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CursorSettings;
