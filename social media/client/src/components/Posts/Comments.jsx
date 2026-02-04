import { useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import './Posts.css';

const Comments = ({ postId, comments, onCommentAdded }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    try {
      setPosting(true);
      setError(null);

      const response = await postsAPI.comment(postId, content.trim());
      setContent('');
      onCommentAdded?.(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post comment');
    } finally {
      setPosting(false);
    }
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now - d;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;

    return d.toLocaleDateString();
  };

  return (
    <div className="comments-section">
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="comment">
              <Link to={`/profile/${comment.author?.username}`} className="comment-avatar">
                {comment.author?.profilePicture ? (
                  <img src={comment.author.profilePicture} alt={comment.author.displayName} />
                ) : (
                  <div className="avatar-placeholder avatar-sm">
                    {comment.author?.displayName?.charAt(0) || comment.author?.username?.charAt(0)}
                  </div>
                )}
              </Link>
              <div className="comment-body">
                <div className="comment-header">
                  <Link to={`/profile/${comment.author?.username}`} className="comment-author">
                    {comment.author?.displayName || comment.author?.username}
                  </Link>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="comment-content">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {user && (
        <form onSubmit={handleSubmit} className="comment-form">
          <div className="comment-input-wrapper">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write a comment..."
              className="comment-input"
              maxLength={1000}
            />
            <button
              type="submit"
              disabled={posting || !content.trim()}
              className="comment-submit"
            >
              {posting ? '...' : '→'}
            </button>
          </div>
          {error && <p className="comment-error">{error}</p>}
        </form>
      )}
    </div>
  );
};

export default Comments;
