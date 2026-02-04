import { useState, useRef } from 'react';
import './FileUploader.css';

const FileUploader = ({
  onUpload,
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  label = 'Upload File',
  preview = false,
  currentFile = null,
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(currentFile);
  const inputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    if (file.size > maxSize) {
      setError(`File too large. Maximum size: ${formatSize(maxSize)}`);
      return;
    }

    setError(null);

    // Show preview for images
    if (preview && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(file);
    }

    // Upload file
    setUploading(true);
    try {
      await onUpload(file);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="file-uploader">
      {preview && previewUrl && (
        <div className="file-preview">
          <img src={previewUrl} alt="Preview" />
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="file-input"
      />

      <button
        type="button"
        onClick={handleClick}
        disabled={uploading}
        className="btn btn-outline file-upload-btn"
      >
        {uploading ? (
          <>
            <span className="upload-spinner"></span>
            Uploading...
          </>
        ) : (
          <>
            <span className="upload-icon">📁</span>
            {label}
          </>
        )}
      </button>

      <p className="file-hint">Max size: {formatSize(maxSize)}</p>

      {error && <p className="file-error">{error}</p>}
    </div>
  );
};

export default FileUploader;
