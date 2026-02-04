const express = require('express');
const router = express.Router();
const {
  createPost,
  getPost,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  deleteComment,
  getFeed,
  getUserPosts,
  getExplorePosts,
} = require('../controllers/postController');
const { protect, optionalAuth } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimiter');

// Apply rate limiting
router.use(apiLimiter);

// @route   GET /api/posts/feed
router.get('/feed', protect, getFeed);

// @route   GET /api/posts/explore
router.get('/explore', getExplorePosts);

// @route   GET /api/posts/user/:userId
router.get('/user/:userId', getUserPosts);

// @route   POST /api/posts
router.post('/', protect, createPost);

// @route   GET /api/posts/:postId
router.get('/:postId', optionalAuth, getPost);

// @route   PUT /api/posts/:postId
router.put('/:postId', protect, updatePost);

// @route   DELETE /api/posts/:postId
router.delete('/:postId', protect, deletePost);

// @route   POST /api/posts/:postId/like
router.post('/:postId/like', protect, toggleLike);

// @route   POST /api/posts/:postId/comment
router.post('/:postId/comment', protect, addComment);

// @route   DELETE /api/posts/:postId/comment/:commentId
router.delete('/:postId/comment/:commentId', protect, deleteComment);

module.exports = router;
