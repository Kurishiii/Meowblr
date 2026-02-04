import { useState } from 'react';
import { postsAPI, uploadAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import './Posts.css';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState(null);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    // Limit to 4 images
    if (images.length + files.length > 4) {
      setError('Maximum 4 images allowed');
      return;
    }

    try {
      setUploading(true);
      setError(null);

      const response = await uploadAPI.postImages(files);
      setImages((prev) => [...prev, ...response.data.urls]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      setError('Post content is required');
      return;
    }

    try {
      setPosting(true);
      setError(null);

      const response = await postsAPI.create({
        content: content.trim(),
        images,
      });

      setContent('');
      setImages([]);
      onPostCreated?.(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="create-post">
      <div className="create-post-header">
        <div className="create-post-avatar">
          {user?.profilePicture ? (
            <img src={user.profilePicture} alt={user.displayName} />
          ) : (
            <div className="avatar-placeholder">
              {user?.displayName?.charAt(0) || user?.username?.charAt(0)}
            </div>
          )}
        </div>
        <span className="create-post-username">{user?.displayName || user?.username}</span>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind? ✨"
          className="create-post-input"
          maxLength={5000}
          rows={3}
        />

        {images.length > 0 && (
          <div className="create-post-images">
            {images.map((url, index) => (
              <div key={index} className="image-preview">
                <img src={url} alt={`Upload ${index + 1}`} />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="remove-image-btn"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {error && <p className="create-post-error">{error}</p>}

        <div className="create-post-actions">
          <label className="upload-btn">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              disabled={uploading || images.length >= 4}
            />
            {uploading ? '📤 Uploading...' : '🖼️ Add Images'}
          </label>

          <span className="char-count">{content.length}/5000</span>

          <button
            type="submit"
            disabled={posting || !content.trim()}
            className="btn btn-primary"
          >
            {posting ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
