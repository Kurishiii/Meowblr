const express = require('express');
const router = express.Router();
const { register, login, verifyToken, refreshToken } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

// Apply rate limiting to auth routes
router.use(authLimiter);

// @route   POST /api/auth/register
router.post('/register', register);

// @route   POST /api/auth/login
router.post('/login', login);

// @route   GET /api/auth/verify
router.get('/verify', protect, verifyToken);

// @route   POST /api/auth/refresh
router.post('/refresh', protect, refreshToken);

module.exports = router;
