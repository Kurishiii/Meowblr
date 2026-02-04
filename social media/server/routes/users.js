const express = require('express');
const router = express.Router();
const {
  getUserByUsername,
  getCurrentUser,
  updateProfile,
  updateCustomization,
  searchUsers,
  browseUsers,
} = require('../controllers/userController');
const { protect, optionalAuth } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimiter');

// Apply rate limiting
router.use(apiLimiter);

// @route   GET /api/users/me
router.get('/me', protect, getCurrentUser);

// @route   GET /api/users/search
router.get('/search', searchUsers);

// @route   GET /api/users/browse
router.get('/browse', browseUsers);

// @route   PUT /api/users/profile
router.put('/profile', protect, updateProfile);

// @route   PUT /api/users/customize
router.put('/customize', protect, updateCustomization);

// @route   GET /api/users/:username
router.get('/:username', optionalAuth, getUserByUsername);

module.exports = router;
