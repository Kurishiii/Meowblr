const User = require('../models/User');
const FriendRequest = require('../models/FriendRequest');

// @desc    Send friend request
// @route   POST /api/friends/request/:userId
// @access  Private
const sendFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;
    const senderId = req.user._id;

    // Can't send request to yourself
    if (userId === senderId.toString()) {
      return res.status(400).json({ message: "You can't send a friend request to yourself" });
    }

    // Check if recipient exists
    const recipient = await User.findById(userId);
    if (!recipient) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already friends
    const sender = await User.findById(senderId);
    if (sender.friends.includes(userId)) {
      return res.status(400).json({ message: 'Already friends with this user' });
    }

    // Check if request already exists (either direction)
    const existingRequest = await FriendRequest.findOne({
      $or: [
        { from: senderId, to: userId },
        { from: userId, to: senderId }
      ],
      status: 'pending'
    });

    if (existingRequest) {
      if (existingRequest.from.toString() === senderId.toString()) {
        return res.status(400).json({ message: 'Friend request already sent' });
      } else {
        return res.status(400).json({ message: 'This user has already sent you a friend request' });
      }
    }

    // Create friend request
    const friendRequest = await FriendRequest.create({
      from: senderId,
      to: userId,
    });

    // Add to recipient's friendRequests array
    recipient.friendRequests.push(senderId);
    await recipient.save();

    res.status(201).json({
      message: 'Friend request sent successfully',
      request: friendRequest,
    });
  } catch (error) {
    console.error('Send friend request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get pending friend requests
// @route   GET /api/friends/requests/pending
// @access  Private
const getPendingRequests = async (req, res) => {
  try {
    const requests = await FriendRequest.find({
      to: req.user._id,
      status: 'pending'
    }).populate('from', 'username displayName profilePicture bio');

    res.json(requests);
  } catch (error) {
    console.error('Get pending requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get sent friend requests
// @route   GET /api/friends/requests/sent
// @access  Private
const getSentRequests = async (req, res) => {
  try {
    const requests = await FriendRequest.find({
      from: req.user._id,
      status: 'pending'
    }).populate('to', 'username displayName profilePicture bio');

    res.json(requests);
  } catch (error) {
    console.error('Get sent requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Accept friend request
// @route   POST /api/friends/accept/:requestId
// @access  Private
const acceptFriendRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await FriendRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: 'Friend request not found' });
    }

    // Make sure current user is the recipient
    if (request.to.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to accept this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Friend request has already been processed' });
    }

    // Update request status
    request.status = 'accepted';
    await request.save();

    // Add each user to the other's friends list
    await User.findByIdAndUpdate(request.from, {
      $addToSet: { friends: request.to }
    });

    await User.findByIdAndUpdate(request.to, {
      $addToSet: { friends: request.from },
      $pull: { friendRequests: request.from }
    });

    // Get the new friend's info
    const newFriend = await User.findById(request.from)
      .select('username displayName profilePicture');

    res.json({
      message: 'Friend request accepted',
      friend: newFriend,
    });
  } catch (error) {
    console.error('Accept friend request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Decline friend request
// @route   POST /api/friends/decline/:requestId
// @access  Private
const declineFriendRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await FriendRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: 'Friend request not found' });
    }

    // Make sure current user is the recipient
    if (request.to.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to decline this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Friend request has already been processed' });
    }

    // Update request status
    request.status = 'declined';
    await request.save();

    // Remove from friendRequests array
    await User.findByIdAndUpdate(request.to, {
      $pull: { friendRequests: request.from }
    });

    res.json({ message: 'Friend request declined' });
  } catch (error) {
    console.error('Decline friend request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Remove friend
// @route   DELETE /api/friends/remove/:friendId
// @access  Private
const removeFriend = async (req, res) => {
  try {
    const { friendId } = req.params;
    const userId = req.user._id;

    // Remove from both users' friends lists
    await User.findByIdAndUpdate(userId, {
      $pull: { friends: friendId }
    });

    await User.findByIdAndUpdate(friendId, {
      $pull: { friends: userId }
    });

    res.json({ message: 'Friend removed successfully' });
  } catch (error) {
    console.error('Remove friend error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's friends list
// @route   GET /api/friends/:userId/list
// @access  Public
const getFriendsList = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .populate('friends', 'username displayName profilePicture bio lastActive');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.friends);
  } catch (error) {
    console.error('Get friends list error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Check friendship status
// @route   GET /api/friends/status/:userId
// @access  Private
const checkFriendshipStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    // Check if friends
    const currentUser = await User.findById(currentUserId);
    if (currentUser.friends.includes(userId)) {
      return res.json({ status: 'friends' });
    }

    // Check for pending request
    const request = await FriendRequest.findOne({
      $or: [
        { from: currentUserId, to: userId },
        { from: userId, to: currentUserId }
      ],
      status: 'pending'
    });

    if (request) {
      if (request.from.toString() === currentUserId.toString()) {
        return res.json({ status: 'request_sent', requestId: request._id });
      } else {
        return res.json({ status: 'request_received', requestId: request._id });
      }
    }

    res.json({ status: 'none' });
  } catch (error) {
    console.error('Check friendship status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  sendFriendRequest,
  getPendingRequests,
  getSentRequests,
  acceptFriendRequest,
  declineFriendRequest,
  removeFriend,
  getFriendsList,
  checkFriendshipStatus,
};
