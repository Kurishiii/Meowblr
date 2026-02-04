import { useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import Comments from './Comments';
import './Posts.css';

const Post = ({ post, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [liking, setLiking] = useState(false);

  const isLiked = likes.includes(user?._id);
  const isOwner = post.author._id === user?._id;

  const handleLike = async () => {
    if (!user || liking) return;

    try {
      setLiking(true);
      const response = await postsAPI.like(post._id);

      if (response.data.liked) {
        setLikes((prev) => [...prev, user._id]);
      } else {
        setLikes((prev) => prev.filter((id) => id !== user._id));
      }
    } catch (error) {
      console.error('Failed to like post:', error);
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;

    try {
      await postsAPI.delete(post._id);
      onDelete?.(post._id);
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  const handleCommentAdded = (newComment) => {
    setComments((prev) => [...prev, newComment]);
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now - d;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return d.toLocaleDateString();
  };

  return (
    <article className="post">
      <header className="post-header">
        <Link to={`/profile/${post.author.username}`} className="post-author">
          <div className="post-avatar">
            {post.author.profilePicture ? (
              <img src={post.author.profilePicture} alt={post.author.displayName} />
            ) : (
              <div className="avatar-placeholder">
                {post.author.displayName?.charAt(0) || post.author.username.charAt(0)}
              </div>
            )}
          </div>
          <div className="post-author-info">
            <span className="post-author-name">
              {post.author.displayName || post.author.username}
            </span>
            <span className="post-time">{formatDate(post.createdAt)}</span>
          </div>
        </Link>

        {isOwner && (
          <button onClick={handleDelete} className="post-delete-btn" title="Delete post">
            🗑️
          </button>
        )}
      </header>

      <div className="post-content">
        <p>{post.content}</p>

        {post.customHTML && (
          <div
            className="post-custom-html"
            dangerouslySetInnerHTML={{ __html: post.customHTML }}
          />
        )}

        {post.images && post.images.length > 0 && (
          <div className={`post-images images-${Math.min(post.images.length, 4)}`}>
            {post.images.map((url, index) => (
              <img key={index} src={url} alt={`Post image ${index + 1}`} />
            ))}
          </div>
        )}
      </div>

      <footer className="post-footer">
        <div className="post-stats">
          <span>{likes.length} likes</span>
          <span>{comments.length} comments</span>
        </div>

        <div className="post-actions">
          <button
            onClick={handleLike}
            disabled={!user || liking}
            className={`post-action-btn ${isLiked ? 'liked' : ''}`}
          >
            {isLiked ? '❤️' : '🤍'} Like
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="post-action-btn"
          >
            💬 Comment
          </button>
        </div>

        {showComments && (
          <Comments
            postId={post._id}
            comments={comments}
            onCommentAdded={handleCommentAdded}
          />
        )}
      </footer>
    </article>
  );
};

export default Post;
