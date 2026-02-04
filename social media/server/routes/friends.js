const express = require('express');
const router = express.Router();
const {
  sendFriendRequest,
  getPendingRequests,
  getSentRequests,
  acceptFriendRequest,
  declineFriendRequest,
  removeFriend,
  getFriendsList,
  checkFriendshipStatus,
} = require('../controllers/friendController');
const { protect } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimiter');

// Apply rate limiting
router.use(apiLimiter);

// @route   POST /api/friends/request/:userId
router.post('/request/:userId', protect, sendFriendRequest);

// @route   GET /api/friends/requests/pending
router.get('/requests/pending', protect, getPendingRequests);

// @route   GET /api/friends/requests/sent
router.get('/requests/sent', protect, getSentRequests);

// @route   POST /api/friends/accept/:requestId
router.post('/accept/:requestId', protect, acceptFriendRequest);

// @route   POST /api/friends/decline/:requestId
router.post('/decline/:requestId', protect, declineFriendRequest);

// @route   DELETE /api/friends/remove/:friendId
router.delete('/remove/:friendId', protect, removeFriend);

// @route   GET /api/friends/status/:userId
router.get('/status/:userId', protect, checkFriendshipStatus);

// @route   GET /api/friends/:userId/list
router.get('/:userId/list', getFriendsList);

module.exports = router;
