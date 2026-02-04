import { useState, useEffect } from 'react';
import { postsAPI } from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';
import CreatePost from './CreatePost';
import Post from './Post';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Posts.css';

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async (pageNum = 1, append = false) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);

      const response = await postsAPI.getFeed({ page: pageNum, limit: 10 });

      if (append) {
        setPosts((prev) => [...prev, ...response.data.posts]);
      } else {
        setPosts(response.data.posts);
      }

      setHasMore(pageNum < response.data.pages);
      setPage(pageNum);
    } catch (error) {
      console.error('Failed to load feed:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      loadPosts(page + 1, true);
    }
  };

  if (loading) {
    return (
      <div className="feed-loading">
        <LoadingSpinner size="large" text="Loading your feed..." />
      </div>
    );
  }

  return (
    <div className="feed-page">
      <div className="container container-sm">
        <div className="feed-header">
          <h1>Your Feed</h1>
          <p>See what your friends are posting</p>
        </div>

        <CreatePost onPostCreated={handlePostCreated} />

        <div className="feed-posts">
          {posts.length === 0 ? (
            <div className="feed-empty">
              <h3>Your feed is empty</h3>
              <p>Add some friends to see their posts here, or create your own!</p>
            </div>
          ) : (
            posts.map((post) => (
              <Post
                key={post._id}
                post={post}
                onDelete={handlePostDeleted}
                currentUserId={user?._id}
              />
            ))
          )}
        </div>

        {hasMore && (
          <div className="feed-load-more">
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="btn btn-outline"
            >
              {loadingMore ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
